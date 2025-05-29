import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { MapPin, Plus, Minus, Eye, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import InteractiveMap from "@/components/map/interactive-map";
import type { Monument } from "@shared/schema";

export default function Map() {
  const [selectedEra, setSelectedEra] = useState<string>("all");
  const [showOnlyWithPhotos, setShowOnlyWithPhotos] = useState(false);

  const { data: monuments = [], isLoading } = useQuery<Monument[]>({
    queryKey: ["/api/monuments"],
    queryFn: async () => {
      const response = await fetch("/api/monuments");
      if (!response.ok) throw new Error("Failed to fetch monuments");
      return response.json();
    },
  });

  const filteredMonuments = monuments.filter(monument => {
    if (selectedEra !== "all" && monument.era !== selectedEra) {
      return false;
    }
    // For showOnlyWithPhotos, we would need to check if monument has photos
    // For now, we'll assume all monuments have photos in our sample data
    return true;
  });

  const eras = [
    { value: "all", label: "All Monuments", color: "heritage-teal" },
    { value: "Mughal Empire", label: "Mughal Era", color: "heritage-teal" },
    { value: "Delhi Sultanate", label: "Delhi Sultanate", color: "heritage-brass" },
    { value: "British Raj", label: "British Era", color: "heritage-deep" },
  ];

  return (
    <div className="min-h-screen bg-heritage-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-4">
            Explore Delhi's Heritage Map
          </h1>
          <p className="text-xl text-heritage-brass max-w-3xl mx-auto">
            Navigate through centuries of history with our interactive vintage-style map featuring 
            clickable monuments, historical regions, and detailed location information.
          </p>
        </motion.div>

        {/* Map Container */}
        <motion.div 
          className="bg-white rounded-2xl p-6 heritage-shadow"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Map Placeholder - Interactive map would go here */}
          <div className="relative">
            <InteractiveMap monuments={filteredMonuments} isLoading={isLoading} />
            
            {/* Map Controls */}
            <div className="absolute top-4 left-4 bg-white rounded-lg p-2 heritage-shadow">
              <div className="flex flex-col space-y-2">
                <Button variant="ghost" size="sm" className="p-2">
                  <Plus className="w-4 h-4 text-heritage-deep" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2">
                  <Minus className="w-4 h-4 text-heritage-deep" />
                </Button>
              </div>
            </div>

            {/* Map Legend */}
            <div className="absolute top-4 right-4 bg-white rounded-lg p-4 heritage-shadow">
              <h4 className="font-medium text-heritage-deep mb-3 flex items-center">
                <Filter className="w-4 h-4 mr-2" />
                Legend
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-heritage-teal rounded-full mr-2"></div>
                  <span>Mughal Monuments</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-heritage-brass rounded-full mr-2"></div>
                  <span>Delhi Sultanate</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-heritage-deep rounded-full mr-2"></div>
                  <span>British Era</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map Filters */}
          <div className="mt-6 flex flex-wrap gap-3">
            {eras.map((era) => (
              <button
                key={era.value}
                onClick={() => setSelectedEra(era.value)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedEra === era.value
                    ? `bg-${era.color} text-white`
                    : `bg-white border border-${era.color} text-${era.color} hover:bg-${era.color} hover:text-white`
                }`}
              >
                {era.value === "all" ? (
                  <Eye className="w-4 h-4 mr-2 inline" />
                ) : (
                  <MapPin className="w-4 h-4 mr-2 inline" />
                )}
                {era.label}
              </button>
            ))}
            
            <button
              onClick={() => setShowOnlyWithPhotos(!showOnlyWithPhotos)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                showOnlyWithPhotos
                  ? "bg-heritage-brass text-white"
                  : "bg-white border border-heritage-brass text-heritage-brass hover:bg-heritage-brass hover:text-white"
              }`}
            >
              📷 With Photos
            </button>
          </div>

          {/* Stats */}
          <motion.div 
            className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <div className="text-center p-4 bg-heritage-teal/10 rounded-lg">
              <div className="text-2xl font-bold text-heritage-teal">{filteredMonuments.length}</div>
              <div className="text-sm text-heritage-brown">Monuments Shown</div>
            </div>
            <div className="text-center p-4 bg-heritage-brass/10 rounded-lg">
              <div className="text-2xl font-bold text-heritage-brass">
                {monuments.filter(m => m.era === "Delhi Sultanate").length}
              </div>
              <div className="text-sm text-heritage-brown">Sultanate Era</div>
            </div>
            <div className="text-center p-4 bg-heritage-teal/10 rounded-lg">
              <div className="text-2xl font-bold text-heritage-teal">
                {monuments.filter(m => m.era === "Mughal Empire").length}
              </div>
              <div className="text-sm text-heritage-brown">Mughal Era</div>
            </div>
            <div className="text-center p-4 bg-heritage-deep/10 rounded-lg">
              <div className="text-2xl font-bold text-heritage-deep">
                {monuments.filter(m => m.isUnescoSite).length}
              </div>
              <div className="text-sm text-heritage-brown">UNESCO Sites</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Featured Monuments List */}
        <motion.div 
          className="mt-8 bg-white rounded-2xl p-6 heritage-shadow"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="font-playfair text-2xl font-semibold text-heritage-deep mb-6">
            Featured Monuments on Map
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMonuments.slice(0, 6).map((monument) => (
              <div 
                key={monument.id}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div 
                  className={`w-3 h-3 rounded-full ${
                    monument.era === "Mughal Empire" ? "bg-heritage-teal" :
                    monument.era === "Delhi Sultanate" ? "bg-heritage-brass" :
                    "bg-heritage-deep"
                  }`}
                />
                <div className="flex-1">
                  <h4 className="font-medium text-heritage-deep">{monument.name}</h4>
                  <p className="text-sm text-heritage-brown">{monument.location}</p>
                </div>
                {monument.isUnescoSite && (
                  <Badge variant="secondary" className="text-xs">UNESCO</Badge>
                )}
              </div>
            ))}
          </div>
          
          {filteredMonuments.length > 6 && (
            <div className="text-center mt-6">
              <p className="text-heritage-brown">
                + {filteredMonuments.length - 6} more monuments on the map
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
