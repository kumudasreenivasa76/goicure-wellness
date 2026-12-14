import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  DollarSign, TrendingUp, TrendingDown, CreditCard,
  FileText, Download, Calendar, PieChart
} from "lucide-react";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

// Finance Manager Permissions:
// - view_revenue, view_commissions, download_invoices, export_data
// NO access to: manage_payouts (view only), listings, bookings, team management, content

export default function FinanceManagerDashboard() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <PartnerSidebar />
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Finance Dashboard</h1>
                <p className="text-muted-foreground mt-1">View revenue, reports & financial data</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 rounded-full">
                <DollarSign className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-600">Finance Manager</span>
              </div>
            </div>

            {/* Financial Overview - View only */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="border-l-4 border-l-green-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Revenue (YTD)</p>
                      <p className="text-2xl font-bold">$248,500</p>
                      <p className="text-xs text-green-600 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" /> +18% vs last year
                      </p>
                    </div>
                    <DollarSign className="h-10 w-10 text-green-500 opacity-80" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-blue-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">This Month</p>
                      <p className="text-2xl font-bold">$32,400</p>
                      <p className="text-xs text-blue-600">Dec 2024</p>
                    </div>
                    <Calendar className="h-10 w-10 text-blue-500 opacity-80" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Pending Payouts</p>
                      <p className="text-2xl font-bold">$12,850</p>
                      <p className="text-xs text-purple-600">Next: Dec 20</p>
                    </div>
                    <CreditCard className="h-10 w-10 text-purple-500 opacity-80" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Platform Fees</p>
                      <p className="text-2xl font-bold">$4,850</p>
                      <p className="text-xs text-muted-foreground">This month</p>
                    </div>
                    <PieChart className="h-10 w-10 text-orange-500 opacity-80" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Revenue by Retreat */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Revenue by Retreat</CardTitle>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "7-Day Yoga Immersion", revenue: 85000, bookings: 42, avg: 2024 },
                    { name: "Corporate Wellness Package", revenue: 72000, bookings: 6, avg: 12000 },
                    { name: "Weekend Detox Retreat", revenue: 45500, bookings: 65, avg: 700 },
                    { name: "Meditation & Mindfulness", revenue: 28000, bookings: 35, avg: 800 },
                  ].map((retreat, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium">{retreat.name}</p>
                          <p className="font-semibold">${retreat.revenue.toLocaleString()}</p>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${(retreat.revenue / 85000) * 100}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground mt-1">
                          <span>{retreat.bookings} bookings</span>
                          <span>Avg: ${retreat.avg.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Payout History - View only */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Payout History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { date: "Dec 1, 2024", amount: 15200, method: "Bank Transfer", status: "completed" },
                      { date: "Nov 15, 2024", amount: 12800, method: "Bank Transfer", status: "completed" },
                      { date: "Nov 1, 2024", amount: 18500, method: "Bank Transfer", status: "completed" },
                      { date: "Oct 15, 2024", amount: 14200, method: "Bank Transfer", status: "completed" },
                    ].map((payout, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium">{payout.date}</p>
                          <p className="text-sm text-muted-foreground">{payout.method}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-green-600">${payout.amount.toLocaleString()}</p>
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                            {payout.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Transactions - View only */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { type: "Booking", guest: "Sarah M.", amount: 2400, date: "Dec 15" },
                      { type: "Refund", guest: "John D.", amount: -850, date: "Dec 14" },
                      { type: "Booking", guest: "Emma L.", amount: 1200, date: "Dec 13" },
                      { type: "Booking", guest: "Corp. Client", amount: 12000, date: "Dec 12" },
                    ].map((tx, i) => (
                      <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                            tx.amount > 0 ? 'bg-green-100' : 'bg-red-100'
                          }`}>
                            {tx.amount > 0 ? (
                              <TrendingUp className="h-4 w-4 text-green-600" />
                            ) : (
                              <TrendingDown className="h-4 w-4 text-red-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{tx.guest}</p>
                            <p className="text-xs text-muted-foreground">{tx.type}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString()}
                          </p>
                          <p className="text-xs text-muted-foreground">{tx.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Financial Reports - Download only */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Financial Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { name: "Monthly Revenue Report", period: "December 2024", type: "PDF" },
                    { name: "Quarterly Summary", period: "Q4 2024", type: "PDF" },
                    { name: "Annual Tax Report", period: "2024", type: "PDF" },
                    { name: "Booking Transactions", period: "Last 30 days", type: "CSV" },
                    { name: "Payout Summary", period: "2024", type: "PDF" },
                    { name: "Commission Breakdown", period: "2024", type: "PDF" },
                  ].map((report, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <FileText className="h-8 w-8 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{report.name}</p>
                          <p className="text-sm text-muted-foreground">{report.period}</p>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
