import React from 'react';
import { Product } from '../data/mockData';
import { useVehicle } from '../context/VehicleContext';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle, Star, Clock, Wrench } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  key?: React.Key;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const { selectedVehicle } = useVehicle();

  const isCompatible = selectedVehicle ? (
    product.compatibility.makes.includes(selectedVehicle.make) &&
    selectedVehicle.year >= product.compatibility.years[0] &&
    selectedVehicle.year <= product.compatibility.years[1] &&
    product.compatibility.models.includes(selectedVehicle.model)
  ) : null;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <Card className="overflow-hidden h-full flex flex-col border-none shadow-md hover:shadow-xl transition-shadow">
        <div className="relative aspect-[4/3] overflow-hidden group">
          <img
            src={product.images[0]}
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-black font-bold">
              ${product.price}
            </Badge>
          </div>
          
          {selectedVehicle && (
            <div className="absolute bottom-0 left-0 right-0 p-2">
              {isCompatible ? (
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500 text-white rounded-md text-xs font-bold shadow-lg">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Guaranteed Fit for your {selectedVehicle.model}
                </div>
              ) : (
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500 text-white rounded-md text-xs font-bold shadow-lg">
                  <XCircle className="h-3.5 w-3.5" />
                  Does not fit your {selectedVehicle.model}
                </div>
              )}
            </div>
          )}
        </div>

        <CardContent className="p-4 flex-grow">
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center text-yellow-500">
              <Star className="h-3 w-3 fill-current" />
              <span className="text-xs font-bold ml-1">{product.rating}</span>
            </div>
            <span className="text-[10px] text-muted-foreground">({product.reviewsCount} reviews)</span>
          </div>
          
          <h3 className="font-bold text-lg mb-1 line-clamp-1">{product.name}</h3>
          <p className="text-xs text-muted-foreground line-clamp-2 mb-4">
            {product.description}
          </p>

          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground">
              <Wrench className="h-3 w-3" />
              {product.installationDifficulty} Install
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground">
              <Clock className="h-3 w-3" />
              {product.installationTime}
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <Button 
            className="w-full font-bold" 
            variant={isCompatible === false ? "outline" : "default"}
            onClick={() => onViewDetails(product)}
          >
            View Details
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
