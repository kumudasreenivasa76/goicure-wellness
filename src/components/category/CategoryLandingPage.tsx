import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  MapPin,
  Star,
  Heart,
  Clock,
  Check,
  ChevronRight,
  CheckCircle,
  DollarSign,
  Headphones,
  type LucideIcon,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@/components/ui/carousel';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import AIChat from '@/components/AIChat';
import { IntakeWizard } from '@/components/intake/IntakeWizard';
import { HeroSearchBox } from '@/components/HeroSearchBox';

export interface CategoryRetreat {
  id: number;
  name: string;
  location: string;
  duration: string;
  price: string;
  rating: number;
  reviewCount: number;
  image: string;
  highlights: string[];
  tag: string;
}

export interface CategoryStyle {
  name: string;
  count: number;
  description: string;
}

export interface CategoryBenefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface CategoryPageConfig {
  /** Value used for /search?category=... */
  slug: string;
  /** Route of this page, used to leave it out of "other styles". */
  route: string;
  /** Short name, e.g. "Luxury Retreats". */
  label: string;
  /** Image used for this category's tile on other category pages. */
  tileImage: string;
  headline: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  stylesTitle: string;
  styles: CategoryStyle[];
  retreatsTitle: string;
  retreats: CategoryRetreat[];
  benefitsTitle: string;
  benefits: CategoryBenefit[];
  ctaTitle: string;
  ctaText: string;
}

interface CategoryLandingPageProps {
  config: CategoryPageConfig;
  /** All category pages, for the "other styles" carousel. */
  allCategories: CategoryPageConfig[];
}

// Same gentle animation used on the main landing page
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const inView = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, margin: '-100px' },
  variants: stagger,
} as const;

