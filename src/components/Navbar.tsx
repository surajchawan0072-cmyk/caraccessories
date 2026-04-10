import React from 'react';
import { useVehicle } from '../context/VehicleContext';
import { Button } from '@/components/ui/button';
import { 
  Car, 
  ShoppingCart, 
  Search, 
  Menu, 
  ChevronDown,
  ShieldCheck,
  Truck,
  RotateCcw
} from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';

export function Navbar() {
  const { selectedVehicle } = useVehicle();

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b shadow-sm">
      {/* Top Bar */}
      <div className="bg-zinc-900 text-white py-2 px-4 text-[10px] font-bold uppercase tracking-widest">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-1.5"><Truck className="h-3 w-3" /> Free Shipping Over $99</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-3 w-3" /> Fitment Guarantee</span>
            <span className="flex items-center gap-1.5"><RotateCcw className="h-3 w-3" /> 30-Day Easy Returns</span>
          </div>
          <div className="hidden md:block">
            Support: 1-800-AUTOGEAR
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Car className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter italic">AUTO<span className="text-primary">GEAR</span></span>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-xl relative">
            <Input 
              placeholder="Search by part, brand, or vehicle..." 
              className="pl-10 h-11 bg-zinc-50 border-zinc-200 focus:bg-white transition-colors"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden lg:flex items-center gap-1 px-3 py-2 bg-zinc-100 rounded-full cursor-pointer hover:bg-zinc-200 transition-colors">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                <Car className="h-4 w-4 text-primary" />
              </div>
              <div className="text-[10px] leading-tight pr-2">
                <p className="text-muted-foreground font-bold uppercase">My Garage</p>
                <p className="font-bold truncate max-w-[100px]">
                  {selectedVehicle ? `${selectedVehicle.year} ${selectedVehicle.make}` : 'Select Vehicle'}
                </p>
              </div>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </div>

            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </Button>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <div className="mt-8 space-y-4">
                  <Button variant="outline" className="w-full justify-start">Interior</Button>
                  <Button variant="outline" className="w-full justify-start">Exterior</Button>
                  <Button variant="outline" className="w-full justify-start">Performance</Button>
                  <Button variant="outline" className="w-full justify-start">Lighting</Button>
                  <Button variant="outline" className="w-full justify-start">Electronics</Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Categories - Desktop */}
        <nav className="hidden md:flex items-center gap-8 mt-4 border-t pt-4">
          {['Interior', 'Exterior', 'Performance', 'Lighting', 'Electronics', 'Off-Road', 'Deals'].map((cat) => (
            <a key={cat} href="#" className="text-sm font-bold uppercase tracking-wide hover:text-primary transition-colors">
              {cat}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
