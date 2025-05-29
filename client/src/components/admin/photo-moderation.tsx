import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Check, X, Eye, Flag, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { formatTimeAgo } from "@/lib/utils";
import { apiRequest } from "@/lib/queryClient";
import type { PhotoWithUser } from "@shared/schema";

export default function PhotoModeration() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: pendingPhotos = [], isLoading } = useQuery<PhotoWithUser[]>({
    queryKey: ["/api/admin/photos/pending"],
    queryFn: async () => {
      const response = await fetch("/api/admin/photos/pending");
      if (!response.ok) throw new Error("Failed to fetch pending photos");
      return response.json();
    },
  });

  const moderatePhotoMutation = useMutation({
    mutationFn: async ({ photoId, action }: { photoId: number; action: "approve" | "reject" }) => {
      return apiRequest("PUT", `/api/photos/${photoId}`, {
        isApproved: action === "approve",
        isVerified: action === "approve",
      });
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/photos/pending"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({
        title: `Photo ${variables.action}d`,
        description: `The photo has been ${variables.action}d successfully.`,
      });
    },
    onError: () => {
      toast({
        title: "Moderation failed",
        description: "Failed to moderate photo. Please try again.",
        variant: "destructive",
      });
    },
  });

  const getPhotoImage = (filename: string) => {
    // In a real implementation, this would return the actual photo URL
    if (filename.toLowerCase().includes("red") || filename.toLowerCase().includes("fort")) {
      return "https://images.unsplash.com/photo-1587135941948-670b381f08ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400";
    } else if (filename.toLowerCase().includes("humayun") || filename.toLowerCase().includes("tomb")) {
      return "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400";
    } else if (filename.toLowerCase().includes("qutub") || filename.toLowerCase().includes("minar")) {
      return "https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400";
    }
    return "https://images.unsplash.com/photo-1586500036706-41963de24d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400";
  };

  if (isLoading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="bg-white rounded-xl overflow-hidden heritage-shadow">
            <Skeleton className="h-48 w-full" />
            <div className="p-4 space-y-3">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
              <div className="flex space-x-2">
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-8 w-20" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (pendingPhotos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="bg-white rounded-2xl p-8 heritage-shadow max-w-md mx-auto">
          <Check className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="font-playfair text-xl font-semibold text-heritage-deep mb-2">
            All caught up!
          </h3>
          <p className="text-heritage-brown">
            No photos are pending moderation at the moment. Great work keeping the platform clean!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
        <div className="flex items-center space-x-2">
          <Clock className="w-5 h-5 text-yellow-600" />
          <span className="font-medium text-yellow-800">
            {pendingPhotos.length} photo{pendingPhotos.length !== 1 ? 's' : ''} awaiting moderation
          </span>
        </div>
        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
          Pending Review
        </Badge>
      </div>

      {/* Photo Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pendingPhotos.map((photo, index) => (
          <motion.div
            key={photo.id}
            className="bg-white rounded-xl overflow-hidden heritage-shadow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            {/* Photo */}
            <div className="relative">
              <div 
                className="h-48 bg-cover bg-center"
                style={{ backgroundImage: `url('${getPhotoImage(photo.filename)}')` }}
              />
              
              {/* Status Badge */}
              <div className="absolute top-2 right-2">
                <Badge className="bg-yellow-500 text-white">
                  <Clock className="w-3 h-3 mr-1" />
                  Pending
                </Badge>
              </div>

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-white/90 text-heritage-deep hover:bg-white"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  View Full Size
                </Button>
              </div>
            </div>
            
            {/* Details */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-heritage-deep truncate">
                  {photo.filename}
                </h4>
                <span className="text-xs text-heritage-brown">
                  {formatTimeAgo(photo.uploadedAt)}
                </span>
              </div>
              
              <p className="text-sm text-heritage-brown mb-2">
                Uploaded by <span className="font-medium">{photo.uploader.username}</span>
              </p>
              
              {photo.caption && (
                <p className="text-sm text-heritage-deep mb-4 line-clamp-2">
                  {photo.caption}
                </p>
              )}
              
              {/* Moderation Actions */}
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  className="flex-1 bg-green-600 text-white hover:bg-green-700"
                  onClick={() => moderatePhotoMutation.mutate({ photoId: photo.id, action: "approve" })}
                  disabled={moderatePhotoMutation.isPending}
                >
                  <Check className="w-4 h-4 mr-1" />
                  Approve
                </Button>
                
                <Button
                  size="sm"
                  variant="destructive"
                  className="flex-1"
                  onClick={() => moderatePhotoMutation.mutate({ photoId: photo.id, action: "reject" })}
                  disabled={moderatePhotoMutation.isPending}
                >
                  <X className="w-4 h-4 mr-1" />
                  Reject
                </Button>
                
                <Button
                  size="sm"
                  variant="outline"
                  className="text-heritage-brass border-heritage-brass hover:bg-heritage-brass hover:text-white"
                >
                  <Flag className="w-4 h-4" />
                </Button>
              </div>
              
              {/* Additional Info */}
              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center justify-between text-xs text-heritage-brown">
                  <span>Verifications: {photo.verificationCount}</span>
                  <span>Reports: {photo.reportCount}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Moderation Guidelines */}
      <div className="mt-8 p-6 bg-heritage-teal/5 rounded-xl border border-heritage-teal/20">
        <h3 className="font-playfair text-lg font-semibold text-heritage-deep mb-4">
          Moderation Guidelines
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-heritage-brown">
          <div>
            <h4 className="font-medium text-heritage-deep mb-2">✅ Approve photos that:</h4>
            <ul className="space-y-1 ml-4">
              <li>• Show the correct monument clearly</li>
              <li>• Are of good quality and well-lit</li>
              <li>• Respect photography guidelines</li>
              <li>• Add value to the monument gallery</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-heritage-deep mb-2">❌ Reject photos that:</h4>
            <ul className="space-y-1 ml-4">
              <li>• Show wrong monuments or locations</li>
              <li>• Are blurry, dark, or poor quality</li>
              <li>• Contain inappropriate content</li>
              <li>• Violate copyright or privacy</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
