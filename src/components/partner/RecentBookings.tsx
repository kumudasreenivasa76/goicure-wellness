import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Eye, MoreHorizontal, Calendar, MapPin, MessageSquare, Download, CheckCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";

const bookings = [
  {
    id: 1,
    guest: "Sarah Johnson",
    email: "sarah.j@email.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
    retreat: "7-Day Ayurveda Cleanse",
    dates: "Jun 15-22, 2025",
    status: "confirmed",
    amount: "$1,299",
    location: "Rishikesh, India",
  },
  {
    id: 2,
    guest: "Michael Chen",
    email: "m.chen@email.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
    retreat: "Yoga & Meditation Retreat",
    dates: "Jun 20-27, 2025",
    status: "pending",
    amount: "$899",
    location: "Bali, Indonesia",
  },
  {
    id: 3,
    guest: "Emma Williams",
    email: "emma.w@email.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma",
    retreat: "Mountain Wellness Escape",
    dates: "Jul 1-8, 2025",
    status: "confirmed",
    amount: "$1,499",
    location: "Swiss Alps",
  },
  {
    id: 4,
    guest: "David Brown",
    email: "david.b@email.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david",
    retreat: "Detox & Renewal Program",
    dates: "Jul 10-17, 2025",
    status: "confirmed",
    amount: "$1,099",
    location: "Kerala, India",
  },
];

const statusStyles = {
  confirmed: {
    bg: "bg-green-500/10",
    text: "text-green-700 dark:text-green-400",
    dot: "bg-green-500",
  },
  pending: {
    bg: "bg-amber-500/10",
    text: "text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500 animate-pulse",
  },
  cancelled: {
    bg: "bg-red-500/10",
    text: "text-red-700 dark:text-red-400",
    dot: "bg-red-500",
  },
};

export function RecentBookings() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const handleAction = (action: string, guest: string) => {
    toast.success(`${action} for ${guest}`, {
      description: "Action completed successfully",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg font-semibold">Recent Bookings</CardTitle>
            <CardDescription>Latest retreat reservations from guests</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="h-8 gap-2">
            View All
            <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-[10px]">
              {bookings.length}
            </Badge>
          </Button>
        </CardHeader>
        <CardContent className="px-0">
          <div className="divide-y divide-border/50">
            <AnimatePresence>
              {bookings.map((booking, index) => {
                const status = statusStyles[booking.status as keyof typeof statusStyles];
                return (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onMouseEnter={() => setHoveredId(booking.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={cn(
                      "flex items-center justify-between px-6 py-4 transition-all duration-300 cursor-pointer relative",
                      hoveredId === booking.id ? "bg-muted/50" : "hover:bg-muted/30"
                    )}
                  >
                    {/* Active indicator */}
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: hoveredId === booking.id ? 1 : 0 }}
                      transition={{ duration: 0.2 }}
                    />
                    
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <Avatar className="h-11 w-11 border-2 border-background shadow-sm ring-2 ring-transparent hover:ring-primary/20 transition-all">
                          <AvatarImage src={booking.avatar} />
                          <AvatarFallback className="bg-primary/10 text-primary font-medium">
                            {booking.guest.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                      </motion.div>
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-sm truncate">{booking.guest}</p>
                          <Badge 
                            variant="secondary" 
                            className={cn("text-[10px] px-2 py-0 h-5", status.bg, status.text)}
                          >
                            <span className={cn("w-1.5 h-1.5 rounded-full mr-1.5", status.dot)} />
                            {booking.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-foreground/80 truncate">{booking.retreat}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {booking.dates}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {booking.location}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <motion.span 
                        className="font-bold text-base min-w-[80px] text-right"
                        animate={{ 
                          scale: hoveredId === booking.id ? 1.05 : 1,
                          color: hoveredId === booking.id ? "hsl(var(--primary))" : "hsl(var(--foreground))"
                        }}
                      >
                        {booking.amount}
                      </motion.span>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="icon" variant="ghost" className="h-8 w-8 rounded-lg hover:bg-primary/10">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem onClick={() => handleAction("Viewing details", booking.guest)}>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAction("Opening chat", booking.guest)}>
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Send Message
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAction("Downloading invoice", booking.guest)}>
                            <Download className="h-4 w-4 mr-2" />
                            Download Invoice
                          </DropdownMenuItem>
                          {booking.status === "pending" && (
                            <DropdownMenuItem 
                              onClick={() => handleAction("Confirmed booking", booking.guest)}
                              className="text-green-600"
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Confirm Booking
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
