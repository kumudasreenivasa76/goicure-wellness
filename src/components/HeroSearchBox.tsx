import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { MapPin, Search, Sparkles, ChevronRight, Calendar } from 'lucide-react';
import { DateRangePicker } from '@/components/DateRangePicker';
import { wellnessCategories } from '@/data/categories';
import { locations } from '@/data/locations';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface HeroSearchBoxProps {
  onSearch?: () => void;
  className?: string;
}

// Popular destinations for badge display
const popularDestinations = [
  'Bali', 'Ireland', 'India', 'United States', 'Italy', 'Florida', 'Thailand', 'Greece', 'Spain', 'Costa Rica', 'Canada', 'Mexico', 'Portugal',
  'Morocco', 'Sri Lanka', 'Vietnam', 'Hawaii', 'Ontario', 'California', 'New York', 'Indonesia', 'England', 'Japan', 'London', 'Australia',
  'Switzerland', 'France', 'Goa', 'Chiang Mai', 'British Columbia', 'Nepal', 'Dubai', 'Philippines', 'Kerala', 'South Africa', 'Turkey', 'North Carolina',
  'Malaysia', 'Oregon', 'Pennsylvania', 'New Jersey', 'Virginia', 'Texas', 'Alberta', 'Michigan', 'Maryland', 'Ohio', 'Colorado', 'Scotland', 'Washington'
];

const popularTrainingLocations = [
  'Rishikesh', 'Bali', 'Goa', 'Costa Rica', 'Thailand', 'Mexico', 'Portugal', 'Spain', 'Greece', 'Hawaii',
  'California', 'Florida', 'Morocco', 'Peru', 'Nepal', 'Sri Lanka', 'Indonesia', 'Italy', 'France', 'Australia'
];

