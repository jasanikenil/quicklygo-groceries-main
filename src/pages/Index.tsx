import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Clock, Shield } from 'lucide-react';
import Header from '@/components/Header';
import CategoryBar from '@/components/CategoryBar';
import Banner from '@/components/Banner';
import ProductCard from '@/components/ProductCard';
import StoreSelectionModal from '@/components/StoreSelectionModal';
import SelectedStoreBar from '@/components/SelectedStoreBar';
import { products, categories } from '@/data/products';
import { Button } from '@/components/ui/button';

const Index = () => {
  const featuredProducts = products.filter((p) => p.discount);
  const popularProducts = products.slice(0, 8);

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <CategoryBar />
      
      {/* Hero Banner */}
      <Banner />

      {/* Quick Features */}
      <div className="container mx-auto px-4 mb-8">
        <div className="grid grid-cols-3 gap-3">
          <div className="flex items-center gap-2 p-3 rounded-xl bg-secondary">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <Zap className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">Super Fast</p>
              <p className="text-[10px] text-muted-foreground">10-min delivery</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-3 rounded-xl bg-secondary">
            <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center">
              <Clock className="w-4 h-4 text-success" />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">24/7 Open</p>
              <p className="text-[10px] text-muted-foreground">Order anytime</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-3 rounded-xl bg-secondary">
            <div className="w-8 h-8 rounded-full bg-warning/10 flex items-center justify-center">
              <Shield className="w-4 h-4 text-warning" />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">Best Quality</p>
              <p className="text-[10px] text-muted-foreground">Fresh products</p>
            </div>
          </div>
        </div>
      </div>

      {/* Shop by Category */}
      <section className="container mx-auto px-4 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">Shop by Category</h2>
          <Link to="/category/all" className="text-primary text-sm font-medium flex items-center gap-1 hover:underline">
            See All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {categories.slice(1, 9).map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card border border-border hover:border-primary hover:shadow-md transition-all group"
            >
              <div className="text-3xl group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <span className="text-xs font-medium text-foreground text-center">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Deals & Offers */}
      <section className="container mx-auto px-4 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">🔥 Deals & Offers</h2>
          <Link to="/category/all" className="text-primary text-sm font-medium flex items-center gap-1 hover:underline">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {featuredProducts.slice(0, 5).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Popular Products */}
      <section className="container mx-auto px-4 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">Popular Right Now</h2>
          <Link to="/category/all" className="text-primary text-sm font-medium flex items-center gap-1 hover:underline">
            See All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Fresh Section */}
      <section className="container mx-auto px-4 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">🥬 Fresh from Farm</h2>
          <Link to="/category/fresh" className="text-primary text-sm font-medium flex items-center gap-1 hover:underline">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {products.filter((p) => p.category === 'fresh').map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <StoreSelectionModal />
      <SelectedStoreBar />
    </div>
  );
};

export default Index;
