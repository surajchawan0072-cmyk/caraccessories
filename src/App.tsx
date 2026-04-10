import React, { useState } from 'react';
import { VehicleProvider } from './context/VehicleContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { VehicleSelector } from './components/VehicleSelector';
import { ProductCard } from './components/ProductCard';
import { ProductDetails } from './components/ProductDetails';
import { PRODUCTS, Product } from './data/mockData';
import { Dialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  ChevronRight, 
  Zap, 
  Mountain, 
  Home as HomeIcon,
  Settings
} from 'lucide-react';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const lifestyles = [
    { name: 'Off-Roading Essentials', icon: Mountain, color: 'bg-orange-500' },
    { name: 'Commuter Comforts', icon: HomeIcon, color: 'bg-blue-500' },
    { name: 'Night Driving', icon: Zap, color: 'bg-yellow-500' },
    { name: 'Performance Tuning', icon: Settings, color: 'bg-red-500' },
  ];

  return (
    <VehicleProvider>
      <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
        <Navbar />

        <main>
          {/* Hero Section */}
          <section className="relative py-20 overflow-hidden bg-zinc-900 text-white">
            <div className="absolute inset-0 opacity-20">
              <img 
                src="https://picsum.photos/seed/carhero/1920/1080?blur=4" 
                alt="Hero Background" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="container mx-auto px-4 relative z-10">
              <div className="max-w-3xl mb-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 italic">
                    UPGRADE YOUR <span className="text-primary">ADVENTURE.</span>
                  </h1>
                  <p className="text-xl text-zinc-300 mb-8 max-w-xl">
                    Premium accessories for your specific vehicle. Guaranteed fitment, expert support, and lightning-fast shipping.
                  </p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <VehicleSelector />
              </motion.div>
            </div>
          </section>

          {/* Trust Bar */}
          <section className="py-8 bg-white border-b">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wider">Fitment Guarantee</h4>
                    <p className="text-xs text-muted-foreground">If it doesn't fit, we pay for returns.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Truck className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wider">Fast Shipping</h4>
                    <p className="text-xs text-muted-foreground">Free delivery on orders over $99.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <RotateCcw className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-wider">Easy Returns</h4>
                    <p className="text-xs text-muted-foreground">30-day no-hassle return policy.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Shop by Lifestyle */}
          <section className="py-20">
            <div className="container mx-auto px-4">
              <div className="flex items-end justify-between mb-12">
                <div>
                  <h2 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-2">Curated Collections</h2>
                  <h3 className="text-4xl font-black tracking-tight">SHOP BY LIFESTYLE</h3>
                </div>
                <Button variant="link" className="font-bold group">
                  View All Collections <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {lifestyles.map((style, i) => (
                  <motion.div
                    key={style.name}
                    whileHover={{ scale: 1.02 }}
                    className="relative h-64 rounded-3xl overflow-hidden group cursor-pointer shadow-lg"
                  >
                    <div className={`absolute inset-0 ${style.color} opacity-80 group-hover:opacity-90 transition-opacity`} />
                    <img 
                      src={`https://picsum.photos/seed/${style.name.replace(' ', '')}/600/800`} 
                      alt={style.name}
                      className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                      <style.icon className="h-10 w-10 mb-4" />
                      <h4 className="text-xl font-black leading-tight uppercase tracking-tighter">{style.name}</h4>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Featured Products */}
          <section className="py-20 bg-zinc-100">
            <div className="container mx-auto px-4">
              <div className="flex items-end justify-between mb-12">
                <div>
                  <h2 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-2">Top Rated Gear</h2>
                  <h3 className="text-4xl font-black tracking-tight">FEATURED ACCESSORIES</h3>
                </div>
                <Button variant="outline" className="font-bold rounded-full px-6">
                  Browse All Products
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {PRODUCTS.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onViewDetails={(p) => setSelectedProduct(p)}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Social Proof / Gallery */}
          <section className="py-20 overflow-hidden">
            <div className="container mx-auto px-4">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-2">Community</h2>
                <h3 className="text-4xl font-black tracking-tight mb-4">BUILT BY YOU</h3>
                <p className="text-muted-foreground">Join thousands of enthusiasts who trust AutoGear for their builds. Tag us #AutoGearBuilds to be featured.</p>
              </div>

              <div className="flex gap-4 animate-marquee whitespace-nowrap">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="w-72 h-72 rounded-3xl overflow-hidden shrink-0 shadow-xl">
                    <img 
                      src={`https://picsum.photos/seed/build${i}/400/400`} 
                      alt={`Build ${i}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer />

        <Dialog open={!!selectedProduct} onOpenChange={(open) => !open && setSelectedProduct(null)}>
          {selectedProduct && <ProductDetails product={selectedProduct} />}
        </Dialog>
      </div>
    </VehicleProvider>
  );
}
