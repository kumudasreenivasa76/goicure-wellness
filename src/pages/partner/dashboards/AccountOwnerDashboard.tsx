import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, ChevronRight } from "lucide-react";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useUserOrganization } from "@/hooks/useOrganization";
import { useOrgMembers } from "@/hooks/usePermissions";
import { useOwnerDashboardStats, useRecentBookings } from "@/hooks/useDashboardData";
import { useRetreats } from "@/hooks/useRetreats";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";

// Real retreat images for visual elements
import retreatImage1 from "@/assets/retreat-yoga.jpg";
import retreatImage2 from "@/assets/retreat-spa.jpg";
import retreatImage3 from "@/assets/retreat-mountain.jpg";

export default function AccountOwnerDashboard() {
  const navigate = useNavigate();
  const { data: organization, isLoading: orgLoading } = useUserOrganization();
  const { data: stats, isLoading: statsLoading } = useOwnerDashboardStats(organization?.id);
  const { data: members = [] } = useOrgMembers(organization?.id);
  const { data: recentBookings = [], isLoading: bookingsLoading } = useRecentBookings(organization?.id);
  const { data: retreats = [] } = useRetreats(organization?.id);

  const isLoading = orgLoading || statsLoading;
  const publishedRetreats = retreats.filter(r => r.status === 'published').length;
  const draftRetreats = retreats.filter(r => r.status === 'draft').length;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <PartnerSidebar />
        <main className="flex-1 overflow-auto">
          {/* Hero Header with Background */}
          <div className="relative bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-white">
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `url(${retreatImage1})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div className="relative z-10 px-8 py-12 max-w-7xl mx-auto">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-stone-300 text-sm tracking-wide uppercase mb-2">Welcome back</p>
                  <h1 className="text-4xl font-serif font-light tracking-tight">
                    {organization?.name || 'Your Retreat Business'}
                  </h1>
                  <p className="text-stone-400 mt-2 max-w-xl">
                    Manage your retreats, team, and revenue all in one place
                  </p>
                </div>
                <div className="hidden md:block bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
                  <p className="text-xs text-stone-300">Account Status</p>
                  <p className="text-sm font-medium">Owner</p>
                </div>
              </div>
            </div>
          </div>

          <div className="px-8 py-8 max-w-7xl mx-auto space-y-8">
            {isLoading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <>
                {/* Key Metrics - Clean Card Design */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                  <Card className="group hover:shadow-lg transition-shadow duration-300 border-0 shadow-sm bg-white">
                    <CardContent className="p-6">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Total Revenue</p>
                      <p className="text-3xl font-light mt-2 text-foreground">
                        ${(stats?.totalRevenue || 0).toLocaleString()}
                      </p>
                      <div className="mt-4 h-1 bg-emerald-100 rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-emerald-500 rounded-full" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">All time earnings</p>
                    </CardContent>
                  </Card>

                  <Card className="group hover:shadow-lg transition-shadow duration-300 border-0 shadow-sm bg-white">
                    <CardContent className="p-6">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Active Bookings</p>
                      <p className="text-3xl font-light mt-2 text-foreground">
                        {stats?.activeBookings || 0}
                      </p>
                      <div className="mt-4 h-1 bg-blue-100 rounded-full overflow-hidden">
                        <div className="h-full w-1/2 bg-blue-500 rounded-full" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">{stats?.pendingBookings || 0} pending confirmation</p>
                    </CardContent>
                  </Card>

                  <Card className="group hover:shadow-lg transition-shadow duration-300 border-0 shadow-sm bg-white">
                    <CardContent className="p-6">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Team Members</p>
                      <p className="text-3xl font-light mt-2 text-foreground">
                        {stats?.teamMembers || members.length}
                      </p>
                      <div className="mt-4 h-1 bg-violet-100 rounded-full overflow-hidden">
                        <div className="h-full w-2/3 bg-violet-500 rounded-full" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">Active collaborators</p>
                    </CardContent>
                  </Card>

                  <Card className="group hover:shadow-lg transition-shadow duration-300 border-0 shadow-sm bg-white">
                    <CardContent className="p-6">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Active Retreats</p>
                      <p className="text-3xl font-light mt-2 text-foreground">
                        {publishedRetreats}
                      </p>
                      <div className="mt-4 h-1 bg-amber-100 rounded-full overflow-hidden">
                        <div className="h-full w-4/5 bg-amber-500 rounded-full" />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">{draftRetreats} in draft</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions - Image Based Design */}
                <div>
                  <h2 className="text-lg font-medium text-foreground mb-4">Quick Actions</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <button 
                      onClick={() => navigate('/partner/retreats')}
                      className="group relative h-32 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                    >
                      <img 
                        src={retreatImage1} 
                        alt="" 
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-white font-medium">Manage Retreats</p>
                        <p className="text-white/70 text-sm">{retreats.length} total</p>
                      </div>
                    </button>

                    <button 
                      onClick={() => navigate('/partner/team')}
                      className="group relative h-32 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                    >
                      <img 
                        src={retreatImage2} 
                        alt="" 
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-white font-medium">Manage Team</p>
                        <p className="text-white/70 text-sm">{members.length} members</p>
                      </div>
                    </button>

                    <button 
                      onClick={() => navigate('/partner/revenue')}
                      className="group relative h-32 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                    >
                      <img 
                        src={retreatImage3} 
                        alt="" 
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-white font-medium">View Revenue</p>
                        <p className="text-white/70 text-sm">Financial overview</p>
                      </div>
                    </button>

                    <button 
                      onClick={() => navigate('/partner/analytics')}
                      className="group relative h-32 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-stone-900"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-stone-800 to-stone-900" />
                      <div className="absolute inset-0 flex flex-col justify-end p-4">
                        <p className="text-white font-medium">View Reports</p>
                        <p className="text-white/70 text-sm">Analytics & insights</p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Recent Bookings & Team */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Recent Bookings */}
                  <Card className="border-0 shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-base font-medium">Recent Bookings</CardTitle>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-muted-foreground hover:text-foreground"
                        onClick={() => navigate('/partner/bookings')}
                      >
                        View all <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </CardHeader>
                    <CardContent>
                      {bookingsLoading ? (
                        <div className="flex items-center justify-center py-8">
                          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                        </div>
                      ) : recentBookings.length === 0 ? (
                        <div className="text-center py-10">
                          <p className="text-muted-foreground">No bookings yet</p>
                          <p className="text-sm text-muted-foreground/70 mt-1">Bookings will appear here once guests reserve</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {recentBookings.slice(0, 5).map((booking: any) => (
                            <div 
                              key={booking.id} 
                              className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 font-medium">
                                  {(booking.profiles?.full_name || 'G')[0]}
                                </div>
                                <div>
                                  <p className="font-medium text-sm">{booking.profiles?.full_name || 'Guest'}</p>
                                  <p className="text-xs text-muted-foreground">{booking.retreats?.title}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-medium text-sm">${Number(booking.total_amount).toLocaleString()}</p>
                                <span className={`text-xs px-2 py-0.5 rounded-full ${
                                  booking.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700' : 
                                  booking.status === 'cancelled' ? 'bg-red-50 text-red-700' :
                                  'bg-amber-50 text-amber-700'
                                }`}>
                                  {booking.status}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Team Members */}
                  <Card className="border-0 shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-base font-medium">Team Members</CardTitle>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-muted-foreground hover:text-foreground"
                        onClick={() => navigate('/partner/team')}
                      >
                        Manage <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </CardHeader>
                    <CardContent>
                      {members.length === 0 ? (
                        <div className="text-center py-10">
                          <p className="text-muted-foreground">No team members yet</p>
                          <p className="text-sm text-muted-foreground/70 mt-1 mb-4">Invite your first team member</p>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => navigate('/partner/team')}
                          >
                            Invite Members
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {members.slice(0, 5).map((member: any) => (
                            <div 
                              key={member.id} 
                              className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-stone-800 flex items-center justify-center text-white font-medium">
                                  {(member.profiles?.full_name || 'U')[0]}
                                </div>
                                <div>
                                  <p className="font-medium text-sm">{member.profiles?.full_name || 'Unknown'}</p>
                                  <p className="text-xs text-muted-foreground capitalize">
                                    {member.role?.replace(/_/g, ' ')}
                                  </p>
                                </div>
                              </div>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                member.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                              }`}>
                                {member.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
