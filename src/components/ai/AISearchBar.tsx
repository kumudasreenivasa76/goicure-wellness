import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Sparkles, Loader2, MapPin, Calendar, DollarSign, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

const SUPABASE_URL = "https://zrgpjylzfqipfsgqczaz.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpyZ3BqeWx6ZnFpcGZzZ3FjemF6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgzMDAxNDAsImV4cCI6MjA3Mzg3NjE0MH0.Agc4bUU4Bh1NZVila3HHICHLBsgCwQMUA5MZERaAEAo";

interface ParsedFilters {
  categories?: string[];
  locations?: string[];
  priceRange?: { min?: number; max?: number };
  duration?: { min?: number; max?: number };
  keywords?: string[];
}

interface AISearchBarProps {
  onSearch?: (filters: ParsedFilters) => void;
  placeholder?: string;
  className?: string;
}

const exampleQueries = [
  "Yoga retreat in Bali under $2000",
  "Weekend meditation near mountains",
  "Detox program for stress relief",
  "Luxury wellness for couples",
];

export const AISearchBar = ({ onSearch, placeholder, className }: AISearchBarProps) => {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [parsedFilters, setParsedFilters] = useState<ParsedFilters | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = async () => {
    if (!query.trim()) return;

    setIsSearching(true);
    setShowSuggestions(false);

    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/ai-natural-search`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ query: query.trim() }),
      });

      if (!response.ok) {
        if (response.status === 429) {
          toast.error("Too many searches. Please wait a moment.");
          return;
        }
        throw new Error("Search failed");
      }

      const data = await response.json();
      const filters = data.filters as ParsedFilters;
      setParsedFilters(filters);

      if (onSearch) {
        onSearch(filters);
      } else {
        // Navigate to search page with parsed filters
        const params = new URLSearchParams();
        if (filters.categories?.length) params.set("category", filters.categories[0]);
        if (filters.locations?.length) params.set("location", filters.locations[0]);
        if (filters.priceRange?.max) params.set("maxPrice", filters.priceRange.max.toString());
        if (filters.duration?.min) params.set("minDuration", filters.duration.min.toString());
        if (filters.keywords?.length) params.set("q", filters.keywords.join(" "));
        
        navigate(`/search?${params.toString()}`);
      }
    } catch (error) {
      console.error("AI search error:", error);
      toast.error("Search couldn't process your request. Try again.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleExampleClick = (example: string) => {
    setQuery(example);
    setShowSuggestions(false);
    setTimeout(() => handleSearch(), 100);
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
        </div>
        <Input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          onFocus={() => setShowSuggestions(true)}
          placeholder={placeholder || "Try: 'Yoga retreat in Bali under $2000 for stress relief'"}
          className="pl-12 pr-24 h-14 text-base rounded-full border-2 border-primary/20 focus:border-primary shadow-lg"
          disabled={isSearching}
        />
        <Button
          onClick={handleSearch}
          disabled={isSearching || !query.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full h-10 px-6"
        >
          {isSearching ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <Search className="h-4 w-4 mr-2" />
              Search
            </>
          )}
        </Button>
      </div>

      {/* AI Suggestions Dropdown */}
      <AnimatePresence>
        {showSuggestions && !isSearching && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <Card className="absolute top-full mt-2 w-full p-4 shadow-xl z-50 border-primary/20">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">AI-Powered Search</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                Describe what you're looking for in natural language. Our AI will understand your needs.
              </p>
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Try these:</p>
                <div className="flex flex-wrap gap-2">
                  {exampleQueries.map((example, i) => (
                    <button
                      key={i}
                      onClick={() => handleExampleClick(example)}
                      className="text-xs bg-primary/10 hover:bg-primary/20 text-primary px-3 py-1.5 rounded-full transition-colors"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Parsed Filters Display */}
      <AnimatePresence>
        {parsedFilters && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 flex flex-wrap gap-2"
          >
            <span className="text-xs text-muted-foreground">AI understood:</span>
            {parsedFilters.categories?.map((cat) => (
              <Badge key={cat} variant="secondary" className="gap-1">
                <Sparkles className="h-3 w-3" />
                {cat}
              </Badge>
            ))}
            {parsedFilters.locations?.map((loc) => (
              <Badge key={loc} variant="outline" className="gap-1">
                <MapPin className="h-3 w-3" />
                {loc}
              </Badge>
            ))}
            {parsedFilters.priceRange?.max && (
              <Badge variant="outline" className="gap-1">
                <DollarSign className="h-3 w-3" />
                Under ${parsedFilters.priceRange.max}
              </Badge>
            )}
            {parsedFilters.duration?.min && (
              <Badge variant="outline" className="gap-1">
                <Calendar className="h-3 w-3" />
                {parsedFilters.duration.min}+ days
              </Badge>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setParsedFilters(null)}
              className="h-6 px-2"
            >
              <X className="h-3 w-3" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AISearchBar;