export const HeroSearchBox = ({ onSearch, className }: HeroSearchBoxProps) => {
  const navigate = useNavigate();
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [checkInDate, setCheckInDate] = useState<Date>();
  const [checkOutDate, setCheckOutDate] = useState<Date>();
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [selectedMainCategory, setSelectedMainCategory] = useState<string | null>(wellnessCategories[0]?.id || null);
  const [categorySearchQuery, setCategorySearchQuery] = useState('');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(locations[0]?.id || null);
  const [locationSearchQuery, setLocationSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('retreats');

  const handleSearch = () => {
    if (onSearch) {
      onSearch();
    } else {
      navigate('/search');
    }
  };

  const handleLocationSelect = (location: string) => {
    setSelectedLocation(location);
    setShowCategoryModal(false);
    navigate(`/search?location=${encodeURIComponent(location)}`);
  };

  return (
    <>
      <div className={cn("max-w-5xl mx-auto", className)}>
        <Card className="bg-white backdrop-blur-sm shadow-2xl rounded-3xl border-0">
          <CardContent className="p-2">
            <div className="flex flex-col md:flex-row items-center divide-y md:divide-y-0 md:divide-x divide-border/10">
              {/* Location */}
              <button 
                onClick={() => setShowLocationModal(true)}
                className="flex-1 w-full p-5 md:p-6 hover:bg-gray-50/50 transition-colors text-left rounded-l-3xl"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <label className="block text-xs font-medium text-muted-foreground mb-1">Where</label>
                    <div className="text-sm font-normal text-gray-700">
                      {selectedLocation === 'all' ? 'Where are you going?' : selectedLocation}
                    </div>
                  </div>
                </div>
              </button>

              {/* Category - Opens Modal */}
              <button 
                onClick={() => setShowCategoryModal(true)}
                className="flex-1 w-full p-5 md:p-6 hover:bg-primary/5 transition-colors text-left border-2 border-primary/20 -m-[1px]"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-primary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <label className="block text-xs font-medium text-muted-foreground mb-1">What</label>
                    <div className="text-sm font-normal text-gray-700">
                      {selectedCategory === 'all' ? 'What are you seeking?' : selectedCategory}
                    </div>
                  </div>
                </div>
              </button>

              {/* Date Range Picker */}
              <DateRangePicker
                checkIn={checkInDate}
                checkOut={checkOutDate}
                onChange={({ checkIn, checkOut }) => {
                  setCheckInDate(checkIn);
                  setCheckOutDate(checkOut);
                }}
                minNights={1}
                className="flex-[2]"
              />

              {/* Search Button */}
              <div className="p-3 md:p-4">
                <Button 
                  onClick={handleSearch}
                  size="lg"
                  className="w-full md:w-16 md:h-16 rounded-full bg-[#00A8E8] hover:bg-[#0096D1] shadow-lg transition-all hover:scale-105"
                >
                  <Search className="h-6 w-6 text-white" />
                  <span className="md:hidden ml-2">Search</span>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Modal with Tabs */}
      <Dialog open={showCategoryModal} onOpenChange={setShowCategoryModal}>
        <DialogContent className="max-w-5xl max-h-[80vh] p-0 gap-0 bg-white border-0 shadow-2xl rounded-2xl overflow-hidden">
          <div className="p-6 pb-8">
            {/* Tabs Header */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="w-full justify-start bg-transparent border-b border-gray-200 rounded-none h-auto p-0 mb-6">
                <TabsTrigger 
                  value="retreats" 
                  className="px-6 py-3 text-sm font-medium text-gray-500 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                >
                  Popular Retreats
                </TabsTrigger>
                <TabsTrigger 
                  value="trainings" 
                  className="px-6 py-3 text-sm font-medium text-gray-500 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                >
                  Popular Trainings
                </TabsTrigger>
                <TabsTrigger 
                  value="more" 
                  className="px-6 py-3 text-sm font-medium text-gray-500 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none ml-auto"
                >
                  More Retreats & Trainings
                </TabsTrigger>
              </TabsList>

              {/* Popular Retreats Tab */}
              <TabsContent value="retreats" className="mt-0">
                <ScrollArea className="h-[400px]">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-base font-semibold text-gray-800 mb-4">Yoga Retreats</h3>
                      <div className="flex flex-wrap gap-2">
                        {popularDestinations.map((destination) => (
                          <button
                            key={destination}
                            onClick={() => handleLocationSelect(destination)}
                            className="px-4 py-2 text-sm text-gray-600 bg-gray-50 hover:bg-primary/10 hover:text-primary border border-gray-200 rounded-full transition-colors"
                          >
                            {destination}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </TabsContent>

              {/* Popular Trainings Tab */}
              <TabsContent value="trainings" className="mt-0">
                <ScrollArea className="h-[400px]">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-base font-semibold text-gray-800 mb-4">Teacher Training Destinations</h3>
                      <div className="flex flex-wrap gap-2">
                        {popularTrainingLocations.map((destination) => (
                          <button
                            key={destination}
                            onClick={() => handleLocationSelect(destination)}
                            className="px-4 py-2 text-sm text-gray-600 bg-gray-50 hover:bg-primary/10 hover:text-primary border border-gray-200 rounded-full transition-colors"
                          >
                            {destination}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </TabsContent>

              {/* More Retreats & Trainings Tab */}
              <TabsContent value="more" className="mt-0">
                <ScrollArea className="h-[400px]">
                  <div className="flex gap-8">
                    {/* Main Categories - Left Side */}
                    <div className="w-64 flex-shrink-0 border-r border-gray-100 pr-4">
                      <div className="space-y-1">
                        {wellnessCategories.map((category) => (
                          <button
                            key={category.id}
                            onClick={() => setSelectedMainCategory(category.id)}
                            className={cn(
                              "w-full flex items-center justify-between p-3 rounded-lg text-left transition-all",
                              selectedMainCategory === category.id
                                ? "bg-primary text-primary-foreground font-medium"
                                : "hover:bg-gray-50 text-gray-700"
                            )}
                          >
                            <span className="text-sm">{category.name}</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Subcategories - Right Side */}
                    <div className="flex-1">
                      {selectedMainCategory && (
                        <div className="flex flex-wrap gap-2">
                          {wellnessCategories
                            .find((cat) => cat.id === selectedMainCategory)
                            ?.subcategories.map((sub) => (
                              <button
                                key={sub.id}
                                onClick={() => {
                                  setSelectedCategory(sub.name);
                                  setShowCategoryModal(false);
                                  navigate(`/search?category=${encodeURIComponent(sub.name)}`);
                                }}
                                className="px-4 py-2 text-sm text-gray-600 bg-gray-50 hover:bg-primary/10 hover:text-primary border border-gray-200 rounded-full transition-colors"
                              >
                                {sub.name}
                              </button>
                            ))}
                        </div>
                      )}
                    </div>
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </div>
        </DialogContent>
      </Dialog>

      {/* Location Modal */}
      <Dialog open={showLocationModal} onOpenChange={setShowLocationModal}>
        <DialogContent className="max-w-5xl max-h-[80vh] p-0 gap-0 bg-white border-0 shadow-2xl rounded-2xl overflow-hidden">
          <div className="p-6 pb-8">
            {/* Search Input */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search destinations..."
                  value={locationSearchQuery}
                  onChange={(e) => setLocationSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-5 text-base border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 bg-gray-50"
                />
              </div>
            </div>

            {/* Popular Destinations */}
            <div className="mb-6">
              <h3 className="text-base font-semibold text-gray-800 mb-4">Popular Destinations</h3>
              <div className="flex flex-wrap gap-2">
                {popularDestinations.slice(0, 20).map((destination) => (
                  <button
                    key={destination}
                    onClick={() => {
                      setSelectedLocation(destination);
                      setShowLocationModal(false);
                    }}
                    className="px-4 py-2 text-sm text-gray-600 bg-gray-50 hover:bg-primary/10 hover:text-primary border border-gray-200 rounded-full transition-colors"
                  >
                    {destination}
                  </button>
                ))}
              </div>
            </div>

            {/* Browse by Country */}
            <div className="border-t border-gray-100 pt-6">
              <h3 className="text-base font-semibold text-gray-800 mb-4">Browse by Country</h3>
              <ScrollArea className="h-[250px]">
                <div className="flex gap-8">
                  {/* Countries - Left Side */}
                  <div className="w-64 flex-shrink-0 border-r border-gray-100 pr-4">
                    <div className="space-y-1">
                      {locations.map((country) => (
                        <button
                          key={country.id}
                          onClick={() => setSelectedCountry(country.id)}
                          className={cn(
                            "w-full flex items-center justify-between p-3 rounded-lg text-left transition-all",
                            selectedCountry === country.id
                              ? "bg-primary text-primary-foreground font-medium"
                              : "hover:bg-gray-50 text-gray-700"
                          )}
                        >
                          <span className="text-sm">{country.name}</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cities - Right Side */}
                  <div className="flex-1">
                    {selectedCountry && (
                      <div className="flex flex-wrap gap-2">
                        {locations
                          .find((country) => country.id === selectedCountry)
                          ?.cities.map((city) => (
                            <button
                              key={city.id}
                              onClick={() => {
                                setSelectedLocation(city.name);
                                setShowLocationModal(false);
                              }}
                              className="px-4 py-2 text-sm text-gray-600 bg-gray-50 hover:bg-primary/10 hover:text-primary border border-gray-200 rounded-full transition-colors"
                            >
                              {city.name}
                            </button>
                          ))}
                      </div>
                    )}
                  </div>
                </div>
              </ScrollArea>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