const CategoryLandingPage = ({ config, allCategories }: CategoryLandingPageProps) => {
  const navigate = useNavigate();
  const [showIntakeWizard, setShowIntakeWizard] = useState(false);

  const searchUrl = `/search?category=${config.slug}`;
  const otherCategories = allCategories.filter((c) => c.route !== config.route);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative min-h-[85vh] flex flex-col overflow-hidden">
        <div className="absolute inset-0">
          <img src={config.heroImage} alt={config.heroAlt} className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-black/30 to-cyan-900/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
        </div>

        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-40 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        />

        <div className="container mx-auto px-6 relative z-10 flex-1 flex flex-col justify-center items-center pt-32 pb-16">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="text-center max-w-5xl mx-auto">
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 mb-8"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-white/90 font-jakarta">{config.label}</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-outfit font-medium text-white mb-6 leading-none tracking-tight"
            >
              {config.headline}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-white/80 font-jakarta font-light leading-relaxed mb-10 max-w-2xl mx-auto"
            >
              {config.subtitle}
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
            >
              <Button
                size="lg"
                onClick={() => setShowIntakeWizard(true)}
                className="bg-gradient-to-r from-primary to-cyan-500 hover:from-primary/90 hover:to-cyan-500/90 text-white font-medium px-8 py-7 rounded-full text-base gap-2 shadow-2xl shadow-primary/30 transition-all duration-300 hover:scale-105 hover:shadow-primary/40"
              >
                <Search className="w-5 h-5" />
                Find Your Perfect Retreat
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate(searchUrl)}
                className="bg-white/5 backdrop-blur-md border border-white/30 text-white hover:bg-white/15 hover:border-white/50 font-medium px-8 py-7 rounded-full text-base gap-2 transition-all duration-300"
              >
                <Search className="w-5 h-5" />
                Explore All {config.label}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-3 md:gap-4"
            >
              {[
                { icon: CheckCircle, text: 'Verified Retreats' },
                { icon: DollarSign, text: 'Best Price Guarantee' },
                { icon: Headphones, text: '24/7 Expert Support' },
              ].map((badge, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 text-sm text-white/90"
                >
                  <badge.icon className="w-4 h-4 text-cyan-300" />
                  <span className="font-jakarta">{badge.text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <div className="container mx-auto px-6 relative z-20 pb-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}>
            <HeroSearchBox />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-8 text-sm"
          >
            {['Best price, guaranteed', 'FREE cancellation available', 'No booking fees'].map((text, i) => (
              <div key={i} className="flex items-center gap-2 text-white/90">
                <Check className="w-4 h-4 text-green-400" />
                <span className="font-jakarta font-medium">{text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Styles within this category */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div {...inView}>
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-outfit font-medium text-foreground mb-3">{config.stylesTitle}</h2>
                <p className="text-muted-foreground font-jakarta">Every journey is different. Find the style that speaks to you.</p>
              </div>
              <Button
                variant="ghost"
                onClick={() => navigate(searchUrl)}
                className="hidden md:flex text-muted-foreground hover:text-foreground"
              >
                View all
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {config.styles.map((style, index) => (
                <motion.div key={style.name} variants={fadeUp} transition={{ delay: index * 0.05 }}>
                  <Card
                    className="h-full border bg-card hover:shadow-md transition-shadow duration-300 cursor-pointer"
                    onClick={() => navigate(`${searchUrl}&q=${encodeURIComponent(style.name)}`)}
                  >
                    <CardContent className="p-5 text-center">
                      <div className="text-3xl font-outfit font-light text-primary/60 mb-2">{style.count}</div>
                      <h3 className="font-medium text-foreground text-sm mb-1">{style.name}</h3>
                      <p className="text-muted-foreground text-xs font-jakarta leading-relaxed">{style.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured retreats */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div {...inView}>
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-12">
              <div>
                <p className="text-primary text-sm font-medium mb-2">Curated for you</p>
                <h2 className="text-2xl md:text-3xl font-outfit font-medium text-foreground">{config.retreatsTitle}</h2>
              </div>
              <Button
                variant="ghost"
                onClick={() => navigate(searchUrl)}
                className="hidden md:flex text-muted-foreground hover:text-foreground"
              >
                View all
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {config.retreats.map((retreat, index) => (
                <motion.div key={retreat.id} variants={fadeUp} transition={{ delay: index * 0.05 }}>
                  <Card
                    className="h-full overflow-hidden border-0 bg-card shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer group"
                    onClick={() => navigate(`/retreat/${retreat.id}`)}
                  >
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <img
                        src={retreat.image}
                        alt={retreat.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 bg-white/90 text-foreground px-3 py-1 rounded-full text-xs font-medium">
                        {retreat.tag}
                      </span>
                      <button
                        aria-label="Save retreat"
                        className="absolute top-4 right-4 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        <Heart className="w-4 h-4 text-foreground/70" />
                      </button>
                    </div>
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span className="font-jakarta">{retreat.location}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span className="font-jakarta">{retreat.duration}</span>
                        </span>
                      </div>
                      <h3 className="font-medium text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                        {retreat.name}
                      </h3>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {retreat.highlights.slice(0, 3).map((highlight) => (
                          <span
                            key={highlight}
                            className="px-2.5 py-1 bg-muted text-muted-foreground rounded-full text-xs font-jakarta"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                          <span className="font-medium">{retreat.rating}</span>
                          <span className="text-muted-foreground">({retreat.reviewCount})</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm text-muted-foreground">From </span>
                          <span className="font-medium">{retreat.price}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-10 md:hidden">
              <Button variant="outline" onClick={() => navigate(searchUrl)}>
                View all retreats
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div {...inView}>
            <motion.div variants={fadeUp} className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-outfit font-medium text-foreground mb-3">{config.benefitsTitle}</h2>
              <p className="text-muted-foreground font-jakarta">What you can expect from your stay</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {config.benefits.map((benefit, index) => (
                <motion.div key={benefit.title} variants={fadeUp} transition={{ delay: index * 0.05 }}>
                  <Card className="h-full border bg-card hover:shadow-md transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-xl border flex items-center justify-center mb-4 text-primary">
                        <benefit.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-outfit font-medium text-lg text-foreground mb-1">{benefit.title}</h3>
                      <p className="text-muted-foreground text-sm font-jakarta">{benefit.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div {...inView} className="max-w-4xl mx-auto">
            <motion.div variants={fadeUp} className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-outfit font-medium text-foreground mb-3">How it works</h2>
              <p className="text-muted-foreground font-jakarta max-w-lg mx-auto">
                Finding your perfect retreat should feel effortless. We've made it simple.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-12 md:gap-8">
              {[
                { step: '01', title: 'Tell us what you need', description: "Share your goals, dates, and preferences. We're here to listen." },
                { step: '02', title: 'Get matched', description: "We'll recommend retreats that truly fit—no endless scrolling." },
                { step: '03', title: 'Book with confidence', description: 'Clear pricing, flexible policies, and support every step of the way.' },
              ].map((item) => (
                <motion.div key={item.step} variants={fadeUp} className="text-center">
                  <div className="text-4xl font-outfit font-light text-primary/30 mb-4">{item.step}</div>
                  <h3 className="font-medium text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm font-jakarta leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Other retreat styles */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div {...inView}>
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-outfit font-medium text-foreground mb-3">Explore other retreat styles</h2>
                <p className="text-muted-foreground font-jakarta">Still deciding? See what else is out there.</p>
              </div>
              <Button
                variant="ghost"
                onClick={() => navigate('/categories')}
                className="hidden md:flex text-muted-foreground hover:text-foreground"
              >
                View all
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </motion.div>

            <motion.div variants={fadeUp}>
              <Carousel opts={{ align: 'start', loop: true }} className="w-full">
                <CarouselContent className="-ml-4">
                  {otherCategories.map((category) => (
                    <CarouselItem key={category.route} className="pl-4 basis-1/2 md:basis-1/4 lg:basis-1/5">
                      <div onClick={() => navigate(category.route)} className="cursor-pointer group">
                        <div className="aspect-[4/5] relative overflow-hidden rounded-2xl mb-3">
                          <img
                            src={category.tileImage}
                            alt={category.label}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                          <div className="absolute bottom-4 left-4 right-4">
                            <p className="text-white font-medium text-sm">{category.label}</p>
                          </div>
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden md:flex -left-4 bg-background/80 backdrop-blur-sm border-border hover:bg-background" />
                <CarouselNext className="hidden md:flex -right-4 bg-background/80 backdrop-blur-sm border-border hover:bg-background" />
              </Carousel>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-6">
          <motion.div {...inView} className="max-w-2xl mx-auto text-center">
            <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-outfit font-medium text-foreground mb-3">
              {config.ctaTitle}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground font-jakarta leading-relaxed mb-8">
              {config.ctaText}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => navigate(searchUrl)} className="rounded-full px-8 h-12">
                Explore {config.label}
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/list-your-retreat')}
                className="rounded-full px-8 h-12 border-primary text-primary hover:bg-primary/5"
              >
                List Your Retreat
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />

      <AIChat />

      {showIntakeWizard && <IntakeWizard onClose={() => setShowIntakeWizard(false)} />}
    </div>
  );
};

export default CategoryLandingPage;
