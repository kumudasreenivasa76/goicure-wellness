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
    const orgId = url.searchParams.get('orgId');
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '20');
    const search = url.searchParams.get('search') || '';
    const statusFilter = url.searchParams.get('status');

    let result;

    switch (action) {
      case 'list':
        let query = supabase
          .from('organizations')
          .select(`
            *,
            profiles:owner_id(id, full_name, email, avatar_url),
            organization_members(id, user_id, role, status),
            retreats(id, status)
          `, { count: 'exact' })
          .order('created_at', { ascending: false })
          .range((page - 1) * limit, page * limit - 1);

        if (search) {
          query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%`);
        }

        if (statusFilter && statusFilter !== 'all') {
          query = query.eq('status', statusFilter);
        }

        const { data: orgs, count, error } = await query;
        if (error) throw error;

        // Enrich with counts
        const enrichedOrgs = orgs?.map(org => ({
          ...org,
          memberCount: org.organization_members?.length || 0,
          retreatCount: org.retreats?.length || 0,
          publishedRetreatCount: org.retreats?.filter(r => r.status === 'published').length || 0
        }));

        result = {
          organizations: enrichedOrgs,
          pagination: {
            page,
            limit,
            total: count || 0,
            totalPages: Math.ceil((count || 0) / limit)
          }
        };
        break;

      case 'detail':
        if (!orgId) {
          return new Response(JSON.stringify({ error: 'Organization ID required' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const { data: orgDetail, error: detailError } = await supabase
          .from('organizations')
          .select(`
            *,
            profiles:owner_id(id, full_name, email, phone, avatar_url),
            organization_members(id, user_id, role, status, created_at),
            retreats(id, title, status, rating, review_count, created_at),
            onboarding_applications(id, status, submitted_at, reviewed_at)
          `)
          .eq('id', orgId)
          .single();

        if (detailError) throw detailError;

        // Get booking stats for this org's retreats
        const retreatIds = orgDetail.retreats?.map(r => r.id) || [];
        const { data: bookings } = await supabase
          .from('bookings')
          .select('id, status, total_amount')
          .in('retreat_id', retreatIds);

        result = {
          organization: {
            ...orgDetail,
            stats: {
              totalRetreats: orgDetail.retreats?.length || 0,
              publishedRetreats: orgDetail.retreats?.filter(r => r.status === 'published').length || 0,
              totalBookings: bookings?.length || 0,
              confirmedBookings: bookings?.filter(b => b.status === 'confirmed').length || 0,
              totalRevenue: bookings?.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + Number(b.total_amount), 0) || 0
            }
          }
        };
        break;

      case 'stats':
        const { data: allOrgs } = await supabase
          .from('organizations')
          .select('id, status, created_at');

        const now = new Date();
        const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const newOrgsThisMonth = allOrgs?.filter(o => new Date(o.created_at) >= thisMonth).length || 0;

        result = {
          total: allOrgs?.length || 0,
          approved: allOrgs?.filter(o => o.status === 'approved').length || 0,
          pending: allOrgs?.filter(o => o.status === 'pending').length || 0,
          suspended: allOrgs?.filter(o => o.status === 'suspended').length || 0,
          newThisMonth: newOrgsThisMonth
        };
        break;

      case 'approve':
        if (!orgId) {
          return new Response(JSON.stringify({ error: 'Organization ID required' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const { data: approvedOrg, error: approveError } = await supabase
          .from('organizations')
          .update({ status: 'approved' })
          .eq('id', orgId)
          .select()
          .single();

        if (approveError) throw approveError;

        // Log audit
        await supabase
          .from('audit_logs')
          .insert({
            user_id: user.id,
            action: 'approve_organization',
            resource_type: 'organization',
            resource_id: orgId,
            new_value: { status: 'approved' }
          });

        result = { organization: approvedOrg };
        console.log(`Admin ${user.id} approved organization ${orgId}`);
        break;

      case 'suspend':
        if (!orgId) {
          return new Response(JSON.stringify({ error: 'Organization ID required' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const { reason } = await req.json();

        const { data: suspendedOrg, error: suspendError } = await supabase
          .from('organizations')
          .update({ status: 'suspended' })
          .eq('id', orgId)
          .select()
          .single();

        if (suspendError) throw suspendError;

        // Also unpublish all retreats
        await supabase
          .from('retreats')
          .update({ status: 'draft' })
          .eq('organization_id', orgId)
          .eq('status', 'published');

        // Log audit
        await supabase
          .from('audit_logs')
          .insert({
            user_id: user.id,
            action: 'suspend_organization',
            resource_type: 'organization',
            resource_id: orgId,
            new_value: { status: 'suspended', reason },
            risk_level: 'high'
          });

        result = { organization: suspendedOrg };
        console.log(`Admin ${user.id} suspended organization ${orgId}: ${reason}`);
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
    console.error('Admin organizations error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
