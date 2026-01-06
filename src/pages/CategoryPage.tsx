import { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import Header from '@/components/Header';
import CategoryBar from '@/components/CategoryBar';
import ProductCard from '@/components/ProductCard';
import StoreSelectionModal from '@/components/StoreSelectionModal';
import SelectedStoreBar from '@/components/SelectedStoreBar';
import { products, categories } from '@/data/products';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const CategoryPage = () => {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  
  const [sortBy, setSortBy] = useState<'relevance' | 'price-low' | 'price-high' | 'discount'>('relevance');
  const [showOnlyInStock, setShowOnlyInStock] = useState(false);

  const category = categories.find((c) => c.id === categoryId);

  const filteredProducts = useMemo(() => {
    let result = categoryId && categoryId !== 'all'
      ? products.filter((p) => p.category === categoryId)
      : products;

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Apply stock filter
    if (showOnlyInStock) {
      result = result.filter((p) => p.inStock);
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'discount':
        result = [...result].sort((a, b) => (b.discount || 0) - (a.discount || 0));
        break;
    }

    return result;
  }, [categoryId, searchQuery, sortBy, showOnlyInStock]);

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'discount', label: 'Discount' },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <CategoryBar />

      <div className="container mx-auto px-4 py-6">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {searchQuery ? `Search: "${searchQuery}"` : category?.name || 'All Products'}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {filteredProducts.length} products found
            </p>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                Sort by
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {sortOptions.map((option) => (
                <DropdownMenuItem
                  key={option.value}
                  onClick={() => setSortBy(option.value as typeof sortBy)}
                  className={sortBy === option.value ? 'bg-secondary' : ''}
                >
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant={showOnlyInStock ? 'default' : 'outline'}
            onClick={() => setShowOnlyInStock(!showOnlyInStock)}
            className="gap-2"
          >
            In Stock Only
          </Button>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              No products found
            </h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>

      <StoreSelectionModal />
      <SelectedStoreBar />
    </div>
  );
};

export default CategoryPage;
