import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Video, MapPin, Star, Heart, Clock, Search } from "lucide-react";
import { Link } from "react-router-dom";

const YogaClasses = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [styleFilter, setStyleFilter] = useState("all");
  const [durationFilter, setDurationFilter] = useState("all");
  const [modalityFilter, setModalityFilter] = useState("all");

  const filteredClasses = allClasses.filter((classItem) => {
    const matchesSearch = classItem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         classItem.teacher.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = levelFilter === "all" || classItem.level === levelFilter;
    const matchesStyle = styleFilter === "all" || classItem.style === styleFilter;
    const matchesDuration = durationFilter === "all" || classItem.durationCategory === durationFilter;
    const matchesModality = modalityFilter === "all" || classItem.modality === modalityFilter;

    return matchesSearch && matchesLevel && matchesStyle && matchesDuration && matchesModality;
  });

  return (
    <div className="min-h-screen bg-background pt-20 pb-16 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-cormorant text-4xl md:text-5xl font-bold mb-4">
            Find Your Next Class
          </h1>
          <p className="text-muted-foreground text-lg">
            Times shown in your timezone
          </p>
        </div>

        {/* Search & Filters */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search classes or teachers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filters */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                <Select value={levelFilter} onValueChange={setLevelFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={styleFilter} onValueChange={setStyleFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Style" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Styles</SelectItem>
                    <SelectItem value="Vinyasa">Vinyasa</SelectItem>
                    <SelectItem value="Hatha">Hatha</SelectItem>
                    <SelectItem value="Yin">Yin</SelectItem>
                    <SelectItem value="Power">Power</SelectItem>
                    <SelectItem value="Restorative">Restorative</SelectItem>
                    <SelectItem value="Prenatal">Prenatal</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={durationFilter} onValueChange={setDurationFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any Duration</SelectItem>
                    <SelectItem value="short">20-30 min</SelectItem>
                    <SelectItem value="medium">45-60 min</SelectItem>
                    <SelectItem value="long">75-90 min</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={modalityFilter} onValueChange={setModalityFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Modality" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Modalities</SelectItem>
                    <SelectItem value="Online">Online</SelectItem>
                    <SelectItem value="In-Studio">In-Studio</SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  variant="outline"
                  onClick={() => {
                    setLevelFilter("all");
                    setStyleFilter("all");
                    setDurationFilter("all");
                    setModalityFilter("all");
                    setSearchQuery("");
                  }}
                >
                  Clear All
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredClasses.length}</span> classes
          </p>
        </div>

        {/* Class Grid */}
        {filteredClasses.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground text-lg mb-4">
              No classes match those filters.
            </p>
            <p className="text-sm text-muted-foreground">
              Try Beginner or change the time.
            </p>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClasses.map((classItem, idx) => (
              <Card key={idx} className="overflow-hidden hover:shadow-lg transition-all group">
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-cormorant font-semibold text-xl group-hover:text-primary transition-colors">
                        {classItem.title}
                      </h3>
                      <Button size="icon" variant="ghost" className="shrink-0">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">{classItem.level}</Badge>
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {classItem.duration}
                      </Badge>
                      {classItem.modality === "Online" ? (
                        <Badge variant="default" className="flex items-center gap-1">
                          <Video className="w-3 h-3" />
                          Online
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          In-Studio
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground">with</span>
                    <span className="font-medium">{classItem.teacher}</span>
                    <div className="flex items-center gap-1 ml-auto">
                      <Star className="w-3 h-3 fill-primary text-primary" />
                      <span className="font-medium">{classItem.rating}</span>
                    </div>
                  </div>

                  {classItem.focus && (
                    <p className="text-sm text-muted-foreground">
                      Focus: {classItem.focus}
                    </p>
                  )}

                  <div className="space-y-2 pt-2 border-t">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium text-foreground">{classItem.nextSlot}</span>
                      <span className="text-muted-foreground">
                        Seats: <span className="font-medium text-foreground">{classItem.seats}</span>
                      </span>
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="text-lg font-semibold">{classItem.price}</div>
                        <div className="text-xs text-muted-foreground">{classItem.planInfo}</div>
                      </div>
                      <Button asChild>
                        <Link to={`/class/${idx + 1}`}>Book Now</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const allClasses = [
  {
    title: "Morning Vinyasa Flow",
    level: "Beginner",
    duration: "45 min",
    durationCategory: "medium",
    style: "Vinyasa",
    modality: "Online",
    teacher: "Anya Patel",
    rating: "4.9",
    focus: "Energy & Flexibility",
    nextSlot: "Today 7:00 AM",
    seats: "6 left",
    price: "$9",
    planInfo: "Included in Unlimited"
  },
  {
    title: "Gentle Hatha Basics",
    level: "Beginner",
    duration: "60 min",
    durationCategory: "medium",
    style: "Hatha",
    modality: "In-Studio",
    teacher: "Liam Chen",
    rating: "4.8",
    focus: "Stress Relief & Calm",
    nextSlot: "Today 9:30 AM",
    seats: "4 left",
    price: "$15",
    planInfo: "Included in Hybrid"
  },
  {
    title: "Yin for Deep Stretch",
    level: "Beginner",
    duration: "75 min",
    durationCategory: "long",
    style: "Yin",
    modality: "Online",
    teacher: "Sofia Martinez",
    rating: "4.9",
    focus: "Deep Stretch & Release",
    nextSlot: "Today 6:30 PM",
    seats: "10 left",
    price: "$9",
    planInfo: "Included in Unlimited"
  },
  {
    title: "Power Yoga Express",
    level: "Intermediate",
    duration: "30 min",
    durationCategory: "short",
    style: "Power",
    modality: "Online",
    teacher: "Maya Rodriguez",
    rating: "4.9",
    focus: "Strength & Core",
    nextSlot: "Today 12:00 PM",
    seats: "8 left",
    price: "$9",
    planInfo: "Included in Unlimited"
  },
  {
    title: "Prenatal Calm Flow",
    level: "Beginner",
    duration: "45 min",
    durationCategory: "medium",
    style: "Prenatal",
    modality: "In-Studio",
    teacher: "Emma Thompson",
    rating: "5.0",
    focus: "Prenatal Care & Comfort",
    nextSlot: "Tomorrow 10:00 AM",
    seats: "3 left",
    price: "$15",
    planInfo: "Included in Hybrid"
  },
  {
    title: "Restorative for Sleep",
    level: "Beginner",
    duration: "60 min",
    durationCategory: "medium",
    style: "Restorative",
    modality: "Online",
    teacher: "Raj Kumar",
    rating: "4.8",
    focus: "Sleep & Relaxation",
    nextSlot: "Today 8:00 PM",
    seats: "12 left",
    price: "$9",
    planInfo: "Included in Unlimited"
  },
  {
    title: "Mobility & Core",
    level: "Intermediate",
    duration: "45 min",
    durationCategory: "medium",
    style: "Power",
    modality: "In-Studio",
    teacher: "Alex Kim",
    rating: "4.9",
    focus: "Back Care & Core Strength",
    nextSlot: "Tomorrow 7:00 AM",
    seats: "5 left",
    price: "$15",
    planInfo: "Included in Hybrid"
  },
  {
    title: "Advanced Vinyasa",
    level: "Advanced",
    duration: "90 min",
    durationCategory: "long",
    style: "Vinyasa",
    modality: "In-Studio",
    teacher: "Anya Patel",
    rating: "4.9",
    focus: "Advanced Practice & Flow",
    nextSlot: "Sat 9:00 AM",
    seats: "4 left",
    price: "$15",
    planInfo: "Included in Hybrid"
  }
];

export default YogaClasses;
