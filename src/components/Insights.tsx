import { useState, useEffect, useRef, Link, useNavigate } from "react";
import { useWordPressInsights } from "@/hooks/useWordPressContent";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Clock, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { formatDate } from "@/lib/utils";

interface Insight {
  id: number;
  title: string;
  excerpt: string;
  slug: string;
  date: string;
  categories: string[];
  backgroundColor?: string;
  featuredMedia?: {
    source_url: string;
    alt_text?: string;
  };
}

export default function Insights() {
  const { data: wordpressInsights, isLoading, error } = useWordPressInsights();
  const [insights, setInsights] = useState<Insight[]>([]);
  const [activeInsight, setActiveInsight] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [categories, setCategories] = useState<string[]>(["All"]);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const arrowRefs = useRef<Map<string, HTMLSpanElement>>(new Map());
  const titleRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const ctx = useRef<gsap.Context>();
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width: 768px)");

  useEffect(() => {
    if (wordpressInsights) {
      const transformedInsights: Insight[] = wordpressInsights.map(post => ({
        id: post.id,
        title: post.title.rendered,
        excerpt: post.excerpt.rendered.replace(/<\/?p>/g, ''),
        slug: post.slug,
        date: post.date,
        categories: post.category_names || ['Uncategorized'],
        backgroundColor: "#2a0044",
        featuredMedia: post._embedded?.['wp:featuredmedia']?.[0]?.source_url ? {
          source_url: post._embedded['wp:featuredmedia'][0].source_url,
          alt_text: post._embedded['wp:featuredmedia'][0].alt_text || post.title.rendered
        } : undefined
      }));

      setInsights(transformedInsights);

      // Extract unique categories from all posts
      const uniqueCategories = new Set<string>();
      transformedInsights.forEach(insight => {
        insight.categories.forEach(category => {
          uniqueCategories.add(category);
        });
      });

      setCategories(["All", ...Array.from(uniqueCategories)]);
    }
  }, [wordpressInsights]);

  useEffect(() => {
    if (isMobile) return; // Don't initialize GSAP on mobile

    ctx.current = gsap.context(() => {}, backgroundRef);
    return () => ctx.current?.revert();
  }, [isMobile]);

  const handleInsightClick = (slug: string, category: string) => {
    navigate(`/insights/${category}/${slug}`);
  };

  const handleInsightHover = (insightId: string, isEntering: boolean) => {
    if (isMobile || !ctx.current) return;

    const insight = insights.find(p => p.id.toString() === insightId);
    if (!insight) return;

    // Background transition
    gsap.to(backgroundRef.current, {
      background: isEntering
        ? "linear-gradient(135deg, #1a0033 0%, #2a0044 100%)"
        : "linear-gradient(135deg, #1a0033 0%, #1a0033 100%)",
      duration: 0.8,
      ease: "power2.inOut"
    });

    // Arrow animation
    const arrow = arrowRefs.current.get(insightId);
    if (arrow) {
      gsap.to(arrow, {
        x: isEntering ? 0 : -20,
        opacity: isEntering ? 1 : 0,
        duration: 0.4,
        ease: "power2.out"
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center bg-[#1a0033]">
        <div className="text-muted-foreground">Loading insights...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center bg-[#1a0033]">
        <div className="text-destructive">Error loading insights: {error.message}</div>
      </div>
    );
  }

  const filteredInsights = insights.filter(
    (insight) => 
      activeCategory === 'All' || 
      insight.categories.includes(activeCategory)
  );

  return (
    <div ref={backgroundRef} className="min-h-screen bg-[#1a0033] transition-colors duration-800">
      <div className="container max-w-7xl mx-auto px-8 py-20 prose prose-invert">
        {/* Page Title */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-white font-body !font-body">
            Insights
          </h1>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-4 mt-6 pb-6">
            {categories.map(category => (
              <Badge 
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className="cursor-pointer text-white border-white/30 hover:bg-white/10 text-base px-4 py-2 !font-body"
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Insights Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredInsights.map(insight => {
            const insightLink = `/insights/${insight.slug}`;

            return (
              <Link 
                key={insight.id} 
                to={insightLink}
                className="block group"
              >
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="h-full bg-[#2a0044] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  {insight.featuredMedia ? (
                    <div className="aspect-video w-full overflow-hidden">
                      <img 
                        src={insight.featuredMedia.source_url}
                        alt={insight.featuredMedia.alt_text || insight.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <div className="aspect-video w-full bg-[#3a0054] flex items-center justify-center">
                      <div className="text-white/50 text-lg font-medium">No Image</div>
                    </div>
                  )}
                  <div className="p-8 flex flex-col">
                    <h3 className="text-xl font-semibold mb-3 text-white !font-body">
                      {insight.title}
                    </h3>
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center text-white/70 text-sm !font-body">
                        <CalendarDays className="w-4 h-4 mr-2" />
                        {formatDate(insight.date)}
                      </div>
                      <span 
                        ref={el => el && arrowRefs.current.set(insight.id.toString(), el)}
                        className="opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1"
                      >
                        <ChevronRight className="w-6 h-6 text-white" />
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {insight.categories.map(category => (
                        <Badge 
                          key={category}
                          variant="outline"
                          className="text-white/90 border-white/20 text-xs !font-body"
                        >
                          {category}
                        </Badge>
                      ))}
                    </div>
                    <div 
                      className="text-white/70 line-clamp-3 text-sm leading-relaxed mt-auto font-body"
                      dangerouslySetInnerHTML={{ __html: insight.excerpt }}
                    />
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
