import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Invalid token' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Check if user is admin
    const { data: userRoles } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id);

    const isAdmin = userRoles?.some(r => r.role === 'admin');
    if (!isAdmin) {
      return new Response(JSON.stringify({ error: 'Admin access required' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const url = new URL(req.url);
    const action = url.searchParams.get('action') || 'list';
    const userId = url.searchParams.get('userId');
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '20');
    const search = url.searchParams.get('search') || '';
    const roleFilter = url.searchParams.get('role');

    let result;

    switch (action) {
      case 'list':
        let query = supabase
          .from('profiles')
          .select(`
            *,
            user_roles(role),
            organizations(id, name, status)
          `, { count: 'exact' })
          .order('created_at', { ascending: false })
          .range((page - 1) * limit, page * limit - 1);

        if (search) {
          query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%`);
        }

        const { data: users, count, error } = await query;
        if (error) throw error;

        // Filter by role if specified
        let filteredUsers = users;
        if (roleFilter && roleFilter !== 'all') {
          filteredUsers = users?.filter(u => u.user_roles?.some(r => r.role === roleFilter));
        }

        result = {
          users: filteredUsers,
          pagination: {
            page,
            limit,
            total: count || 0,
            totalPages: Math.ceil((count || 0) / limit)
          }
        };
        break;

      case 'detail':
        if (!userId) {
          return new Response(JSON.stringify({ error: 'User ID required' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const { data: userDetail, error: detailError } = await supabase
          .from('profiles')
          .select(`
            *,
            user_roles(role),
            organizations(id, name, status, created_at),
            organization_members(organization_id, role, status),
            bookings(id, status, total_amount, created_at)
          `)
          .eq('id', userId)
          .single();

        if (detailError) throw detailError;
        result = { user: userDetail };
        break;

      case 'stats':
        const { data: allProfiles, count: totalUsers } = await supabase
          .from('profiles')
          .select('id, created_at', { count: 'exact' });

        const { data: allRoles } = await supabase
          .from('user_roles')
          .select('role, user_id');

        const { data: orgs } = await supabase
          .from('organizations')
          .select('id, status');

        const now = new Date();
        const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const newUsersThisMonth = allProfiles?.filter(p => new Date(p.created_at) >= thisMonth).length || 0;

        result = {
          totalUsers: totalUsers || 0,
          newUsersThisMonth,
          roleBreakdown: {
            admin: allRoles?.filter(r => r.role === 'admin').length || 0,
            provider: allRoles?.filter(r => r.role === 'provider').length || 0,
            patient: allRoles?.filter(r => r.role === 'patient').length || 0
          },
          organizations: {
            total: orgs?.length || 0,
            approved: orgs?.filter(o => o.status === 'approved').length || 0,
            pending: orgs?.filter(o => o.status === 'pending').length || 0
          }
        };
        break;

      case 'update-role':
        if (!userId) {
          return new Response(JSON.stringify({ error: 'User ID required' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const { role: newRole, action: roleAction } = await req.json();
        const validRoles = ['admin', 'provider', 'patient'];
        
        if (!validRoles.includes(newRole)) {
          return new Response(JSON.stringify({ error: 'Invalid role' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        if (roleAction === 'add') {
          const { error: addError } = await supabase
            .from('user_roles')
            .insert({ user_id: userId, role: newRole });
          
          if (addError && !addError.message.includes('duplicate')) throw addError;
        } else if (roleAction === 'remove') {
          await supabase
            .from('user_roles')
            .delete()
            .eq('user_id', userId)
            .eq('role', newRole);
        }

        result = { success: true, message: `Role ${roleAction === 'add' ? 'added' : 'removed'}` };
        console.log(`Admin ${user.id} ${roleAction} role ${newRole} for user ${userId}`);
        break;

      case 'suspend':
        if (!userId) {
          return new Response(JSON.stringify({ error: 'User ID required' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        // Update user's organizations to suspended
        await supabase
          .from('organizations')
          .update({ status: 'suspended' })
          .eq('owner_id', userId);

        // Log audit
        await supabase
          .from('audit_logs')
          .insert({
            user_id: user.id,
            action: 'suspend_user',
            resource_type: 'user',
            resource_id: userId,
            risk_level: 'high'
          });

        result = { success: true, message: 'User suspended' };
        console.log(`Admin ${user.id} suspended user ${userId}`);
        break;

      default:
        return new Response(JSON.stringify({ error: 'Invalid action' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Admin users error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
