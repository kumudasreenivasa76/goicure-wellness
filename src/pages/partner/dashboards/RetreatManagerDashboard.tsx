import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Calendar, Users, ClipboardList, Clock, 
  CheckCircle, AlertCircle, MapPin, Utensils
} from "lucide-react";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

// Retreat Manager Permissions:
// - view_bookings, manage_availability, accept_bookings, manage_guests, checkin_checkout
// - message_guests
// NO access to: finance, team management, content editing, publishing

export default function RetreatManagerDashboard() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <PartnerSidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Operations Dashboard</h1>
                <p className="text-muted-foreground mt-1">Manage day-to-day retreat operations & guests</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 rounded-full">
                <ClipboardList className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-600">Retreat Manager</span>
              </div>
            </div>

            {/* Operations Stats - Only operational metrics */}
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
                      <p className="text-sm text-muted-foreground">Action Required</p>
                      <p className="text-2xl font-bold">3</p>
                    </div>
                    <AlertCircle className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Today's Schedule - Operational view */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Today's Schedule - December 16, 2024
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { time: "06:00 AM", activity: "Morning Yoga Session", location: "Main Shala", facilitator: "Maya Chen", guests: 18 },
                    { time: "08:00 AM", activity: "Breakfast Service", location: "Dining Hall", facilitator: "Kitchen Team", guests: 24 },
                    { time: "10:00 AM", activity: "Meditation Workshop", location: "Garden Pavilion", facilitator: "Jordan Lee", guests: 12 },
                    { time: "03:00 PM", activity: "Guest Check-ins", location: "Reception", facilitator: "Front Desk", guests: 8 },
                    { time: "05:00 PM", activity: "Evening Yoga Flow", location: "Main Shala", facilitator: "Maya Chen", guests: 20 },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors">
                      <div className="w-24 text-sm font-medium text-primary">{item.time}</div>
                      <div className="flex-1">
                        <p className="font-medium">{item.activity}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" /> {item.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" /> {item.guests} guests
                          </span>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">{item.facilitator}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Arriving Guests */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-green-600">Arriving Today</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { name: "Sarah Mitchell", room: "Lotus Suite", arrival: "2:00 PM", dietary: "Vegan" },
                    { name: "John & Maria Davis", room: "Garden Villa", arrival: "3:30 PM", dietary: "Vegetarian" },
                    { name: "Emma Thompson", room: "Mountain View 3", arrival: "4:00 PM", dietary: "Gluten-free" },
                  ].map((guest, i) => (
                    <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{guest.name}</p>
                        <p className="text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" /> {guest.room}
                          </span>
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Utensils className="h-3 w-3" /> {guest.dietary}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-green-600">{guest.arrival}</p>
                        <Button size="sm" variant="outline" className="mt-1">
                          Check In
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Departing Guests */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-orange-600">Departing Today</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { name: "Michael Brown", room: "Ocean Suite", checkout: "10:00 AM", status: "checked-out" },
                    { name: "Lisa Chen", room: "Garden Room 2", checkout: "11:00 AM", status: "in-progress" },
                    { name: "David Wilson", room: "Mountain View 1", checkout: "12:00 PM", status: "pending" },
                  ].map((guest, i) => (
                    <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{guest.name}</p>
                        <p className="text-sm text-muted-foreground">{guest.room}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm">{guest.checkout}</p>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          guest.status === 'checked-out' ? 'bg-green-100 text-green-700' :
                          guest.status === 'in-progress' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {guest.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Action Items */}
            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="text-lg text-red-600 flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Action Required
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { task: "Confirm dietary requirements for new arrivals", priority: "high", due: "Today" },
                  { task: "Room 5 - AC maintenance request", priority: "medium", due: "Today" },
                  { task: "Restock yoga props in main shala", priority: "low", due: "Tomorrow" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`h-3 w-3 rounded-full ${
                        item.priority === 'high' ? 'bg-red-500' :
                        item.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                      }`} />
                      <p className="font-medium">{item.task}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-muted-foreground">{item.due}</span>
                      <Button size="sm" variant="outline">Mark Done</Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
