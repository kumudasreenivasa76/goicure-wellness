import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  MapPin, 
  Star, 
  Calendar,
  Users,
  ArrowRight,
  Grid3X3,
  List
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { useWishlist } from '@/hooks/useWishlist';

const Favorites = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const { wishlist, removeFromWishlist } = useWishlist();

  const favoriteRetreats = wishlist.map((item, index) => ({
    id: parseInt(item.id) || index,
    name: item.name,
    location: item.location,
    price: item.price,
    rating: item.rating || 4.8,
    reviews: 127,
    image: item.image,
    duration: item.duration || "7 days",
    maxGuests: 20,
    category: "Wellness",
    savedDate: new Date().toISOString().split('T')[0]
  }));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-goicure-blue-dark mb-2">My Favorite Retreats</h1>
            <p className="text-muted-foreground">Retreats you've saved for later</p>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {favoriteRetreats.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
              <p className="text-muted-foreground mb-6">
                Start exploring retreats and save your favorites to see them here
              </p>
              <Button onClick={() => navigate('/search')}>
                <ArrowRight className="w-4 h-4 mr-2" />
                Explore Retreats
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {favoriteRetreats.map((retreat) => (
              <Card key={retreat.id} className="group hover:shadow-lg transition-all duration-300 cursor-pointer" onClick={() => navigate(`/retreat/${retreat.id}`)}>
                <div className="relative">
                  <img 
                    src={retreat.image} 
                    alt={retreat.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-2 right-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromWishlist(retreat.id.toString());
                    }}
                  >
                    <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                  </Button>
                  
                </div>
                
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <Badge variant="secondary" className="text-xs">
                      {retreat.category}
                    </Badge>
                    
                    <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-goicure-blue transition-colors">
                      {retreat.name}
                    </h3>
                    
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3 mr-1" />
                      {retreat.location}
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {retreat.duration}
                      </div>
                      <div className="flex items-center">
                        <Users className="w-3 h-3 mr-1" />
                        Up to {retreat.maxGuests} guests
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="font-medium">{retreat.rating}</span>
                        <span className="text-sm text-muted-foreground ml-1">
                          ({retreat.reviews} reviews)
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t">
                      <div>
                        <span className="text-xl font-bold text-goicure-blue">
                          ${retreat.price}
                        </span>
                        <span className="text-sm text-muted-foreground ml-1">
                          / person
                        </span>
                      </div>
                      
                      <Button size="sm" variant="outline">
                        View Details
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                    
                    <div className="text-xs text-muted-foreground pt-2 border-t">
                      Saved on {new Date(retreat.savedDate).toLocaleDateString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
};

export default Favorites;