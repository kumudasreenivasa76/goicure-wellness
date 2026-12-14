import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, X, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Retreat {
  id: string | number;
  name: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  coordinates: [number, number];
}

interface MapViewProps {
  retreats: Retreat[];
  onRetreatClick: (id: string | number) => void;
  selectedRetreatId?: string | number;
}

const MapView = ({ retreats, onRetreatClick, selectedRetreatId }: MapViewProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<mapboxgl.Marker[]>([]);
  const [selectedRetreat, setSelectedRetreat] = useState<Retreat | null>(null);
  const [mapboxToken, setMapboxToken] = useState<string>(() => {
    return localStorage.getItem('mapbox_token') || '';
  });
  const [tokenInput, setTokenInput] = useState('');
  const [showTokenInput, setShowTokenInput] = useState(!mapboxToken);

  const handleSaveToken = () => {
    if (tokenInput.trim()) {
      localStorage.setItem('mapbox_token', tokenInput.trim());
      setMapboxToken(tokenInput.trim());
      setShowTokenInput(false);
      window.location.reload(); // Reload to initialize map with new token
    }
  };

  useEffect(() => {
    if (!mapContainer.current || !mapboxToken) return;

    try {
      // Initialize map
      mapboxgl.accessToken = mapboxToken;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [20, 20],
      zoom: 1.5,
      projection: 'mercator',
    });

    // Add navigation controls
    map.current.addControl(
      new mapboxgl.NavigationControl({
        visualizePitch: false,
      }),
      'top-right'
    );

      // Cleanup
      return () => {
        markers.current.forEach(marker => marker.remove());
        map.current?.remove();
      };
    } catch (error) {
      console.error('Error initializing map:', error);
      setShowTokenInput(true);
    }
  }, [mapboxToken]);

  useEffect(() => {
    if (!map.current) return;

    // Remove old markers
    markers.current.forEach(marker => marker.remove());
    markers.current = [];

    // Add markers for each retreat
    retreats.forEach((retreat) => {
      const el = document.createElement('div');
      el.className = 'marker';
      el.style.width = '40px';
      el.style.height = '40px';
      el.style.cursor = 'pointer';
      el.innerHTML = `
        <div class="relative">
          <div class="absolute -inset-1 bg-primary/30 rounded-full blur-md"></div>
          <div class="relative w-10 h-10 rounded-full bg-primary border-4 border-white shadow-lg flex items-center justify-center text-white font-bold text-sm hover:scale-110 transition-transform ${
            selectedRetreatId === retreat.id ? 'ring-4 ring-accent scale-125' : ''
          }">
            $${Math.round(retreat.price / 100)}
          </div>
        </div>
      `;

      const marker = new mapboxgl.Marker(el)
        .setLngLat(retreat.coordinates)
        .addTo(map.current!);

      el.addEventListener('click', () => {
        setSelectedRetreat(retreat);
        onRetreatClick(retreat.id);
      });

      markers.current.push(marker);
    });

    // Fit bounds to show all markers if there are any
    if (retreats.length > 0) {
      const bounds = new mapboxgl.LngLatBounds();
      retreats.forEach(retreat => bounds.extend(retreat.coordinates));
      map.current.fitBounds(bounds, {
        padding: { top: 100, bottom: 100, left: 100, right: 100 },
        maxZoom: 10,
        duration: 1000
      });
    }
  }, [retreats, selectedRetreatId, onRetreatClick]);

  return (
    <div className="relative w-full h-full bg-muted/20">
      {!mapboxToken || showTokenInput ? (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <Card className="max-w-md w-full p-8 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Mapbox Token Required</h3>
            <p className="text-muted-foreground mb-6">
              To display the interactive map, please enter your Mapbox public token. 
              Get yours at{' '}
              <a 
                href="https://mapbox.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                mapbox.com
              </a>
            </p>
            <div className="space-y-3">
              <Input
                type="text"
                placeholder="Enter your Mapbox token..."
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                className="w-full"
              />
              <Button 
                onClick={handleSaveToken}
                className="w-full"
                disabled={!tokenInput.trim()}
              >
                Save Token
              </Button>
            </div>
            {mapboxToken && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowTokenInput(false)}
                className="mt-4"
              >
                Cancel
              </Button>
            )}
          </Card>
        </div>
      ) : (
        <>
          <div ref={mapContainer} className="absolute inset-0 rounded-lg" />
          
          {/* Token Settings Button */}
          <Button
            onClick={() => setShowTokenInput(true)}
            variant="secondary"
            size="sm"
            className="absolute top-4 left-4 z-10 shadow-lg"
          >
            <MapPin className="w-4 h-4 mr-2" />
            Token Settings
          </Button>
        </>
      )}
      
      {/* Selected Retreat Popup */}
      {selectedRetreat && (
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-80 z-10">
          <Card className="glass-card shadow-xl border-2 border-white overflow-hidden">
            <Button
              onClick={() => setSelectedRetreat(null)}
              className="absolute top-2 right-2 z-10 bg-white/90 hover:bg-white text-foreground rounded-full w-8 h-8 p-0"
              size="sm"
            >
              <X className="w-4 h-4" />
            </Button>
            
            <div 
              className="cursor-pointer"
              onClick={() => onRetreatClick(selectedRetreat.id)}
            >
              <div className="relative h-40 overflow-hidden">
                <img 
                  src={selectedRetreat.image} 
                  alt={selectedRetreat.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                <div className="absolute bottom-2 left-2 flex items-center space-x-1 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-full">
                  <Star className="w-3 h-3 text-yellow-500 fill-current" />
                  <span className="text-xs font-semibold">{selectedRetreat.rating}</span>
                  <span className="text-xs text-muted-foreground">({selectedRetreat.reviews})</span>
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2 line-clamp-2 hover:text-primary transition-colors">
                  {selectedRetreat.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {selectedRetreat.location}
                </p>
                <div className="flex items-center justify-between">
                  <div className="bg-primary text-white text-sm px-3 py-1 rounded-full font-semibold">
                    ${selectedRetreat.price}
                  </div>
                  <Button variant="wellness" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default MapView;
