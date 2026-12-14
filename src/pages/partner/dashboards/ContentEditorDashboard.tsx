import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  FileText, Image, Edit, Eye, 
  Clock, CheckCircle, AlertTriangle
} from "lucide-react";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

// Content Editor Permissions:
// - create_listing, edit_listing, upload_media, edit_seo, manage_rooms, manage_schedule, manage_addons
// NO access to: delete_listing, publish_listing, set_policies, finance, bookings, team management

export default function ContentEditorDashboard() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <PartnerSidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Content Dashboard</h1>
                <p className="text-muted-foreground mt-1">Edit retreat content, photos & descriptions</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/10 rounded-full">
                <Edit className="h-4 w-4 text-purple-600" />
                <span className="text-sm font-medium text-purple-600">Content Editor</span>
              </div>
            </div>

            {/* Content Stats - Only content-related metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="border-l-4 border-l-blue-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Draft Content</p>
                      <p className="text-2xl font-bold">5</p>
                    </div>
                    <FileText className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-yellow-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Pending Review</p>
                      <p className="text-2xl font-bold">3</p>
                    </div>
                    <Clock className="h-8 w-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-green-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Published</p>
                      <p className="text-2xl font-bold">28</p>
                    </div>
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Images</p>
                      <p className="text-2xl font-bold">156</p>
                    </div>
                    <Image className="h-8 w-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions - Content editing only */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Edit className="h-5 w-5" />
                    <span>Edit Retreat Page</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Image className="h-5 w-5" />
                    <span>Upload Photos</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <FileText className="h-5 w-5" />
                    <span>Edit Descriptions</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Eye className="h-5 w-5" />
                    <span>Preview Changes</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Content Items */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Retreat Listings - View/Edit only, no publish */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Retreat Listings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { name: "7-Day Yoga Immersion", status: "published", lastEdit: "2 days ago" },
                    { name: "Weekend Detox Retreat", status: "draft", lastEdit: "5 hours ago" },
                    { name: "Corporate Wellness Package", status: "pending", lastEdit: "1 day ago" },
                    { name: "Meditation & Mindfulness", status: "published", lastEdit: "1 week ago" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Last edited: {item.lastEdit}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          item.status === 'published' ? 'bg-green-100 text-green-700' :
                          item.status === 'draft' ? 'bg-gray-100 text-gray-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {item.status}
                        </span>
                        <Button size="sm" variant="ghost">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Edits */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Your Recent Edits</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { action: "Updated hero image", page: "7-Day Yoga Immersion", time: "2 hours ago" },
                    { action: "Edited description", page: "Weekend Detox", time: "5 hours ago" },
                    { action: "Added highlights", page: "Corporate Wellness", time: "1 day ago" },
                    { action: "Uploaded 5 photos", page: "Meditation Retreat", time: "2 days ago" },
                  ].map((edit, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div>
                        <p className="font-medium text-sm">{edit.action}</p>
                        <p className="text-xs text-muted-foreground">{edit.page}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{edit.time}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Media Library */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Media Library</CardTitle>
                <Button size="sm">
                  <Image className="h-4 w-4 mr-2" />
                  Upload New
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="aspect-square bg-muted rounded-lg flex items-center justify-center hover:ring-2 hover:ring-primary cursor-pointer transition-all">
                      <Image className="h-8 w-8 text-muted-foreground" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Content Guidelines - Important for editors */}
            <Card className="border-yellow-200 bg-yellow-50/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-yellow-700">
                  <AlertTriangle className="h-5 w-5" />
                  Content Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-yellow-700">
                  <li>• All images must be high-resolution (min 1920x1080)</li>
                  <li>• Descriptions should be between 150-300 words</li>
                  <li>• Content changes require owner approval before publishing</li>
                  <li>• You cannot publish or set pricing - submit for review</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
