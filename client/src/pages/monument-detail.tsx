import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowLeft, Share2, Bookmark, Calendar, User, MapPin, Clock, Ticket, Upload } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import PhotoGallery from "@/components/monument/photo-gallery";
import SourceReferences from "@/components/monument/source-references";
import type { MonumentWithSources } from "@shared/schema";

export default function MonumentDetail() {
  const { id } = useParams();
  const monumentId = parseInt(id || "0");

  const { data: monument, isLoading, error } = useQuery<MonumentWithSources>({
    queryKey: ["/api/monuments", monumentId],
    queryFn: async () => {
      const response = await fetch(`/api/monuments/${monumentId}`);
      if (!response.ok) {
        if (response.status === 404) throw new Error("Monument not found");
        throw new Error("Failed to fetch monument details");
      }
      return response.json();
    },
    enabled: !!monumentId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Skeleton className="h-8 w-32 mb-8" />
          <Skeleton className="h-96 w-full rounded-2xl mb-8" />
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
            <div className="space-y-6">
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !monument) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-heritage-deep mb-4">
            {error?.message || "Monument not found"}
          </h1>
          <Link href="/monuments">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Monuments
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const getImageForMonument = (monumentName: string) => {
    if (monumentName.toLowerCase().includes("red fort")) {
      return "https://images.unsplash.com/photo-1587135941948-670b381f08ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600";
    } else if (monumentName.toLowerCase().includes("humayun")) {
      return "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600";
    } else if (monumentName.toLowerCase().includes("qutub")) {
      return "https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600";
    }
    return "https://images.unsplash.com/photo-1586500036706-41963de24d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600";
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link href="/monuments">
            <Button variant="ghost" className="text-heritage-teal hover:text-heritage-deep">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Monuments
            </Button>
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Monument Header */}
            <motion.div 
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div 
                className="h-96 rounded-2xl bg-cover bg-center mb-6 heritage-shadow relative"
                style={{ backgroundImage: `url('${getImageForMonument(monument.name)}')` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl" />
                {monument.isUnescoSite && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-heritage-teal text-white px-3 py-1 rounded-full text-sm font-medium">
                      UNESCO World Heritage
                    </span>
                  </div>
                )}
              </div>
              
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="font-playfair text-3xl md:text-4xl font-bold text-heritage-deep mb-2">
                    {monument.name}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 text-heritage-brown">
                    {monument.builtYear && (
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {monument.builtYear}
                      </span>
                    )}
                    {monument.builder && (
                      <span className="flex items-center">
                        <User className="w-4 h-4 mr-2" />
                        {monument.builder}
                      </span>
                    )}
                    <span className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {monument.location}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Bookmark className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Historical Description */}
            <motion.div 
              className="bg-parchment rounded-2xl p-8 mb-8 heritage-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="font-playfair text-2xl font-semibold text-heritage-deep mb-6">
                Historical Description
              </h2>
              <div className="prose prose-lg max-w-none text-heritage-black leading-relaxed">
                <p>{monument.description}</p>
              </div>
            </motion.div>

            {/* Photo Gallery */}
            <motion.div 
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-playfair text-2xl font-semibold text-heritage-deep">
                  Photo Gallery
                </h2>
                <Button className="bg-heritage-teal text-white hover:bg-heritage-deep">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Photo
                </Button>
              </div>
              <PhotoGallery monumentId={monument.id} />
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Source References */}
            <motion.div 
              className="mb-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <SourceReferences sources={monument.sources} />
            </motion.div>

            {/* Location Info */}
            <motion.div 
              className="bg-white rounded-2xl p-6 heritage-shadow"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <h3 className="font-playfair text-xl font-semibold text-heritage-deep mb-4">
                Visitor Information
              </h3>
              
              <div className="space-y-4">
                {monument.address && (
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-heritage-teal mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-heritage-deep">Address</p>
                      <p className="text-heritage-brown text-sm">{monument.address}</p>
                    </div>
                  </div>
                )}
                
                {monument.visitingHours && (
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-heritage-brass mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-heritage-deep">Visiting Hours</p>
                      <p className="text-heritage-brown text-sm">{monument.visitingHours}</p>
                    </div>
                  </div>
                )}
                
                {monument.entryFee && (
                  <div className="flex items-start space-x-3">
                    <Ticket className="w-5 h-5 text-heritage-deep mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-heritage-deep">Entry Fee</p>
                      <p className="text-heritage-brown text-sm">{monument.entryFee}</p>
                    </div>
                  </div>
                )}
              </div>
              
              {monument.coordinates && (
                <Button className="w-full mt-6 bg-heritage-teal text-white hover:bg-heritage-deep">
                  <MapPin className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
