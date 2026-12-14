import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users, ClipboardCheck, Phone, AlertCircle,
  CheckCircle, Clock, MapPin, MessageSquare, Utensils
} from "lucide-react";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

// Onsite Staff Permissions:
// - checkin_checkout, manage_guests (limited)
// - message_guests (limited)
// NO access to: finance, content editing, team management, bookings management

export default function OnsiteStaffDashboard() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <PartnerSidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Staff Dashboard</h1>
                <p className="text-muted-foreground mt-1">Guest check-in/out and support</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-teal-500/10 rounded-full">
                <ClipboardCheck className="h-4 w-4 text-teal-600" />
                <span className="text-sm font-medium text-teal-600">Onsite Staff</span>
              </div>
            </div>

            {/* Quick Stats - Only check-in/out relevant */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="border-l-4 border-l-green-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Check-ins Today</p>
                      <p className="text-2xl font-bold">8</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Check-outs Today</p>
                      <p className="text-2xl font-bold">5</p>
                    </div>
                    <Clock className="h-8 w-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-blue-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Current Guests</p>
                      <p className="text-2xl font-bold">24</p>
                    </div>
                    <Users className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-red-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Open Requests</p>
                      <p className="text-2xl font-bold">3</p>
                    </div>
                    <AlertCircle className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Check-in/Check-out Lists */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Arrivals */}
              <Card>
                <CardHeader className="bg-green-50 dark:bg-green-950/20 border-b">
                  <CardTitle className="text-lg text-green-700 dark:text-green-400 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5" />
                    Arrivals Today
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-3">
                  {[
                    { name: "Sarah Mitchell", room: "Lotus Suite", time: "2:00 PM", dietary: "Vegan" },
                    { name: "John & Maria Davis", room: "Garden Villa", time: "3:30 PM", dietary: "Vegetarian" },
                    { name: "Emma Thompson", room: "Mountain View 3", time: "4:00 PM", dietary: "Gluten-free" },
                    { name: "Michael Brown", room: "Ocean Room 2", time: "5:00 PM", dietary: "No restrictions" },
                  ].map((guest, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                      <div>
                        <p className="font-medium">{guest.name}</p>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" /> {guest.room}
                          </span>
                          <span className="flex items-center gap-1">
                            <Utensils className="h-3 w-3" /> {guest.dietary}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{guest.time}</p>
                        <Button size="sm" className="mt-2 bg-green-600 hover:bg-green-700">
                          Check In
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Departures */}
              <Card>
                <CardHeader className="bg-orange-50 dark:bg-orange-950/20 border-b">
                  <CardTitle className="text-lg text-orange-700 dark:text-orange-400 flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Departures Today
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-3">
                  {[
                    { name: "Lisa Chen", room: "Garden Room 2", time: "10:00 AM", status: "checked-out" },
                    { name: "David Wilson", room: "Mountain View 1", time: "11:00 AM", status: "in-progress" },
                    { name: "Amy Johnson", room: "Lotus Room 3", time: "11:30 AM", status: "pending" },
                    { name: "Robert Lee", room: "Ocean Suite", time: "12:00 PM", status: "pending" },
                  ].map((guest, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                      <div>
                        <p className="font-medium">{guest.name}</p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {guest.room}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{guest.time}</p>
                        {guest.status === 'checked-out' ? (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Done</span>
                        ) : guest.status === 'in-progress' ? (
                          <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">In Progress</span>
                        ) : (
                          <Button size="sm" variant="outline" className="mt-2">
                            Check Out
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Guest Requests */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Guest Requests
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { guest: "Sarah M. (Room 5)", request: "Extra towels needed", priority: "low", time: "30 min ago" },
                    { guest: "John D. (Villa 2)", request: "AC not cooling properly", priority: "high", time: "1 hour ago" },
                    { guest: "Emma L. (Room 8)", request: "Request for late checkout", priority: "medium", time: "2 hours ago" },
                  ].map((req, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className={`h-3 w-3 rounded-full ${
                          req.priority === 'high' ? 'bg-red-500' :
                          req.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                        }`} />
                        <div>
                          <p className="font-medium">{req.request}</p>
                          <p className="text-sm text-muted-foreground">{req.guest}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-foreground">{req.time}</span>
                        <Button size="sm" variant="outline">Resolve</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Room Status - Simple view */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Room Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {[
                    { room: "Lotus Suite", status: "occupied" },
                    { room: "Garden Villa", status: "arriving" },
                    { room: "Mountain 1", status: "departing" },
                    { room: "Mountain 2", status: "occupied" },
                    { room: "Mountain 3", status: "arriving" },
                    { room: "Ocean Suite", status: "departing" },
                    { room: "Ocean Room 1", status: "occupied" },
                    { room: "Ocean Room 2", status: "arriving" },
                    { room: "Garden 1", status: "available" },
                    { room: "Garden 2", status: "cleaning" },
                    { room: "Lotus Room 1", status: "occupied" },
                    { room: "Lotus Room 2", status: "available" },
                  ].map((room, i) => (
                    <div key={i} className={`p-3 rounded-lg border text-center ${
                      room.status === 'occupied' ? 'bg-blue-50 dark:bg-blue-950/20 border-blue-200' :
                      room.status === 'arriving' ? 'bg-green-50 dark:bg-green-950/20 border-green-200' :
                      room.status === 'departing' ? 'bg-orange-50 dark:bg-orange-950/20 border-orange-200' :
                      room.status === 'cleaning' ? 'bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200' :
                      'bg-gray-50 dark:bg-gray-900/20 border-gray-200'
                    }`}>
                      <p className="font-medium text-sm">{room.room}</p>
                      <p className={`text-xs mt-1 ${
                        room.status === 'occupied' ? 'text-blue-600' :
                        room.status === 'arriving' ? 'text-green-600' :
                        room.status === 'departing' ? 'text-orange-600' :
                        room.status === 'cleaning' ? 'text-yellow-600' :
                        'text-gray-600'
                      }`}>
                        {room.status}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-6 mt-4 text-sm flex-wrap">
                  <div className="flex items-center gap-2"><div className="h-3 w-3 rounded bg-blue-400" /> Occupied</div>
                  <div className="flex items-center gap-2"><div className="h-3 w-3 rounded bg-green-400" /> Arriving</div>
                  <div className="flex items-center gap-2"><div className="h-3 w-3 rounded bg-orange-400" /> Departing</div>
                  <div className="flex items-center gap-2"><div className="h-3 w-3 rounded bg-yellow-400" /> Cleaning</div>
                  <div className="flex items-center gap-2"><div className="h-3 w-3 rounded bg-gray-400" /> Available</div>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="border-red-200 bg-red-50/50 dark:bg-red-950/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Phone className="h-6 w-6 text-red-600" />
                    <div>
                      <p className="font-medium text-red-700 dark:text-red-400">Emergency Contact</p>
                      <p className="text-sm text-red-600 dark:text-red-500">Manager on duty: Maya Chen</p>
                    </div>
                  </div>
                  <Button variant="destructive">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
