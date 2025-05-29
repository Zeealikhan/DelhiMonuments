import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import SearchFilters from "@/components/monument/search-filters";
import MonumentCard from "@/components/monument/monument-card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Monument } from "@shared/schema";

export default function Monuments() {
  const [filters, setFilters] = useState({
    search: "",
    region: "",
    era: "",
    category: "",
    hasPhotos: false,
  });

  const { data: monuments, isLoading } = useQuery<Monument[]>({
    queryKey: ["/api/monuments", filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value.toString());
      });
      
      const response = await fetch(`/api/monuments?${params}`);
      if (!response.ok) throw new Error("Failed to fetch monuments");
      return response.json();
    },
  });

  return (
    <div className="min-h-screen parchment-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-heritage-deep mb-4">
            Delhi's Monuments
          </h1>
          <p className="text-xl text-heritage-brown max-w-3xl mx-auto">
            Discover the architectural heritage of Delhi through our comprehensive collection 
            of monuments, each with detailed historical sources and community contributions.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <SearchFilters filters={filters} onFiltersChange={setFilters} />

        {/* Results */}
        <div className="mt-8">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="bg-white rounded-2xl overflow-hidden heritage-shadow">
                  <Skeleton className="h-48 w-full" />
                  <div className="p-6 space-y-4">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : monuments && monuments.length > 0 ? (
            <motion.div 
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              {monuments.map((monument, index) => (
                <motion.div
                  key={monument.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <MonumentCard monument={monument} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              className="text-center py-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="bg-white rounded-2xl p-12 heritage-shadow max-w-md mx-auto">
                <h3 className="font-playfair text-2xl font-semibold text-heritage-deep mb-4">
                  No monuments found
                </h3>
                <p className="text-heritage-brown mb-6">
                  Try adjusting your search criteria or clearing the filters to see more results.
                </p>
                <button
                  onClick={() => setFilters({
                    search: "",
                    region: "",
                    era: "",
                    category: "",
                    hasPhotos: false,
                  })}
                  className="bg-heritage-teal text-white px-6 py-2 rounded-lg hover:bg-heritage-deep transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Results count */}
        {monuments && (
          <motion.div 
            className="mt-8 text-center text-heritage-brown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Showing {monuments.length} monument{monuments.length !== 1 ? 's' : ''}
          </motion.div>
        )}
      </div>
    </div>
  );
}
