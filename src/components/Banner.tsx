import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

const bannerData = [
  {
    id: 1,
    title: 'Fresh Fruits & Vegetables',
    subtitle: 'Get up to 30% OFF on your first order',
    cta: 'Shop Now',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 2,
    title: 'Dairy & Breakfast',
    subtitle: 'Buy 2 Get 1 Free on select items',
    cta: 'Explore Deals',
    gradient: 'from-primary to-purple-600',
  },
  {
    id: 3,
    title: 'Snacks Carnival',
    subtitle: 'Flat ₹100 OFF on orders above ₹500',
    cta: 'Order Now',
    gradient: 'from-orange-500 to-red-500',
  },
];

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerData.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + bannerData.length) % bannerData.length);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl mx-4 my-6">
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {bannerData.map((banner) => (
          <div
            key={banner.id}
            className={`min-w-full bg-gradient-to-r ${banner.gradient} p-6 md:p-10 flex flex-col justify-center min-h-[180px] md:min-h-[220px]`}
          >
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-2">
              {banner.title}
            </h2>
            <p className="text-white/90 text-sm md:text-lg mb-4 max-w-md">
              {banner.subtitle}
            </p>
            <Button
              variant="secondary"
              className="w-fit bg-white text-foreground hover:bg-white/90 font-semibold"
            >
              {banner.cta}
            </Button>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        onClick={prevSlide}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm rounded-full"
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={nextSlide}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm rounded-full"
      >
        <ChevronRight className="w-5 h-5" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {bannerData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              currentSlide === index
                ? 'w-6 bg-white'
                : 'bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;
