import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2, Save, X, Book, Scroll, FileText, Archive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Monument, Source, InsertSource } from "@shared/schema";

export default function SourceManagement() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingSource, setEditingSource] = useState<Source | null>(null);
  const [selectedMonument, setSelectedMonument] = useState<number | null>(null);
  const [formData, setFormData] = useState<InsertSource>({
    monumentId: 0,
    title: "",
    author: "",
    volume: "",
    page: "",
    year: "",
    urduText: "",
    englishTranslation: "",
    sourceType: "book",
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch monuments for dropdown
  const { data: monuments = [] } = useQuery<Monument[]>({
    queryKey: ["/api/monuments"],
    queryFn: async () => {
      const response = await fetch("/api/monuments");
      if (!response.ok) throw new Error("Failed to fetch monuments");
      return response.json();
    },
  });

  // Fetch sources for selected monument
  const { data: sources = [], isLoading } = useQuery<Source[]>({
    queryKey: ["/api/monuments", selectedMonument, "sources"],
    queryFn: async () => {
      if (!selectedMonument) return [];
      const response = await fetch(`/api/monuments/${selectedMonument}/sources`);
      if (!response.ok) throw new Error("Failed to fetch sources");
      return response.json();
    },
    enabled: !!selectedMonument,
  });

  const createSourceMutation = useMutation({
    mutationFn: async (sourceData: InsertSource) => {
      return apiRequest("POST", "/api/sources", sourceData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/monuments", selectedMonument, "sources"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      resetForm();
      setIsAddDialogOpen(false);
      toast({
        title: "Source added successfully",
        description: "The historical source has been added to the monument.",
      });
    },
    onError: () => {
      toast({
        title: "Failed to add source",
        description: "Please check your input and try again.",
        variant: "destructive",
      });
    },
  });

  const updateSourceMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertSource> }) => {
      return apiRequest("PUT", `/api/sources/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/monuments", selectedMonument, "sources"] });
      setEditingSource(null);
      toast({
        title: "Source updated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Failed to update source",
        variant: "destructive",
      });
    },
  });

  const deleteSourceMutation = useMutation({
    mutationFn: async (id: number) => {
      return apiRequest("DELETE", `/api/sources/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/monuments", selectedMonument, "sources"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({
        title: "Source deleted successfully",
      });
    },
    onError: () => {
      toast({
        title: "Failed to delete source",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setFormData({
      monumentId: selectedMonument || 0,
      title: "",
      author: "",
      volume: "",
      page: "",
      year: "",
      urduText: "",
      englishTranslation: "",
      sourceType: "book",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMonument) {
      toast({
        title: "Please select a monument",
        variant: "destructive",
      });
      return;
    }

    const sourceData = {
      ...formData,
      monumentId: selectedMonument,
    };

    createSourceMutation.mutate(sourceData);
  };

  const startEdit = (source: Source) => {
    setEditingSource(source);
  };

  const saveEdit = () => {
    if (!editingSource) return;
    updateSourceMutation.mutate({
      id: editingSource.id,
      data: editingSource,
    });
  };

  const getSourceIcon = (sourceType: string) => {
    switch (sourceType.toLowerCase()) {
      case 'book':
        return <Book className="w-4 h-4" />;
      case 'manuscript':
        return <Scroll className="w-4 h-4" />;
      case 'report':
        return <FileText className="w-4 h-4" />;
      case 'inscription':
        return <Archive className="w-4 h-4" />;
      default:
        return <Book className="w-4 h-4" />;
    }
  };

  const getSourceColor = (sourceType: string) => {
    switch (sourceType.toLowerCase()) {
      case 'book':
        return 'heritage-brass';
      case 'manuscript':
        return 'heritage-deep';
      case 'report':
        return 'heritage-teal';
      case 'inscription':
        return 'heritage-black';
      default:
        return 'heritage-brass';
    }
  };

  return (
    <div className="space-y-6">
      {/* Monument Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="font-playfair text-heritage-deep">Select Monument</CardTitle>
        </CardHeader>
        <CardContent>
          <Select 
            value={selectedMonument?.toString() || ""} 
            onValueChange={(value) => setSelectedMonument(parseInt(value))}
          >
            <SelectTrigger className="border-heritage-brass/30 focus:ring-heritage-teal">
              <SelectValue placeholder="Choose a monument to manage sources" />
            </SelectTrigger>
            <SelectContent>
              {monuments.map((monument) => (
                <SelectItem key={monument.id} value={monument.id.toString()}>
                  {monument.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {selectedMonument && (
        <>
          {/* Add Source Button */}
          <div className="flex justify-between items-center">
            <h2 className="font-playfair text-xl font-semibold text-heritage-deep">
              Historical Sources
            </h2>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-heritage-teal text-white hover:bg-heritage-deep">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Source
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="font-playfair text-heritage-deep">Add Historical Source</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-heritage-brown mb-2">
                        Source Title *
                      </label>
                      <Input
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="e.g., Asar-us-Sanadeed"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-heritage-brown mb-2">
                        Source Type
                      </label>
                      <Select 
                        value={formData.sourceType} 
                        onValueChange={(value) => setFormData({ ...formData, sourceType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="book">Book</SelectItem>
                          <SelectItem value="manuscript">Manuscript</SelectItem>
                          <SelectItem value="report">Report</SelectItem>
                          <SelectItem value="inscription">Inscription</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-heritage-brown mb-2">
                        Author
                      </label>
                      <Input
                        value={formData.author}
                        onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                        placeholder="e.g., Sir Syed Ahmad Khan"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-heritage-brown mb-2">
                        Volume/Chapter
                      </label>
                      <Input
                        value={formData.volume}
                        onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                        placeholder="e.g., Volume 1"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-heritage-brown mb-2">
                        Page
                      </label>
                      <Input
                        value={formData.page}
                        onChange={(e) => setFormData({ ...formData, page: e.target.value })}
                        placeholder="e.g., 23-45"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-heritage-brown mb-2">
                      Year
                    </label>
                    <Input
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      placeholder="e.g., 1847"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-heritage-brown mb-2">
                      Original Urdu Text
                    </label>
                    <Textarea
                      value={formData.urduText}
                      onChange={(e) => setFormData({ ...formData, urduText: e.target.value })}
                      placeholder="Enter original Urdu text here..."
                      className="font-urdu text-right"
                      dir="rtl"
                      rows={3}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-heritage-brown mb-2">
                      English Translation
                    </label>
                    <Textarea
                      value={formData.englishTranslation}
                      onChange={(e) => setFormData({ ...formData, englishTranslation: e.target.value })}
                      placeholder="Enter English translation here..."
                      rows={3}
                    />
                  </div>

                  <div className="flex space-x-4 pt-4">
                    <Button
                      type="submit"
                      className="bg-heritage-teal text-white hover:bg-heritage-deep"
                      disabled={createSourceMutation.isPending}
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {createSourceMutation.isPending ? "Adding..." : "Add Source"}
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => setIsAddDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Sources List */}
          <div className="space-y-4">
            {isLoading ? (
              <div className="text-center py-8">
                <div className="text-heritage-brown">Loading sources...</div>
              </div>
            ) : sources.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <Book className="w-16 h-16 text-heritage-brass mx-auto mb-4 opacity-50" />
                  <h3 className="font-playfair text-xl font-semibold text-heritage-deep mb-2">
                    No sources yet
                  </h3>
                  <p className="text-heritage-brown">
                    Add historical sources to document the heritage of this monument.
                  </p>
                </CardContent>
              </Card>
            ) : (
              sources.map((source, index) => (
                <motion.div
                  key={source.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card>
                    <CardContent className="p-6">
                      {editingSource?.id === source.id ? (
                        // Edit Mode
                        <div className="space-y-4">
                          <div className="grid md:grid-cols-2 gap-4">
                            <Input
                              value={editingSource.title}
                              onChange={(e) => setEditingSource({ ...editingSource, title: e.target.value })}
                              placeholder="Source title"
                            />
                            <Select 
                              value={editingSource.sourceType} 
                              onValueChange={(value) => setEditingSource({ ...editingSource, sourceType: value })}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="book">Book</SelectItem>
                                <SelectItem value="manuscript">Manuscript</SelectItem>
                                <SelectItem value="report">Report</SelectItem>
                                <SelectItem value="inscription">Inscription</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="grid md:grid-cols-3 gap-4">
                            <Input
                              value={editingSource.author || ""}
                              onChange={(e) => setEditingSource({ ...editingSource, author: e.target.value })}
                              placeholder="Author"
                            />
                            <Input
                              value={editingSource.volume || ""}
                              onChange={(e) => setEditingSource({ ...editingSource, volume: e.target.value })}
                              placeholder="Volume"
                            />
                            <Input
                              value={editingSource.page || ""}
                              onChange={(e) => setEditingSource({ ...editingSource, page: e.target.value })}
                              placeholder="Page"
                            />
                          </div>

                          <Textarea
                            value={editingSource.urduText || ""}
                            onChange={(e) => setEditingSource({ ...editingSource, urduText: e.target.value })}
                            placeholder="Urdu text"
                            className="font-urdu text-right"
                            dir="rtl"
                          />

                          <Textarea
                            value={editingSource.englishTranslation || ""}
                            onChange={(e) => setEditingSource({ ...editingSource, englishTranslation: e.target.value })}
                            placeholder="English translation"
                          />

                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              onClick={saveEdit}
                              disabled={updateSourceMutation.isPending}
                              className="bg-heritage-teal text-white hover:bg-heritage-deep"
                            >
                              <Save className="w-4 h-4 mr-1" />
                              Save
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setEditingSource(null)}
                            >
                              <X className="w-4 h-4 mr-1" />
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        // View Mode
                        <div>
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h4 className="font-medium text-heritage-deep flex items-center">
                                {getSourceIcon(source.sourceType)}
                                <span className="ml-2">{source.title}</span>
                              </h4>
                              <div className="text-sm text-heritage-brown mt-1">
                                {source.author && <span>{source.author}</span>}
                                {source.volume && <span>{source.author ? ', ' : ''}{source.volume}</span>}
                                {source.page && <span>, Page {source.page}</span>}
                                {source.year && <span> ({source.year})</span>}
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge 
                                variant="secondary" 
                                className={`bg-${getSourceColor(source.sourceType)}/10 text-${getSourceColor(source.sourceType)}`}
                              >
                                {source.sourceType}
                              </Badge>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => startEdit(source)}
                                className="text-heritage-teal hover:text-heritage-deep"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => deleteSourceMutation.mutate(source.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                          {(source.urduText || source.englishTranslation) && (
                            <div className="bg-parchment rounded-lg p-4">
                              {source.urduText && (
                                <div className="mb-3">
                                  <p className="urdu-text text-heritage-brown text-lg leading-loose" dir="rtl">
                                    {source.urduText}
                                  </p>
                                </div>
                              )}
                              
                              {source.englishTranslation && (
                                <div className={source.urduText ? "border-t pt-3" : ""}>
                                  <p className="text-sm text-heritage-brown italic leading-relaxed">
                                    {source.urduText ? '"' : ''}{source.englishTranslation}{source.urduText ? '"' : ''}
                                  </p>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}