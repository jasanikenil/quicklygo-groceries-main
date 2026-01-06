import { useState } from 'react';
import { MapPin, Clock, Star, Shuffle, X } from 'lucide-react';
import { useCart, Store } from '@/contexts/CartContext';
import { stores } from '@/data/products';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const StoreSelectionModal = () => {
  const { showStoreModal, setShowStoreModal, selectStore, selectedStore } = useCart();
  const [hoveredStore, setHoveredStore] = useState<string | null>(null);

  const handleSelectRandom = () => {
    const availableStores = stores.filter((store) => store.isOpen);
    const randomStore = availableStores[Math.floor(Math.random() * availableStores.length)];
    selectStore(randomStore);
  };

  const handleSelectStore = (store: Store) => {
    selectStore(store);
  };

  return (
    <Dialog open={showStoreModal} onOpenChange={setShowStoreModal}>
      <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-foreground">
            Select a Store
          </DialogTitle>
          <p className="text-sm text-muted-foreground">
            Choose a nearby store for fastest delivery
          </p>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto -mx-6 px-6">
          {/* Auto-assign Option */}
          <button
            onClick={handleSelectRandom}
            className="w-full mb-4 p-4 rounded-xl border-2 border-dashed border-primary/50 bg-secondary/50 hover:bg-secondary transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Shuffle className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-foreground">Auto-assign Store</p>
                <p className="text-sm text-muted-foreground">
                  We'll pick the best available store for you
                </p>
              </div>
            </div>
          </button>

          <div className="relative mb-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-background px-3 text-sm text-muted-foreground">
                or select manually
              </span>
            </div>
          </div>

          {/* Store List */}
          <div className="space-y-3 pb-4">
            {stores.map((store) => (
              <button
                key={store.id}
                onClick={() => store.isOpen && handleSelectStore(store)}
                onMouseEnter={() => setHoveredStore(store.id)}
                onMouseLeave={() => setHoveredStore(null)}
                disabled={!store.isOpen}
                className={`w-full p-4 rounded-xl border transition-all text-left ${
                  selectedStore?.id === store.id
                    ? 'border-primary bg-primary/5'
                    : store.isOpen
                    ? 'border-border hover:border-primary/50 hover:shadow-md'
                    : 'border-border bg-muted/50 opacity-60 cursor-not-allowed'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground flex items-center gap-2">
                      {store.name}
                      {!store.isOpen && (
                        <span className="text-xs bg-destructive/10 text-destructive px-2 py-0.5 rounded">
                          Closed
                        </span>
                      )}
                    </h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3" />
                      {store.address}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 bg-success/10 text-success px-2 py-1 rounded-lg">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="text-sm font-medium">{store.rating}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {store.deliveryTime}
                  </span>
                  <span className="text-muted-foreground">{store.distance}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default StoreSelectionModal;
