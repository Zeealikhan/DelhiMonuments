import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Loader2, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getEraColor, getCategoryIcon } from "@/lib/utils";
import { Link } from "wouter";
import type { Monument } from "@shared/schema";

interface InteractiveMapProps {
  monuments: Monument[];
  isLoading: boolean;
}

export default function InteractiveMap({ monuments, isLoading }: InteractiveMapProps) {
  const [selectedMonument, setSelectedMonument] = useState<Monument | null>(null);

  const getMapImage = () => {
    return "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600";
  };

  const getMonumentPosition = (monumentName: string): { top: string; left: string } => {
    // Simulated positions for monuments on the map
    const positions: Record<string, { top: string; left: string }> = {
      "Red Fort (Lal Qila)": { top: "35%", left: "55%" },
      "Humayun's Tomb": { top: "65%", left: "70%" },
      "Qutub Minar": { top: "75%", left: "35%" },
    };
    
    return positions[monumentName] || { top: "50%", left: "50%" };
  };

  if (isLoading) {
    return (
      <div className="h-96 bg-gray-100 rounded-xl flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-heritage-teal animate-spin mx-auto mb-2" />
          <p className="text-heritage-brown">Loading interactive map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Map Background */}
      <div 
        className="h-96 bg-cover bg-center rounded-xl relative overflow-hidden"
        style={{ backgroundImage: `url('${getMapImage()}')` }}
      >
        <div className="absolute inset-0 bg-heritage-deep/10 rounded-xl" />
        
        {/* Monument Markers */}
        {monuments.map((monument) => {
          const position = getMonumentPosition(monument.name);
          const eraColor = getEraColor(monument.era);
          
          return (
            <motion.button
              key={monument.id}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 bg-${eraColor} text-white p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300 z-10`}
              style={{ top: position.top, left: position.left }}
              onClick={() => setSelectedMonument(monument)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ 
                type: "spring", 
                stiffness: 300, 
                delay: monuments.indexOf(monument) * 0.1 
              }}
            >
              <MapPin className="w-5 h-5" />
              
              {/* Monument Label */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 pointer-events-none">
                <div className={`bg-${eraColor} text-white px-2 py-1 rounded text-xs whitespace-nowrap`}>
                  {monument.name.length > 20 ? monument.name.substring(0, 20) + '...' : monument.name}
                </div>
              </div>
            </motion.button>
          );
        })}

        {/* Map Center Overlay (when no monuments selected) */}
        {!selectedMonument && monuments.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-heritage-deep bg-white/90 rounded-lg p-6 max-w-sm">
              <MapPin className="w-12 h-12 text-heritage-teal mx-auto mb-4" />
              <h3 className="font-playfair text-xl font-semibold mb-2">Interactive Heritage Map</h3>
              <p className="text-sm text-heritage-brown mb-4">
                No monuments found with current filters. Adjust your search criteria to explore Delhi's heritage.
              </p>
            </div>
          </div>
        )}

        {/* Map Center Overlay (with monuments) */}
        {!selectedMonument && monuments.length > 0 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center text-heritage-deep bg-white/90 rounded-lg p-6 max-w-sm">
              <MapPin className="w-12 h-12 text-heritage-teal mx-auto mb-4" />
              <h3 className="font-playfair text-xl font-semibold mb-2">Delhi Heritage Map</h3>
              <p className="text-sm text-heritage-brown mb-4">
                Click on markers to explore monuments and their stories
              </p>
              <Badge variant="secondary" className="bg-heritage-teal/10 text-heritage-teal">
                {monuments.length} monuments shown
              </Badge>
            </div>
          </div>
        )}
      </div>

      {/* Monument Info Panel */}
      {selectedMonument && (
        <motion.div
          className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 heritage-shadow max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-playfair text-lg font-semibold text-heritage-deep">
                {selectedMonument.name}
              </h4>
              <div className="flex items-center space-x-2 mt-1">
                <Badge 
                  variant="secondary" 
                  className={`bg-${getEraColor(selectedMonument.era)}/10 text-${getEraColor(selectedMonument.era)} text-xs`}
                >
                  {selectedMonument.era}
                </Badge>
                <span className="text-heritage-brown text-sm">
                  {getCategoryIcon(selectedMonument.category)} {selectedMonument.category}
                </span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedMonument(null)}
              className="text-heritage-brown hover:text-heritage-deep"
            >
              ×
            </Button>
          </div>
          
          <p className="text-heritage-brown text-sm mb-4 line-clamp-2">
            {selectedMonument.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="text-sm text-heritage-brown">
              <MapPin className="w-4 h-4 inline mr-1" />
              {selectedMonument.location}
            </div>
            <div className="flex space-x-2">
              {selectedMonument.coordinates && (
                <Button variant="outline" size="sm">
                  <Navigation className="w-4 h-4 mr-1" />
                  Directions
                </Button>
              )}
              <Link href={`/monuments/${selectedMonument.id}`}>
                <Button size="sm" className="bg-heritage-teal text-white hover:bg-heritage-deep">
                  View Details
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
