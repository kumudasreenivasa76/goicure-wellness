import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from '@/components/ui/carousel';
import { 
  Search, 
  Calendar, 
  ArrowRight,
  Clock,
  ChevronRight,
  User
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

// Images
import heroWellnessImage from '@/assets/hero-wellness.jpg';
import retreatYogaImage from '@/assets/retreat-gallery-yoga.jpg';
import retreatAyurvedaImage from '@/assets/retreat-gallery-ayurveda.jpg';
import retreatMeditationImage from '@/assets/retreat-gallery-meditation.jpg';
import retreatSpaImage from '@/assets/retreat-gallery-spa.jpg';
import retreatDetoxImage from '@/assets/retreat-gallery-detox.jpg';
import retreatCorporateImage from '@/assets/retreat-gallery-corporate.jpg';

const Blog = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const blogPosts = [
    {
      id: 1,
      title: "The Science Behind Mindfulness: How Meditation Transforms Your Brain",
      excerpt: "Discover the latest neuroscience research on meditation and its profound effects on brain structure and function.",
      category: "Mindfulness",
      author: "Dr. Sarah Chen",
      date: "March 15, 2024",
      readTime: "8 min read",
      image: retreatMeditationImage,
      featured: true
    },
    {
      id: 2,
      title: "Corporate Wellness ROI: Measuring the Impact of Employee Wellbeing Programs",
      excerpt: "Learn how to calculate and maximize the return on investment of your corporate wellness initiatives.",
      category: "Corporate Wellness",
      author: "Mark Johnson",
      date: "March 12, 2024",
      readTime: "12 min read",
      image: retreatCorporateImage,
      featured: true
    },
    {
      id: 7,
      title: "The Art of Forest Bathing: Shinrin-Yoku for Modern Life",
      excerpt: "How the Japanese practice of forest bathing can reduce stress and boost your immune system.",
      category: "Nature Therapy",
      author: "Dr. Kenji Tanaka",
      date: "March 14, 2024",
      readTime: "7 min read",
      image: retreatYogaImage,
      featured: true
    },
    {
      id: 8,
      title: "Sound Healing: Ancient Vibrations for Modern Wellness",
      excerpt: "Explore how sound frequencies and vibrations can promote deep relaxation and healing.",
      category: "Alternative Therapy",
      author: "Luna Martinez",
      date: "March 13, 2024",
      readTime: "9 min read",
      image: retreatSpaImage,
      featured: true
    },
    {
      id: 9,
      title: "Breathwork Techniques: Unlocking Your Body's Natural Healing Power",
      excerpt: "Master ancient and modern breathing techniques to transform your physical and mental health.",
      category: "Breathwork",
      author: "David Kessler",
      date: "March 11, 2024",
      readTime: "10 min read",
      image: retreatAyurvedaImage,
      featured: true
    },
    {
      id: 3,
      title: "Ayurvedic Detox: Ancient Wisdom for Modern Health Challenges",
      excerpt: "Explore traditional Ayurvedic detoxification methods and their relevance in today's toxic world.",
      category: "Ayurveda",
      author: "Dr. Priya Sharma",
      date: "March 10, 2024",
      readTime: "10 min read",
      image: retreatAyurvedaImage,
      featured: false
    },
    {
      id: 4,
      title: "Digital Detox: Reconnecting with Nature in the Age of Technology",
      excerpt: "Why stepping away from screens and immersing in nature is essential for mental health.",
      category: "Digital Wellness",
      author: "Emma Rodriguez",
      date: "March 8, 2024",
      readTime: "6 min read",
      image: retreatYogaImage,
      featured: false
    },
    {
      id: 5,
      title: "Thermal Springs Therapy: The Healing Power of Natural Hot Water",
      excerpt: "Understand the therapeutic benefits of thermal springs and how they promote healing and relaxation.",
      category: "Spa & Wellness",
      author: "Dr. Michael Berg",
      date: "March 5, 2024",
      readTime: "9 min read",
      image: retreatSpaImage,
      featured: false
    },
    {
      id: 6,
      title: "Building Resilience: Stress Management Techniques for Leaders",
      excerpt: "Essential stress management strategies for executives and leaders facing high-pressure environments.",
      category: "Leadership",
      author: "James Wilson",
      date: "March 3, 2024",
      readTime: "11 min read",
      image: retreatDetoxImage,
      featured: false
    }
  ];

  const categories = [
    { value: 'all', label: 'All Articles' },
    { value: 'mindfulness', label: 'Mindfulness' },
    { value: 'corporate', label: 'Corporate Wellness' },
    { value: 'ayurveda', label: 'Ayurveda' },
    { value: 'spa', label: 'Spa & Wellness' },
    { value: 'nutrition', label: 'Nutrition' },
    { value: 'leadership', label: 'Leadership' },
    { value: 'digital', label: 'Digital Wellness' }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || 
                           post.category.toLowerCase().includes(selectedCategory.toLowerCase());
    
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = filteredPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  const handlePostClick = (postId: number) => {
    navigate(`/blog/${postId}`);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroWellnessImage} alt="Wellness Blog" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/60" />
        </div>

        <div className="relative z-10 container mx-auto px-6 py-20">
          <div className="max-w-xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">Wellness Journal</p>
              <h1 className="text-4xl md:text-5xl font-outfit font-medium text-stone-900 mb-5 leading-tight">
                Stories, Insights & Inspiration
              </h1>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                Expert perspectives on wellness, mindfulness, and transformative health practices from leading practitioners worldwide.
              </p>

              {/* Search */}
              <div className="relative max-w-md">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
                <Input
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 bg-white border-stone-200 rounded-full shadow-sm"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-6 bg-stone-50 border-y border-stone-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category.value
                    ? 'bg-stone-900 text-white'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Editor's Picks Carousel - Stacked Cards */}
      {featuredPosts.length > 0 && (
        <section className="py-16 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-10">
              <div>
                <p className="text-xs font-medium text-stone-500 uppercase tracking-widest mb-2">Featured</p>
                <h2 className="text-2xl font-outfit font-medium text-stone-900">Editor's Picks</h2>
              </div>
            </div>

            <Carousel opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent className="-ml-4">
                {featuredPosts.map((post, index) => (
                  <CarouselItem key={post.id} className="pl-4 basis-full md:basis-1/2 lg:basis-2/5">
                    {/* Stacked cards container */}
                    <div className="relative">
                      {/* Stacked background cards */}
                      {featuredPosts.slice(index + 2, index + 4).reverse().map((_, stackIdx) => (
                        <div
                          key={stackIdx}
                          className="absolute rounded-xl bg-stone-200 border border-stone-300"
                          style={{
                            top: (stackIdx + 2) * 8,
                            left: (stackIdx + 2) * 8,
                            right: -(stackIdx + 2) * 8,
                            height: '140px',
                            zIndex: 1,
                          }}
                        />
                      ))}
                      
                      {/* Second card (50% visible) */}
                      {featuredPosts[index + 1] && (
                        <div
                          className="absolute rounded-xl bg-stone-100 border border-stone-200 overflow-hidden"
                          style={{
                            top: 10,
                            left: 10,
                            right: -10,
                            height: '140px',
                            zIndex: 2,
                          }}
                        >
                          <img 
                            src={featuredPosts[index + 1].image} 
                            alt={featuredPosts[index + 1].title}
                            className="w-full h-full object-cover opacity-50"
                          />
                        </div>
                      )}
                      
                      {/* Main card (front) */}
                      <button
                        onClick={() => handlePostClick(post.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handlePostClick(post.id);
                          }
                        }}
                        className="relative z-10 w-full text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xl"
                      >
                        <div className="bg-white rounded-xl border border-stone-200 hover:border-stone-300 transition-all hover:shadow-lg overflow-hidden">
                          {/* Image - 50% smaller */}
                          <div className="h-36 md:h-40 overflow-hidden">
                            <img 
                              src={post.image} 
                              alt={post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          {/* Article info below */}
                          <div className="p-4">
                            <Badge variant="secondary" className="bg-stone-100 text-stone-600 text-xs hover:bg-stone-100 mb-2">
                              {post.category}
                            </Badge>
                            <h3 className="text-base font-outfit font-medium text-stone-900 group-hover:text-stone-700 transition-colors line-clamp-2 leading-snug mb-2">
                              {post.title}
                            </h3>
                            <div className="flex items-center gap-4 text-xs text-stone-500">
                              <div className="flex items-center gap-1">
                                <User className="w-3.5 h-3.5" />
                                <span>{post.author}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{post.readTime}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </button>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="hidden md:flex items-center justify-center gap-4 mt-8">
                <CarouselPrevious className="static translate-y-0 h-10 w-10 border-stone-300" />
                <CarouselNext className="static translate-y-0 h-10 w-10 border-stone-300" />
              </div>
            </Carousel>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="py-16 px-6 bg-stone-50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-2">Latest</p>
            <h2 className="text-2xl md:text-3xl font-outfit font-medium text-stone-900">
              All Articles
            </h2>
          </div>

          {regularPosts.length === 0 && featuredPosts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-stone-600 mb-4">No articles found matching your search.</p>
              <Button variant="outline" onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }} className="rounded-full">
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handlePostClick(post.id)}
                  className="group cursor-pointer"
                >
                  <div className="bg-white rounded-xl overflow-hidden border border-stone-200 hover:border-stone-300 transition-all hover:shadow-md h-full flex flex-col">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge variant="secondary" className="bg-stone-100 text-stone-600 text-xs hover:bg-stone-100">
                          {post.category}
                        </Badge>
                      </div>
                      <h3 className="text-lg font-outfit font-medium text-stone-900 mb-2 group-hover:text-stone-700 transition-colors line-clamp-2 flex-1">
                        {post.title}
                      </h3>
                      <div className="flex items-center justify-between text-sm text-stone-500 mt-auto pt-4 border-t border-stone-100">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" className="rounded-full border-stone-300 px-8">
              Load More Articles
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-6 bg-stone-900">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-sm font-medium text-stone-400 uppercase tracking-widest mb-4">Newsletter</p>
            <h2 className="text-2xl md:text-3xl font-outfit font-medium text-white mb-4">
              Stay Updated on Wellness
            </h2>
            <p className="text-stone-400 mb-8">
              Get weekly insights on mindfulness, health, and wellness retreats delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input 
                placeholder="Enter your email" 
                className="h-12 bg-stone-800 border-stone-700 text-white placeholder:text-stone-500 rounded-full flex-1"
              />
              <Button className="h-12 px-8 bg-white text-stone-900 hover:bg-stone-100 rounded-full">
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-stone-500 mt-4">No spam. Unsubscribe anytime.</p>
          </motion.div>
        </div>
      </section>

      {/* Categories Overview */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mb-4">Explore</p>
            <h2 className="text-2xl md:text-3xl font-outfit font-medium text-stone-900">
              Browse by Topic
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { image: retreatYogaImage, title: "Yoga", count: "24 articles" },
              { image: retreatAyurvedaImage, title: "Ayurveda", count: "18 articles" },
              { image: retreatMeditationImage, title: "Meditation", count: "32 articles" },
              { image: retreatSpaImage, title: "Spa & Wellness", count: "15 articles" },
              { image: retreatDetoxImage, title: "Detox", count: "12 articles" },
              { image: retreatCorporateImage, title: "Corporate", count: "20 articles" }
            ].map((cat, index) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group cursor-pointer"
                onClick={() => setSelectedCategory(cat.title.toLowerCase())}
              >
                <div className="aspect-square rounded-xl overflow-hidden mb-3">
                  <img 
                    src={cat.image} 
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-medium text-stone-900 group-hover:text-stone-700 transition-colors">{cat.title}</h3>
                <p className="text-sm text-stone-500">{cat.count}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
