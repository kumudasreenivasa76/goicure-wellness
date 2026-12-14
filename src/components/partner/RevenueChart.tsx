import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, Tooltip, XAxis, YAxis, Area, AreaChart } from "recharts";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Download, TrendingUp, BarChart2 } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const revenueData = [
  { month: "Jan", revenue: 4500, bookings: 12 },
  { month: "Feb", revenue: 5200, bookings: 15 },
  { month: "Mar", revenue: 6800, bookings: 18 },
  { month: "Apr", revenue: 7500, bookings: 22 },
  { month: "May", revenue: 8900, bookings: 25 },
  { month: "Jun", revenue: 9200, bookings: 28 },
];

const bookingsData = [
  { month: "Jan", value: 12 },
  { month: "Feb", value: 15 },
  { month: "Mar", value: 18 },
  { month: "Apr", value: 22 },
  { month: "May", value: 25 },
  { month: "Jun", value: 28 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <motion.div 
        className="bg-card border border-border/50 rounded-xl p-3 shadow-xl backdrop-blur-sm"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <p className="font-semibold text-sm text-foreground mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div 
              className="w-2 h-2 rounded-full" 
              style={{ backgroundColor: entry.color }} 
            />
            <span className="text-muted-foreground">{entry.name}:</span>
            <span className="font-medium text-foreground">
              {entry.name === "Revenue" ? `$${entry.value.toLocaleString()}` : entry.value}
            </span>
          </div>
        ))}
      </motion.div>
    );
  }
  return null;
};

export function RevenueChart() {
  const [activeTab, setActiveTab] = useState("revenue");
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <BarChart2 className="h-4 w-4 text-primary" />
              <CardTitle className="text-lg font-semibold">Revenue Overview</CardTitle>
            </div>
            <CardDescription className="flex items-center gap-2">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <TrendingUp className="h-4 w-4 text-green-500" />
              </motion.div>
              <span className="text-green-600 font-medium">+23.5%</span>
              <span>from last period</span>
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-auto">
              <TabsList className="h-8 bg-muted/50">
                <TabsTrigger value="revenue" className="text-xs h-6 px-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  Revenue
                </TabsTrigger>
                <TabsTrigger value="bookings" className="text-xs h-6 px-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  Bookings
                </TabsTrigger>
              </TabsList>
            </Tabs>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" size="sm" className="h-8 gap-1.5">
                <Download className="h-3.5 w-3.5" />
                Export
              </Button>
            </motion.div>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart 
              data={activeTab === "revenue" ? revenueData : bookingsData}
              onMouseMove={(e) => {
                if (e.activeLabel) setHoveredMonth(e.activeLabel as string);
              }}
              onMouseLeave={() => setHoveredMonth(null)}
            >
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="bookingsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(142, 76%, 36%)" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="hsl(142, 76%, 36%)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="month" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => activeTab === "revenue" ? `$${value / 1000}k` : value}
              />
              <Tooltip content={<CustomTooltip />} cursor={false} />
              <Area 
                type="monotone"
                dataKey={activeTab === "revenue" ? "revenue" : "value"} 
                stroke={activeTab === "revenue" ? "hsl(var(--primary))" : "hsl(142, 76%, 36%)"}
                strokeWidth={3}
                fill={activeTab === "revenue" ? "url(#revenueGradient)" : "url(#bookingsGradient)"}
                name={activeTab === "revenue" ? "Revenue" : "Bookings"}
                dot={(props) => {
                  const { cx, cy, payload } = props;
                  const isHovered = hoveredMonth === payload.month;
                  return (
                    <motion.circle
                      cx={cx}
                      cy={cy}
                      r={isHovered ? 6 : 4}
                      fill={activeTab === "revenue" ? "hsl(var(--primary))" : "hsl(142, 76%, 36%)"}
                      stroke="hsl(var(--background))"
                      strokeWidth={2}
                      animate={{ 
                        scale: isHovered ? 1.2 : 1,
                      }}
                    />
                  );
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
          
          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border/50">
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">$42.5k</p>
              <p className="text-xs text-muted-foreground">Total Revenue</p>
            </div>
            <div className="text-center border-x border-border/50">
              <p className="text-2xl font-bold text-foreground">120</p>
              <p className="text-xs text-muted-foreground">Total Bookings</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">$354</p>
              <p className="text-xs text-muted-foreground">Avg. Booking Value</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
