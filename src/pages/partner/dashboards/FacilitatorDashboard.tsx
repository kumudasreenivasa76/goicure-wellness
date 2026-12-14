import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Calendar, Users, Clock, Star, 
  MessageSquare, Award, User
} from "lucide-react";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

// Facilitator Permissions:
// - View assigned sessions only
// - Manage own profile
// - message_guests (limited)
// NO access to: finance, bookings, content editing, team management, operations

export default function FacilitatorDashboard() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <PartnerSidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">My Dashboard</h1>
                <p className="text-muted-foreground mt-1">View your schedule and manage your profile</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-500/10 rounded-full">
                <Award className="h-4 w-4 text-indigo-600" />
                <span className="text-sm font-medium text-indigo-600">Facilitator</span>
              </div>
            </div>

            {/* Stats - Only facilitator-relevant */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="border-l-4 border-l-indigo-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Sessions This Week</p>
                      <p className="text-2xl font-bold">12</p>
                    </div>
                    <Calendar className="h-8 w-8 text-indigo-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-green-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Students</p>
                      <p className="text-2xl font-bold">156</p>
                    </div>
                    <Users className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-yellow-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Avg Rating</p>
                      <p className="text-2xl font-bold">4.9</p>
                    </div>
                    <Star className="h-8 w-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Reviews</p>
                      <p className="text-2xl font-bold">48</p>
                    </div>
                    <MessageSquare className="h-8 w-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* My Sessions Today */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  My Sessions Today - December 16, 2024
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { time: "06:00 - 07:30", name: "Morning Vinyasa Flow", location: "Main Shala", students: 18, status: "completed" },
                    { time: "10:00 - 11:00", name: "Meditation & Breathwork", location: "Garden Pavilion", students: 12, status: "completed" },
                    { time: "17:00 - 18:30", name: "Evening Hatha Yoga", location: "Main Shala", students: 15, status: "upcoming" },
                    { time: "19:30 - 20:00", name: "Yoga Nidra", location: "Relaxation Room", students: 20, status: "upcoming" },
                  ].map((session, i) => (
                    <div key={i} className={`flex items-center justify-between p-4 rounded-lg border ${
                      session.status === 'upcoming' ? 'bg-primary/5 border-primary/20' : 'bg-muted/50'
                    }`}>
                      <div className="flex items-center gap-4">
                        <div className="text-center min-w-[100px]">
                          <p className="font-mono text-sm font-medium">{session.time}</p>
                        </div>
                        <div>
                          <p className="font-medium">{session.name}</p>
                          <p className="text-sm text-muted-foreground">{session.location}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Users className="h-4 w-4" />
                          {session.students}
                        </div>
                        <span className={`text-xs px-3 py-1 rounded-full ${
                          session.status === 'upcoming' ? 'bg-primary text-primary-foreground' : 'bg-green-100 text-green-700'
                        }`}>
                          {session.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Weekly Schedule */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">This Week's Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { day: "Monday", sessions: 3, hours: "4.5" },
                      { day: "Tuesday", sessions: 2, hours: "3" },
                      { day: "Wednesday", sessions: 3, hours: "4" },
                      { day: "Thursday", sessions: 2, hours: "3" },
                      { day: "Friday", sessions: 2, hours: "3.5" },
                      { day: "Saturday", sessions: 1, hours: "2" },
                      { day: "Sunday", sessions: 0, hours: "0", off: true },
                    ].map((day, i) => (
                      <div key={i} className={`flex items-center justify-between p-3 rounded-lg ${
                        day.off ? 'bg-muted/30' : 'bg-muted/50'
                      }`}>
                        <p className={`font-medium ${day.off ? 'text-muted-foreground' : ''}`}>{day.day}</p>
                        {day.off ? (
                          <span className="text-sm text-muted-foreground">Day Off</span>
                        ) : (
                          <div className="flex items-center gap-4 text-sm">
                            <span>{day.sessions} sessions</span>
                            <span className="text-muted-foreground">{day.hours} hrs</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* My Reviews */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Reviews</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: "Sarah M.", rating: 5, comment: "Amazing morning flow! So energizing.", date: "2 days ago" },
                    { name: "John D.", rating: 5, comment: "Best meditation session I've experienced.", date: "4 days ago" },
                    { name: "Emma L.", rating: 4, comment: "Great class, loved the sequence.", date: "1 week ago" },
                  ].map((review, i) => (
                    <div key={i} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-primary font-medium text-sm">{review.name[0]}</span>
                          </div>
                          <span className="font-medium">{review.name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{review.comment}</p>
                      <p className="text-xs text-muted-foreground mt-2">{review.date}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* My Profile */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="h-5 w-5" />
                  My Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="h-32 w-32 rounded-full bg-muted flex items-center justify-center">
                    <User className="h-16 w-16 text-muted-foreground" />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold">Maya Chen</h3>
                      <p className="text-muted-foreground">Lead Yoga Instructor</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Vinyasa</span>
                      <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Hatha</span>
                      <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Meditation</span>
                      <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">Breathwork</span>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-1">
                        <Award className="h-4 w-4 text-primary" />
                        <span>RYT-500 Certified</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>10+ years experience</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Edit My Profile</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
