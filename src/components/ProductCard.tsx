import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';
import { Product, useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { items, addToCart, updateQuantity } = useCart();
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const cartItem = items.find((item) => item.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    updateQuantity(product.id, quantity + 1);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    updateQuantity(product.id, quantity - 1);
  };

  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-card rounded-xl border border-border overflow-hidden card-hover group">
        {/* Image Container */}
        <div className="relative aspect-square bg-muted overflow-hidden">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-muted animate-pulse" />
          )}
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          
          {/* Discount Badge */}
          {product.discount && (
            <div className="absolute top-2 left-2 bg-success text-success-foreground text-xs font-bold px-2 py-1 rounded-md">
              {product.discount}% OFF
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-3">
          <p className="text-xs text-muted-foreground mb-1">{product.unit}</p>
          <h3 className="font-medium text-sm text-foreground line-clamp-2 min-h-[40px]">
            {product.name}
          </h3>
          
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2">
              <span className="font-bold text-foreground">₹{product.price}</span>
              {product.originalPrice && (
                <span className="text-xs text-muted-foreground line-through">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>

            {quantity === 0 ? (
              <Button
                onClick={handleAddToCart}
                size="sm"
                className="h-8 px-3 bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground btn-bounce"
              >
                <Plus className="w-4 h-4" />
                <span className="ml-1 text-xs font-semibold">ADD</span>
              </Button>
            ) : (
              <div className="flex items-center gap-1 bg-primary rounded-lg overflow-hidden">
                <Button
                  onClick={handleDecrement}
                  size="icon"
                  className="h-8 w-8 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-6 text-center text-sm font-bold text-primary-foreground">
                  {quantity}
                </span>
                <Button
                  onClick={handleIncrement}
                  size="icon"
                  className="h-8 w-8 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
