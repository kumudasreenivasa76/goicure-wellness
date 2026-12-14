import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { wellnessCategories } from '@/data/categories';
import { Search, ChevronRight, ArrowRight, MapPin, Leaf, Heart } from 'lucide-react';
import { useCategoryCounts } from '@/hooks/useSearchRetreats';
import { motion, AnimatePresence } from 'framer-motion';
import heroImage from '@/assets/hero-homepage-wellness.jpg';

const Categories = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const { data: categoryCounts, isLoading: isLoadingCounts } = useCategoryCounts();

  const filteredCategories = searchQuery
    ? wellnessCategories.filter(cat =>
        cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cat.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cat.subcategories.some(sub =>
          sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          sub.keywords.some(kw => kw.toLowerCase().includes(searchQuery.toLowerCase()))
        )
      )
    : wellnessCategories;

  const getCategoryCount = (categoryId: string) => {
    if (!categoryCounts) return 0;
    const categoryMapping: Record<string, string[]> = {
      'yoga-mindfulness': ['yoga', 'meditation', 'mindfulness'],
      'meditation-breathwork': ['meditation', 'breathwork'],
      'detox-cleanse': ['detox', 'cleanse'],
      'ayurveda-holistic': ['ayurveda', 'holistic'],
      'luxury-spa': ['luxury', 'spa'],
      'womens-empowerment': ['womens-health', 'women'],
      'couples-retreats': ['couples'],
      'mental-emotional': ['mental-health', 'emotional'],
      'spiritual-energy': ['spiritual', 'energy'],
      'nature-adventure': ['nature', 'adventure'],
      'corporate-leadership': ['corporate', 'leadership'],
      'fitness-movement': ['fitness', 'pilates'],
      'medical-longevity': ['medical', 'longevity'],
      'family-retreats': ['family'],
      'digital-nomad': ['digital-nomad', 'remote'],
      'creative-arts': ['creative', 'arts'],
      'senior-wellness': ['senior'],
      'addiction-recovery': ['addiction', 'recovery'],
    };
    
    const mappedCategories = categoryMapping[categoryId] || [categoryId];
    let count = 0;
    mappedCategories.forEach(cat => {
      count += categoryCounts[cat] || 0;
    });
    return count;
  };

  // Unique wellness colors for each category
  const categoryColors: Record<string, { bg: string; text: string; icon: string; border: string }> = {
    'yoga-mindfulness': { bg: 'bg-violet-50', text: 'text-violet-600', icon: 'bg-violet-100', border: 'border-violet-200' },
    'meditation-breathwork': { bg: 'bg-cyan-50', text: 'text-cyan-600', icon: 'bg-cyan-100', border: 'border-cyan-200' },
    'detox-cleanse': { bg: 'bg-emerald-50', text: 'text-emerald-600', icon: 'bg-emerald-100', border: 'border-emerald-200' },
    'ayurveda-holistic': { bg: 'bg-amber-50', text: 'text-amber-600', icon: 'bg-amber-100', border: 'border-amber-200' },
    'luxury-spa': { bg: 'bg-rose-50', text: 'text-rose-600', icon: 'bg-rose-100', border: 'border-rose-200' },
    'womens-empowerment': { bg: 'bg-pink-50', text: 'text-pink-600', icon: 'bg-pink-100', border: 'border-pink-200' },
    'couples-retreats': { bg: 'bg-red-50', text: 'text-red-500', icon: 'bg-red-100', border: 'border-red-200' },
    'mental-emotional': { bg: 'bg-sky-50', text: 'text-sky-600', icon: 'bg-sky-100', border: 'border-sky-200' },
    'spiritual-energy': { bg: 'bg-purple-50', text: 'text-purple-600', icon: 'bg-purple-100', border: 'border-purple-200' },
    'nature-adventure': { bg: 'bg-green-50', text: 'text-green-600', icon: 'bg-green-100', border: 'border-green-200' },
    'corporate-leadership': { bg: 'bg-slate-50', text: 'text-slate-600', icon: 'bg-slate-100', border: 'border-slate-200' },
    'fitness-movement': { bg: 'bg-orange-50', text: 'text-orange-600', icon: 'bg-orange-100', border: 'border-orange-200' },
    'medical-longevity': { bg: 'bg-teal-50', text: 'text-teal-600', icon: 'bg-teal-100', border: 'border-teal-200' },
    'family-retreats': { bg: 'bg-yellow-50', text: 'text-yellow-600', icon: 'bg-yellow-100', border: 'border-yellow-200' },
    'digital-nomad': { bg: 'bg-indigo-50', text: 'text-indigo-600', icon: 'bg-indigo-100', border: 'border-indigo-200' },
    'creative-arts': { bg: 'bg-fuchsia-50', text: 'text-fuchsia-600', icon: 'bg-fuchsia-100', border: 'border-fuchsia-200' },
    'senior-wellness': { bg: 'bg-lime-50', text: 'text-lime-600', icon: 'bg-lime-100', border: 'border-lime-200' },
    'addiction-recovery': { bg: 'bg-emerald-50', text: 'text-emerald-600', icon: 'bg-emerald-100', border: 'border-emerald-200' },
  };

  const getCategoryColor = (categoryId: string) => {
    return categoryColors[categoryId] || { bg: 'bg-primary/5', text: 'text-primary', icon: 'bg-primary/10', border: 'border-primary/20' };
  };

  const handleCategoryClick = (categoryPath: string) => {
    navigate(categoryPath);
  };

  const handleSubcategoryClick = (categoryId: string, subcategoryId: string) => {
    navigate(`/search?category=${categoryId}&subcategory=${subcategoryId}`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 120,
        damping: 20
      }
    }
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <Header />

      {/* Hero Section with Background Image */}
      <section className="relative min-h-[70vh] flex items-center justify-center">
        {/* Background Image - No Blur */}
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Wellness Categories" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Content - Centered */}
        <div className="container mx-auto px-6 relative z-10 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-sm font-medium text-white/80 uppercase tracking-widest mb-4">Wellness Directory</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-outfit font-medium text-white mb-5 leading-tight">
                Explore Wellness Categories
              </h1>
              <p className="text-lg text-white/90 mb-8 leading-relaxed">
                Discover curated experiences designed to nurture your mind, body, and spirit
              </p>

              {/* Search Bar */}
              <div className="max-w-md mx-auto mb-10">
                <div className="relative flex items-center bg-white rounded-full shadow-lg overflow-hidden">
                  <Search className="ml-4 text-stone-400 h-5 w-5" />
                  <Input
                    placeholder="Search yoga, meditation, detox, spa..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="border-0 bg-transparent h-12 text-sm focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-stone-400"
                  />
                  <AnimatePresence>
                    {searchQuery && (
                      <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={() => setSearchQuery('')}
                        className="mr-3 px-3 py-1.5 text-xs rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 transition-colors"
                      >
                        Clear
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap justify-center gap-8">
                {[
                  { icon: Leaf, label: 'Categories', value: '18+' },
                  { icon: Heart, label: 'Programs', value: '100+' },
                  { icon: MapPin, label: 'Destinations', value: '50+' },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center gap-2">
                    <stat.icon className="w-4 h-4 text-white/70" />
                    <span className="text-lg font-semibold text-white">{stat.value}</span>
                    <span className="text-sm text-white/80">{stat.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 md:py-20 px-6 bg-stone-50 border-t border-stone-200">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">Browse</p>
            <h2 className="text-2xl md:text-3xl font-outfit font-medium text-stone-900 mb-4">
              Browse by Category
            </h2>
            <p className="text-stone-600 leading-relaxed max-w-lg mx-auto">
              Find the perfect retreat that aligns with your wellness goals
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredCategories.map((category) => {
              const Icon = category.icon;
              const isHovered = hoveredCategory === category.id;
              const isSelected = selectedCategory === category.id;
              const colors = getCategoryColor(category.id);

              return (
                <motion.div
                  key={category.id}
                  variants={itemVariants}
                  onHoverStart={() => setHoveredCategory(category.id)}
                  onHoverEnd={() => setHoveredCategory(null)}
                  className="group"
                >
                  <Card
                    className={`relative overflow-hidden cursor-pointer border transition-all duration-300 h-full rounded-2xl ${colors.border} ${colors.bg} ${
                      isHovered ? 'shadow-lg scale-[1.02]' : 'shadow-sm hover:shadow-md'
                    }`}
                  >
                    <CardContent className="p-5">
                      {/* Header */}
                      <div
                        onClick={() => handleCategoryClick(category.path)}
                        className="mb-4"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          {/* Colorful icon */}
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors.icon} shadow-sm`}>
                            <Icon className={`w-5 h-5 ${colors.text}`} />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h3 className={`text-sm font-outfit font-semibold ${colors.text}`}>
                              {category.name}
                            </h3>
                            <span className="text-xs text-stone-500">
                              {isLoadingCounts ? '...' : `${getCategoryCount(category.id) || category.subcategories.length} programs`}
                            </span>
                          </div>
                          
                          <ChevronRight className={`w-4 h-4 transition-all duration-300 ${colors.text} ${
                            isHovered ? 'translate-x-0.5' : 'opacity-60'
                          }`} />
                        </div>

                        <p className="text-sm text-stone-600 line-clamp-2 leading-relaxed">
                          {category.description}
                        </p>
                      </div>

                      {/* Subcategories */}
                      <div className="border-t border-stone-100 pt-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-stone-500">
                            Popular
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCategory(selectedCategory === category.id ? null : category.id);
                            }}
                            className="text-xs text-stone-500 hover:text-stone-700 transition-colors"
                          >
                            {isSelected ? 'Less' : 'All'}
                          </button>
                        </div>

                        <AnimatePresence mode="wait">
                          <motion.div
                            key={isSelected ? 'expanded' : 'collapsed'}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-0.5"
                          >
                            {(isSelected ? category.subcategories : category.subcategories.slice(0, 3)).map((sub) => (
                              <button
                                key={sub.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSubcategoryClick(category.id, sub.id);
                                }}
                                className="w-full flex items-center justify-between py-1.5 px-2 -mx-2 rounded-md hover:bg-stone-50 text-left group/sub transition-colors"
                              >
                                <span className="text-sm text-stone-700 group-hover/sub:text-stone-900 transition-colors truncate">
                                  {sub.name}
                                </span>
                                <ArrowRight className="w-3 h-3 text-stone-300 group-hover/sub:text-stone-500 opacity-0 group-hover/sub:opacity-100 transition-all" />
                              </button>
                            ))}
                          </motion.div>
                        </AnimatePresence>

                        {!isSelected && category.subcategories.length > 3 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCategoryClick(category.path);
                            }}
                            className="w-full mt-2 h-8 text-xs text-stone-500 hover:text-stone-700 hover:bg-transparent"
                          >
                            View all {category.subcategories.length} programs →
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* No Results */}
          <AnimatePresence>
            {filteredCategories.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-20"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-stone-100 flex items-center justify-center">
                  <Search className="w-7 h-7 text-stone-400" />
                </div>
                <p className="text-lg text-stone-600 mb-4">
                  No categories found matching "<span className="text-stone-900 font-medium">{searchQuery}</span>"
                </p>
                <Button
                  variant="outline"
                  onClick={() => setSearchQuery('')}
                  className="rounded-full border-stone-300"
                >
                  <span>Clear search</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-stone-100 border-y border-stone-200">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">Need Guidance?</p>
            <h2 className="text-2xl md:text-3xl font-outfit font-medium text-stone-900 mb-4">
              Need Help Finding Your Perfect Retreat?
            </h2>
            <p className="text-stone-600 leading-relaxed max-w-xl mx-auto mb-8">
              Our wellness experts are here to guide you on your journey to transformation
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              <Button 
                size="lg" 
                className="h-12 px-8 bg-stone-700 hover:bg-stone-600 rounded-full" 
                onClick={() => navigate('/contact')}
              >
                Talk to an Expert
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-12 px-8 border-stone-300 rounded-full" 
                onClick={() => navigate('/search')}
              >
                Browse All Retreats
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Categories;
