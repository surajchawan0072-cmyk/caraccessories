import React, { useState } from 'react';
import { VEHICLE_DATA } from '../data/mockData';
import { useVehicle } from '../context/VehicleContext';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Car } from 'lucide-react';

export function VehicleSelector() {
  const { selectedVehicle, setSelectedVehicle } = useVehicle();
  const [year, setYear] = useState<string>(selectedVehicle?.year.toString() || '');
  const [make, setMake] = useState<string>(selectedVehicle?.make || '');
  const [model, setModel] = useState<string>(selectedVehicle?.model || '');

  const handleSave = () => {
    if (year && make && model) {
      setSelectedVehicle({
        year: parseInt(year),
        make,
        model,
      });
    }
  };

  const availableModels = make ? VEHICLE_DATA.models[make as keyof typeof VEHICLE_DATA.models] : [];

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-xl border-t-4 border-t-primary">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row items-end gap-4">
          <div className="flex-1 w-full space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Year</label>
            <Select value={year} onValueChange={setYear}>
              <SelectTrigger>
                <SelectValue placeholder="Select Year" />
              </SelectTrigger>
              <SelectContent>
                {VEHICLE_DATA.years.map((y) => (
                  <SelectItem key={y} value={y.toString()}>{y}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 w-full space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Make</label>
            <Select value={make} onValueChange={(val) => { setMake(val); setModel(''); }}>
              <SelectTrigger>
                <SelectValue placeholder="Select Make" />
              </SelectTrigger>
              <SelectContent>
                {VEHICLE_DATA.makes.map((m) => (
                  <SelectItem key={m} value={m}>{m}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1 w-full space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Model</label>
            <Select value={model} onValueChange={setModel} disabled={!make}>
              <SelectTrigger>
                <SelectValue placeholder="Select Model" />
              </SelectTrigger>
              <SelectContent>
                {availableModels.map((m) => (
                  <SelectItem key={m} value={m}>{m}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button 
            className="w-full md:w-auto px-8 h-10 font-bold" 
            onClick={handleSave}
            disabled={!year || !make || !model}
          >
            <Car className="mr-2 h-4 w-4" />
            Go to My Garage
          </Button>
        </div>
        
        {selectedVehicle && (
          <div className="mt-4 flex items-center justify-between p-3 bg-primary/5 rounded-lg border border-primary/10">
            <p className="text-sm font-medium">
              Currently shopping for: <span className="font-bold text-primary">{selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}</span>
            </p>
            <Button variant="ghost" size="sm" onClick={() => setSelectedVehicle(null)} className="text-xs">
              Clear
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
