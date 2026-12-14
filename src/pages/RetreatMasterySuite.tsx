import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Building2, Users, Calendar, TrendingUp, Target, 
  Briefcase, Globe, Award, BarChart3, Settings,
  Plus, Search, Filter, Download, Bell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const stats = [
  { label: "Active Programs", value: "24", change: "+3", icon: Briefcase },
  { label: "Total Participants", value: "1,847", change: "+156", icon: Users },
  { label: "Revenue YTD", value: "$2.4M", change: "+18%", icon: TrendingUp },
  { label: "Avg. Satisfaction", value: "4.8", change: "+0.2", icon: Award },
];

const upcomingRetreats = [
  { id: 1, name: "Leadership Summit 2026", company: "TechCorp Inc.", date: "Jan 15-18", participants: 45, status: "confirmed" },
  { id: 2, name: "Team Building Retreat", company: "Finance Global", date: "Jan 22-25", participants: 32, status: "pending" },
  { id: 3, name: "Executive Wellness Week", company: "Health Partners", date: "Feb 5-12", participants: 18, status: "confirmed" },
  { id: 4, name: "Innovation Workshop", company: "StartupXYZ", date: "Feb 15-17", participants: 28, status: "draft" },
];

const performanceMetrics = [
  { metric: "Booking Conversion", value: 72, target: 80 },
  { metric: "Client Retention", value: 89, target: 85 },
  { metric: "NPS Score", value: 78, target: 75 },
  { metric: "Revenue Growth", value: 65, target: 70 },
];

const RetreatMasterySuite = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
            >
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  Retreat Mastery Suite
                </h1>
                <p className="text-muted-foreground text-lg">
                  Corporate Wellness & Retreat Planning Command Center
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" size="sm">
                  <Bell className="h-4 w-4 mr-2" />
                  Notifications
                </Button>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  New Program
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="container mx-auto px-4 -mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-border/50 shadow-sm">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                        <Badge variant="secondary" className="mt-2 text-xs">
                          {stat.change} this month
                        </Badge>
                      </div>
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <stat.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Main Content */}
        <section className="container mx-auto px-4 py-8">
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="bg-muted/50">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="programs">Programs</TabsTrigger>
              <TabsTrigger value="clients">Clients</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Upcoming Retreats */}
                <Card className="lg:col-span-2">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Upcoming Programs</CardTitle>
                      <div className="flex gap-2">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 h-8 w-40"
                          />
                        </div>
                        <Button variant="outline" size="sm">
                          <Filter className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {upcomingRetreats.map((retreat) => (
                        <div
                          key={retreat.id}
                          className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                              <Building2 className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{retreat.name}</p>
                              <p className="text-sm text-muted-foreground">{retreat.company}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-6 text-sm">
                            <div className="text-right">
                              <p className="text-foreground">{retreat.date}</p>
                              <p className="text-muted-foreground">{retreat.participants} participants</p>
                            </div>
                            <Badge
                              variant={
                                retreat.status === "confirmed" ? "default" :
                                retreat.status === "pending" ? "secondary" : "outline"
                              }
                            >
                              {retreat.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="ghost" className="w-full mt-4">
                      View All Programs
                    </Button>
                  </CardContent>
                </Card>

                {/* Performance Metrics */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Performance Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    {performanceMetrics.map((item) => (
                      <div key={item.metric} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{item.metric}</span>
                          <span className="font-medium text-foreground">
                            {item.value}% / {item.target}%
                          </span>
                        </div>
                        <Progress 
                          value={item.value} 
                          className="h-2"
                        />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { icon: Calendar, label: "Schedule Retreat", desc: "Plan new corporate program" },
                  { icon: Users, label: "Manage Clients", desc: "View client database" },
                  { icon: BarChart3, label: "View Reports", desc: "Analytics & insights" },
                  { icon: Globe, label: "Explore Venues", desc: "Browse partner retreats" },
                ].map((action) => (
                  <Card 
                    key={action.label}
                    className="cursor-pointer hover:border-primary/50 transition-colors"
                  >
                    <CardContent className="p-5">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center">
                          <action.icon className="h-5 w-5 text-secondary-foreground" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{action.label}</p>
                          <p className="text-sm text-muted-foreground">{action.desc}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="programs">
              <Card>
                <CardContent className="p-8 text-center">
                  <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Programs Management</h3>
                  <p className="text-muted-foreground">Create and manage corporate retreat programs</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="clients">
              <Card>
                <CardContent className="p-8 text-center">
                  <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Client Management</h3>
                  <p className="text-muted-foreground">Manage corporate clients and contacts</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics">
              <Card>
                <CardContent className="p-8 text-center">
                  <BarChart3 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Analytics Dashboard</h3>
                  <p className="text-muted-foreground">View detailed performance analytics</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings">
              <Card>
                <CardContent className="p-8 text-center">
                  <Settings className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Suite Settings</h3>
                  <p className="text-muted-foreground">Configure your Retreat Mastery Suite</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default RetreatMasterySuite;
