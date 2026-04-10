import React from 'react';
import { Product } from '../data/mockData';
import { useVehicle } from '../context/VehicleContext';
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle2, 
  XCircle, 
  Star, 
  Clock, 
  Wrench, 
  Package, 
  ShieldCheck,
  Truck,
  ArrowRight
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface ProductDetailsProps {
  product: Product;
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const { selectedVehicle } = useVehicle();

  const isCompatible = selectedVehicle ? (
    product.compatibility.makes.includes(selectedVehicle.make) &&
    selectedVehicle.year >= product.compatibility.years[0] &&
    selectedVehicle.year <= product.compatibility.years[1] &&
    product.compatibility.models.includes(selectedVehicle.model)
  ) : null;

  return (
    <DialogContent className="max-w-4xl h-[90vh] p-0 overflow-hidden flex flex-col">
      <ScrollArea className="flex-grow">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Left: Image Gallery */}
          <div className="bg-zinc-100 aspect-square md:aspect-auto">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Right: Info */}
          <div className="p-6 md:p-8">
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="outline" className="text-primary border-primary font-bold uppercase tracking-widest text-[10px]">
                {product.category}
              </Badge>
              <div className="flex items-center text-yellow-500 ml-auto">
                <Star className="h-4 w-4 fill-current" />
                <span className="text-sm font-bold ml-1">{product.rating}</span>
                <span className="text-xs text-muted-foreground ml-1">({product.reviewsCount} reviews)</span>
              </div>
            </div>

            <h2 className="text-3xl font-black tracking-tight mb-2">{product.name}</h2>
            <p className="text-2xl font-bold text-primary mb-6">${product.price}</p>

            {/* Compatibility Header */}
            {selectedVehicle && (
              <div className={`p-4 rounded-xl mb-6 border-2 flex items-start gap-3 ${
                isCompatible 
                  ? 'bg-green-50 border-green-500/20 text-green-900' 
                  : 'bg-red-50 border-red-500/20 text-red-900'
              }`}>
                {isCompatible ? (
                  <>
                    <CheckCircle2 className="h-6 w-6 text-green-600 shrink-0" />
                    <div>
                      <p className="font-bold text-sm">Guaranteed Fitment</p>
                      <p className="text-xs opacity-80">This item fits your {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model} perfectly.</p>
                    </div>
                  </>
                ) : (
                  <>
                    <XCircle className="h-6 w-6 text-red-600 shrink-0" />
                    <div>
                      <p className="font-bold text-sm">Incompatible Vehicle</p>
                      <p className="text-xs opacity-80">This item does not fit your {selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}.</p>
                    </div>
                  </>
                )}
              </div>
            )}

            <p className="text-muted-foreground mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-100">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground mb-1">
                  <Wrench className="h-3.5 w-3.5" /> Difficulty
                </div>
                <p className="font-bold">{product.installationDifficulty}</p>
              </div>
              <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-100">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-muted-foreground mb-1">
                  <Clock className="h-3.5 w-3.5" /> Est. Time
                </div>
                <p className="font-bold">{product.installationTime}</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <h3 className="font-bold flex items-center gap-2">
                <Package className="h-4 w-4 text-primary" /> What's in the Box
              </h3>
              <ul className="grid grid-cols-1 gap-2">
                {product.whatsInTheBox.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <Button className="w-full h-12 text-lg font-bold" disabled={isCompatible === false}>
                Add to Cart
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <div className="flex items-center justify-center gap-4 text-[10px] font-bold uppercase text-muted-foreground tracking-widest">
                <span className="flex items-center gap-1"><Truck className="h-3 w-3" /> Fast Delivery</span>
                <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> 2-Year Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
    </DialogContent>
  );
}
