import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Upload, ThumbsUp, Flag, Eye, Check, Clock, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { formatTimeAgo } from "@/lib/utils";
import { apiRequest } from "@/lib/queryClient";
import type { PhotoWithUser } from "@shared/schema";

interface PhotoGalleryProps {
  monumentId: number;
}

export default function PhotoGallery({ monumentId }: PhotoGalleryProps) {
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    filename: "",
    caption: "",
  });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: photos = [], isLoading } = useQuery<PhotoWithUser[]>({
    queryKey: ["/api/monuments", monumentId, "photos"],
    queryFn: async () => {
      const response = await fetch(`/api/monuments/${monumentId}/photos`);
      if (!response.ok) throw new Error("Failed to fetch photos");
      return response.json();
    },
  });

  const uploadPhotoMutation = useMutation({
    mutationFn: async (photoData: typeof uploadForm) => {
      return apiRequest("POST", "/api/photos", {
        ...photoData,
        monumentId,
        uploadedBy: 2, // Assuming logged in user ID
        isVerified: false,
        isApproved: false,
        verificationCount: 0,
        reportCount: 0,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/monuments", monumentId, "photos"] });
      setIsUploadDialogOpen(false);
      setUploadForm({ filename: "", caption: "" });
      toast({
        title: "Photo uploaded successfully",
        description: "Your photo is pending approval and will be visible once verified.",
      });
    },
    onError: () => {
      toast({
        title: "Upload failed",
        description: "Failed to upload photo. Please try again.",
        variant: "destructive",
      });
    },
  });

  const verifyPhotoMutation = useMutation({
    mutationFn: async ({ photoId, isCorrect }: { photoId: number; isCorrect: boolean }) => {
      return apiRequest("POST", `/api/photos/${photoId}/verify`, {
        userId: 2, // Assuming logged in user ID
        isCorrect,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/monuments", monumentId, "photos"] });
      toast({
        title: "Photo verified",
        description: "Thank you for helping verify this photo!",
      });
    },
  });

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadForm.filename.trim()) {
      toast({
        title: "Please provide a filename",
        variant: "destructive",
      });
      return;
    }
    uploadPhotoMutation.mutate(uploadForm);
  };

  const getPhotoImage = (filename: string) => {
    // In a real implementation, this would return the actual photo URL
    // For now, using placeholder images based on filename patterns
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
      <div className="masonry-grid">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="masonry-item">
            <div className="bg-white rounded-xl overflow-hidden heritage-shadow">
              <Skeleton className="h-64 w-full" />
              <div className="p-4 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (photos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="bg-white rounded-2xl p-8 heritage-shadow max-w-md mx-auto">
          <Upload className="w-16 h-16 text-heritage-brass mx-auto mb-4 opacity-50" />
          <h3 className="font-playfair text-xl font-semibold text-heritage-deep mb-2">
            No photos yet
          </h3>
          <p className="text-heritage-brown mb-6">
            Be the first to share a photo of this monument with the community.
          </p>
          <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-heritage-teal text-white hover:bg-heritage-deep">
                <Upload className="w-4 h-4 mr-2" />
                Upload First Photo
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="font-playfair text-heritage-deep">Upload Photo</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleUploadSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-heritage-brown mb-2">
                    Photo Filename
                  </label>
                  <Input
                    value={uploadForm.filename}
                    onChange={(e) => setUploadForm({ ...uploadForm, filename: e.target.value })}
                    placeholder="e.g., red_fort_main_gate.jpg"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-heritage-brown mb-2">
                    Caption (Optional)
                  </label>
                  <Textarea
                    value={uploadForm.caption}
                    onChange={(e) => setUploadForm({ ...uploadForm, caption: e.target.value })}
                    placeholder="Describe what's shown in this photo..."
                    rows={3}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-heritage-teal text-white hover:bg-heritage-deep"
                  disabled={uploadPhotoMutation.isPending}
                >
                  {uploadPhotoMutation.isPending ? "Uploading..." : "Upload Photo"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="masonry-grid">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            className="masonry-item"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="bg-white rounded-xl overflow-hidden heritage-shadow group hover:shadow-lg transition-all duration-300">
              <div className="relative">
                <div 
                  className="h-64 bg-cover bg-center cursor-pointer"
                  style={{ backgroundImage: `url('${getPhotoImage(photo.filename)}')` }}
                />
                
                {/* Status Badge */}
                <div className="absolute top-2 right-2">
                  {photo.isVerified ? (
                    <Badge className="bg-green-500 text-white">
                      <Check className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  ) : (
                    <Badge className="bg-yellow-500 text-white">
                      <Clock className="w-3 h-3 mr-1" />
                      Pending
                    </Badge>
                  )}
                </div>

                {/* Hover overlay with actions */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="bg-white/90 text-heritage-deep hover:bg-white mr-2"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-heritage-brown">
                    Uploaded by <span className="font-medium">{photo.uploader.username}</span>
                  </p>
                  <span className="text-xs text-heritage-brown">
                    {formatTimeAgo(photo.uploadedAt)}
                  </span>
                </div>
                
                {photo.caption && (
                  <p className="text-sm text-heritage-deep mb-3 line-clamp-2">
                    {photo.caption}
                  </p>
                )}
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-heritage-teal hover:text-heritage-deep p-0 h-auto"
                      onClick={() => verifyPhotoMutation.mutate({ photoId: photo.id, isCorrect: true })}
                      disabled={verifyPhotoMutation.isPending}
                    >
                      <ThumbsUp className="w-4 h-4 mr-1" />
                      {photo.verificationCount}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-heritage-brass hover:text-heritage-deep p-0 h-auto"
                    >
                      <Flag className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Upload Button */}
      <div className="mt-8 text-center">
        <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-heritage-teal text-white hover:bg-heritage-deep">
              <Upload className="w-4 h-4 mr-2" />
              Add Your Photo
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="font-playfair text-heritage-deep">Upload Photo</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-heritage-brown mb-2">
                  Photo Filename
                </label>
                <Input
                  value={uploadForm.filename}
                  onChange={(e) => setUploadForm({ ...uploadForm, filename: e.target.value })}
                  placeholder="e.g., red_fort_main_gate.jpg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-heritage-brown mb-2">
                  Caption (Optional)
                </label>
                <Textarea
                  value={uploadForm.caption}
                  onChange={(e) => setUploadForm({ ...uploadForm, caption: e.target.value })}
                  placeholder="Describe what's shown in this photo..."
                  rows={3}
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-heritage-teal text-white hover:bg-heritage-deep"
                disabled={uploadPhotoMutation.isPending}
              >
                {uploadPhotoMutation.isPending ? "Uploading..." : "Upload Photo"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
