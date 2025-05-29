import { Link } from "wouter";
import { motion } from "framer-motion";
import { Calendar, User, MapPin, Camera, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Monument } from "@shared/schema";

interface MonumentCardProps {
  monument: Monument;
}

export default function MonumentCard({ monument }: MonumentCardProps) {
  const getImageForMonument = (monumentName: string) => {
    if (monumentName.toLowerCase().includes("red fort")) {
      return "https://images.unsplash.com/photo-1587135941948-670b381f08ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600";
    } else if (monumentName.toLowerCase().includes("humayun")) {
      return "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600";
    } else if (monumentName.toLowerCase().includes("qutub")) {
      return "https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600";
    }
    return "https://images.unsplash.com/photo-1586500036706-41963de24d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600";
  };

  return (
    <motion.div 
      className="bg-white rounded-2xl overflow-hidden heritage-shadow hover:shadow-lg transition-all duration-300 group"
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="relative">
        <div 
          className="h-48 bg-cover bg-center"
          style={{ backgroundImage: `url('${getImageForMonument(monument.name)}')` }}
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4">
          {monument.isUnescoSite && (
            <Badge className="bg-heritage-teal text-white">
              UNESCO World Heritage
            </Badge>
          )}
        </div>
        
        {/* Heart Button */}
        <div className="absolute top-4 right-4">
          <Button 
            variant="ghost" 
            size="sm" 
            className="bg-white/90 text-heritage-deep hover:bg-white p-2 h-auto"
          >
            <Heart className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-playfair text-xl font-semibold text-heritage-deep group-hover:text-heritage-teal transition-colors">
            {monument.name}
          </h3>
          <div className="flex items-center text-sm text-heritage-brass">
            <Camera className="w-4 h-4 mr-1" />
            <span>0</span> {/* This would come from photo count */}
          </div>
        </div>
        
        {/* Description */}
        <p className="text-heritage-brown mb-4 leading-relaxed line-clamp-3">
          {monument.description.length > 150 
            ? `${monument.description.substring(0, 150)}...`
            : monument.description
          }
        </p>
        
        {/* Details */}
        <div className="space-y-2 mb-4">
          {monument.builtYear && (
            <div className="flex items-center text-sm text-heritage-brown">
              <Calendar className="w-4 h-4 mr-2 flex-shrink-0" />
              <span>Built: {monument.builtYear}</span>
            </div>
          )}
          {monument.builder && (
            <div className="flex items-center text-sm text-heritage-brown">
              <User className="w-4 h-4 mr-2 flex-shrink-0" />
              <span>Builder: {monument.builder}</span>
            </div>
          )}
          <div className="flex items-center text-sm text-heritage-brown">
            <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
            <span>{monument.location}</span>
          </div>
        </div>
        
        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="bg-heritage-brass/10 text-heritage-brass text-xs">
              {monument.era === "Mughal Empire" ? "Mughal" : 
               monument.era === "Delhi Sultanate" ? "Sultanate" : 
               monument.era}
            </Badge>
            <Badge variant="secondary" className="bg-heritage-teal/10 text-heritage-teal text-xs">
              {monument.category}
            </Badge>
          </div>
          
          <Link href={`/monuments/${monument.id}`}>
            <Button variant="ghost" className="text-heritage-teal hover:text-heritage-deep font-medium p-0">
              View Details →
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
