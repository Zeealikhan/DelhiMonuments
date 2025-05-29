import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { InsertMonument } from "@shared/schema";

export default function MonumentForm() {
  const [formData, setFormData] = useState<InsertMonument>({
    name: "",
    alternateNames: [],
    description: "",
    location: "",
    coordinates: "",
    builtYear: "",
    builder: "",
    era: "",
    region: "",
    category: "",
    isUnescoSite: false,
    visitingHours: "",
    entryFee: "",
    address: "",
  });

  const [alternateNameInput, setAlternateNameInput] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createMonumentMutation = useMutation({
    mutationFn: async (monumentData: InsertMonument) => {
      return apiRequest("POST", "/api/monuments", monumentData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/monuments"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({
        title: "Monument created successfully",
        description: "The new monument has been added to the database.",
      });
      resetForm();
    },
    onError: (error: any) => {
      toast({
        title: "Failed to create monument",
        description: error.message || "Please check your input and try again.",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setFormData({
      name: "",
      alternateNames: [],
      description: "",
      location: "",
      coordinates: "",
      builtYear: "",
      builder: "",
      era: "",
      region: "",
      category: "",
      isUnescoSite: false,
      visitingHours: "",
      entryFee: "",
      address: "",
    });
    setAlternateNameInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast({
        title: "Monument name is required",
        variant: "destructive",
      });
      return;
    }

    if (!formData.description.trim()) {
      toast({
        title: "Description is required",
        variant: "destructive",
      });
      return;
    }

    createMonumentMutation.mutate(formData);
  };

  const addAlternateName = () => {
    if (alternateNameInput.trim()) {
      setFormData({
        ...formData,
        alternateNames: [...(formData.alternateNames || []), alternateNameInput.trim()],
      });
      setAlternateNameInput("");
    }
  };

  const removeAlternateName = (index: number) => {
    setFormData({
      ...formData,
      alternateNames: formData.alternateNames?.filter((_, i) => i !== index) || [],
    });
  };

  const updateField = (field: keyof InsertMonument, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Basic Information */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-heritage-brown mb-2">
            Monument Name *
          </label>
          <Input
            value={formData.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="e.g., Red Fort (Lal Qila)"
            required
            className="border-heritage-brass/30 focus:ring-heritage-teal"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-heritage-brown mb-2">
            Location *
          </label>
          <Input
            value={formData.location}
            onChange={(e) => updateField("location", e.target.value)}
            placeholder="e.g., Old Delhi"
            required
            className="border-heritage-brass/30 focus:ring-heritage-teal"
          />
        </div>
      </div>

      {/* Alternate Names */}
      <div>
        <label className="block text-sm font-medium text-heritage-brown mb-2">
          Alternate Names
        </label>
        <div className="flex space-x-2 mb-2">
          <Input
            value={alternateNameInput}
            onChange={(e) => setAlternateNameInput(e.target.value)}
            placeholder="Add alternate name"
            onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addAlternateName())}
            className="border-heritage-brass/30 focus:ring-heritage-teal"
          />
          <Button type="button" onClick={addAlternateName} variant="outline">
            Add
          </Button>
        </div>
        {formData.alternateNames && formData.alternateNames.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {formData.alternateNames.map((name, index) => (
              <span
                key={index}
                className="inline-flex items-center bg-heritage-brass/10 text-heritage-brass px-2 py-1 rounded-full text-sm"
              >
                {name}
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="ml-1 h-auto p-0 text-heritage-brass hover:text-heritage-deep"
                  onClick={() => removeAlternateName(index)}
                >
                  <X className="w-3 h-3" />
                </Button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-heritage-brown mb-2">
          Description *
        </label>
        <Textarea
          value={formData.description}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Provide a detailed description of the monument..."
          rows={4}
          required
          className="border-heritage-brass/30 focus:ring-heritage-teal"
        />
      </div>

      {/* Historical Information */}
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-heritage-brown mb-2">Era</label>
          <Select value={formData.era} onValueChange={(value) => updateField("era", value)}>
            <SelectTrigger className="border-heritage-brass/30 focus:ring-heritage-teal">
              <SelectValue placeholder="Select era" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Delhi Sultanate">Delhi Sultanate</SelectItem>
              <SelectItem value="Mughal Empire">Mughal Empire</SelectItem>
              <SelectItem value="British Raj">British Raj</SelectItem>
              <SelectItem value="Post-Independence">Post-Independence</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="block text-sm font-medium text-heritage-brown mb-2">Region</label>
          <Select value={formData.region} onValueChange={(value) => updateField("region", value)}>
            <SelectTrigger className="border-heritage-brass/30 focus:ring-heritage-teal">
              <SelectValue placeholder="Select region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Shahjahanabad">Shahjahanabad</SelectItem>
              <SelectItem value="Tughlaqabad">Tughlaqabad</SelectItem>
              <SelectItem value="Jahanpanah">Jahanpanah</SelectItem>
              <SelectItem value="British Delhi">British Delhi</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="block text-sm font-medium text-heritage-brown mb-2">Category</label>
          <Select value={formData.category} onValueChange={(value) => updateField("category", value)}>
            <SelectTrigger className="border-heritage-brass/30 focus:ring-heritage-teal">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Fortress">Fortress</SelectItem>
              <SelectItem value="Tomb">Tomb</SelectItem>
              <SelectItem value="Mosque">Mosque</SelectItem>
              <SelectItem value="Minaret">Minaret</SelectItem>
              <SelectItem value="Palace">Palace</SelectItem>
              <SelectItem value="Gate">Gate</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Builder and Year */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-heritage-brown mb-2">Builder</label>
          <Input
            value={formData.builder || ""}
            onChange={(e) => updateField("builder", e.target.value)}
            placeholder="e.g., Emperor Shah Jahan"
            className="border-heritage-brass/30 focus:ring-heritage-teal"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-heritage-brown mb-2">Built Year</label>
          <Input
            value={formData.builtYear || ""}
            onChange={(e) => updateField("builtYear", e.target.value)}
            placeholder="e.g., 1638-1648 CE"
            className="border-heritage-brass/30 focus:ring-heritage-teal"
          />
        </div>
      </div>

      {/* Location Details */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-heritage-brown mb-2">Address</label>
          <Textarea
            value={formData.address || ""}
            onChange={(e) => updateField("address", e.target.value)}
            placeholder="Full address for visitors"
            rows={2}
            className="border-heritage-brass/30 focus:ring-heritage-teal"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-heritage-brown mb-2">
            Coordinates (Lat, Lng)
          </label>
          <Input
            value={formData.coordinates || ""}
            onChange={(e) => updateField("coordinates", e.target.value)}
            placeholder="e.g., 28.6562,77.2410"
            className="border-heritage-brass/30 focus:ring-heritage-teal"
          />
        </div>
      </div>

      {/* Visitor Information */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-heritage-brown mb-2">Visiting Hours</label>
          <Input
            value={formData.visitingHours || ""}
            onChange={(e) => updateField("visitingHours", e.target.value)}
            placeholder="e.g., 9:30 AM - 4:30 PM (Closed Mondays)"
            className="border-heritage-brass/30 focus:ring-heritage-teal"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-heritage-brown mb-2">Entry Fee</label>
          <Input
            value={formData.entryFee || ""}
            onChange={(e) => updateField("entryFee", e.target.value)}
            placeholder="e.g., ₹30 (Indians), ₹500 (Foreigners)"
            className="border-heritage-brass/30 focus:ring-heritage-teal"
          />
        </div>
      </div>

      {/* UNESCO Site */}
      <div className="flex items-center space-x-2">
        <Checkbox
          id="unesco"
          checked={formData.isUnescoSite}
          onCheckedChange={(checked) => updateField("isUnescoSite", checked)}
        />
        <label htmlFor="unesco" className="text-sm text-heritage-brown cursor-pointer">
          UNESCO World Heritage Site
        </label>
      </div>

      {/* Submit Buttons */}
      <div className="flex space-x-4 pt-6">
        <Button
          type="submit"
          className="bg-heritage-teal text-white hover:bg-heritage-deep"
          disabled={createMonumentMutation.isPending}
        >
          <Save className="w-4 h-4 mr-2" />
          {createMonumentMutation.isPending ? "Creating..." : "Create Monument"}
        </Button>
        
        <Button type="button" variant="outline" onClick={resetForm}>
          Reset Form
        </Button>
      </div>
    </motion.form>
  );
}
