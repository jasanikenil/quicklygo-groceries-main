import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Trash2, MapPin, ShoppingBag } from 'lucide-react';
import Header from '@/components/Header';
import StoreSelectionModal from '@/components/StoreSelectionModal';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';

const CartPage = () => {
  const {
    items,
    selectedStore,
    updateQuantity,
    removeFromCart,
    getTotalPrice,
    setShowStoreModal,
  } = useCart();

  const subtotal = getTotalPrice();
  const deliveryFee = subtotal > 199 ? 0 : 25;
  const total = subtotal + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Your cart is empty
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Looks like you haven't added any items to your cart yet.
            Start shopping and discover amazing products!
          </p>
          <Link to="/">
            <Button size="lg" className="gap-2">
              <ShoppingBag className="w-5 h-5" />
              Start Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      <Header />

      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>

        <h1 className="text-2xl font-bold text-foreground mb-6">
          Your Cart ({items.length} items)
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Selected Store */}
            {selectedStore && (
              <button
                onClick={() => setShowStoreModal(true)}
                className="w-full p-4 rounded-xl bg-secondary flex items-center justify-between hover:bg-secondary/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-foreground text-sm">
                      Delivering from {selectedStore.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {selectedStore.deliveryTime} • {selectedStore.distance}
                    </p>
                  </div>
                </div>
                <span className="text-sm text-primary font-medium">Change</span>
              </button>
            )}

            {/* Items List */}
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-card border border-border rounded-xl p-4 flex gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-medium text-foreground line-clamp-1">
                        {item.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{item.unit}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-foreground">
                        ₹{item.price}
                      </span>
                      {item.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ₹{item.originalPrice}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 bg-primary rounded-lg overflow-hidden">
                      <Button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        size="icon"
                        className="h-8 w-8 bg-primary hover:bg-primary/90 rounded-none"
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-8 text-center text-sm font-bold text-primary-foreground">
                        {item.quantity}
                      </span>
                      <Button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        size="icon"
                        className="h-8 w-8 bg-primary hover:bg-primary/90 rounded-none"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
              <h2 className="text-lg font-bold text-foreground mb-4">
                Order Summary
              </h2>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">₹{subtotal}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span className={`font-medium ${deliveryFee === 0 ? 'text-success' : 'text-foreground'}`}>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                {deliveryFee > 0 && (
                  <p className="text-xs text-muted-foreground">
                    Add ₹{200 - subtotal} more for free delivery
                  </p>
                )}
              </div>

              <div className="border-t border-border pt-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground">Total</span>
                  <span className="text-xl font-bold text-foreground">₹{total}</span>
                </div>
              </div>

              <Link to="/checkout">
                <Button className="w-full h-12 text-base font-semibold">
                  Proceed to Checkout
                </Button>
              </Link>

              <p className="text-xs text-muted-foreground text-center mt-4">
                You won't be charged until checkout
              </p>
            </div>
          </div>
        </div>
      </div>

      <StoreSelectionModal />
    </div>
  );
};

export default CartPage;
