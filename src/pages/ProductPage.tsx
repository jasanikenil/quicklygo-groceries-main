import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingCart, Star, Truck, Shield, RotateCcw } from 'lucide-react';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import StoreSelectionModal from '@/components/StoreSelectionModal';
import SelectedStoreBar from '@/components/SelectedStoreBar';
import { products } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';

const ProductPage = () => {
  const { productId } = useParams();
  const { items, addToCart, updateQuantity } = useCart();
  const [imageLoaded, setImageLoaded] = useState(false);

  const product = products.find((p) => p.id === productId);
  const cartItem = items.find((item) => item.id === productId);
  const quantity = cartItem?.quantity || 0;

  const relatedProducts = products
    .filter((p) => p.category === product?.category && p.id !== productId)
    .slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-4">😔</div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Product not found</h2>
          <p className="text-muted-foreground mb-6">
            The product you're looking for doesn't exist
          </p>
          <Link to="/">
            <Button>Go back home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />

      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to shopping
        </Link>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <div className="relative aspect-square bg-muted rounded-2xl overflow-hidden">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-muted animate-pulse" />
            )}
            <img
              src={product.image}
              alt={product.name}
              className={`w-full h-full object-cover ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setImageLoaded(true)}
            />
            {product.discount && (
              <div className="absolute top-4 left-4 bg-success text-success-foreground text-sm font-bold px-3 py-1 rounded-lg">
                {product.discount}% OFF
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="flex-1">
              <p className="text-sm text-primary font-medium uppercase tracking-wide mb-2">
                {product.category}
              </p>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {product.name}
              </h1>
              <p className="text-muted-foreground mb-4">{product.unit}</p>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center gap-1 bg-success/10 text-success px-2 py-1 rounded-lg">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-semibold">4.5</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  (128 reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-foreground">
                  ₹{product.price}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-muted-foreground line-through">
                      ₹{product.originalPrice}
                    </span>
                    <span className="text-sm font-semibold text-success">
                      Save ₹{product.originalPrice - product.price}
                    </span>
                  </>
                )}
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="flex flex-col items-center text-center p-3 bg-secondary rounded-xl">
                  <Truck className="w-5 h-5 text-primary mb-1" />
                  <span className="text-xs font-medium text-foreground">Free Delivery</span>
                </div>
                <div className="flex flex-col items-center text-center p-3 bg-secondary rounded-xl">
                  <Shield className="w-5 h-5 text-primary mb-1" />
                  <span className="text-xs font-medium text-foreground">Quality Assured</span>
                </div>
                <div className="flex flex-col items-center text-center p-3 bg-secondary rounded-xl">
                  <RotateCcw className="w-5 h-5 text-primary mb-1" />
                  <span className="text-xs font-medium text-foreground">Easy Returns</span>
                </div>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex items-center gap-4">
              {quantity === 0 ? (
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 h-14 text-lg font-semibold gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </Button>
              ) : (
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex items-center gap-2 bg-primary rounded-xl overflow-hidden">
                    <Button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      size="icon"
                      className="h-12 w-12 bg-primary hover:bg-primary/90 rounded-none"
                    >
                      <Minus className="w-5 h-5" />
                    </Button>
                    <span className="w-12 text-center text-xl font-bold text-primary-foreground">
                      {quantity}
                    </span>
                    <Button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      size="icon"
                      className="h-12 w-12 bg-primary hover:bg-primary/90 rounded-none"
                    >
                      <Plus className="w-5 h-5" />
                    </Button>
                  </div>
                  <div className="flex-1 text-right">
                    <p className="text-sm text-muted-foreground">Subtotal</p>
                    <p className="text-xl font-bold text-foreground">
                      ₹{product.price * quantity}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">
              Related Products
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      <StoreSelectionModal />
      <SelectedStoreBar />
    </div>
  );
};

export default ProductPage;
