import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

interface SearchFiltersProps {
  filters: {
    search: string;
    region: string;
    era: string;
    category: string;
    hasPhotos: boolean;
  };
  onFiltersChange: (filters: any) => void;
}

export default function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  const updateFilter = (key: string, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearFilter = (key: string) => {
    if (key === "hasPhotos") {
      updateFilter(key, false);
    } else {
      updateFilter(key, "");
    }
  };

  const activeFilters = [
    filters.search && { key: "search", label: `Search: "${filters.search}"`, value: filters.search },
    filters.region && { key: "region", label: `Region: ${filters.region}`, value: filters.region },
    filters.era && { key: "era", label: `Era: ${filters.era}`, value: filters.era },
    filters.category && { key: "category", label: `Category: ${filters.category}`, value: filters.category },
    filters.hasPhotos && { key: "hasPhotos", label: "Has Photos", value: true },
  ].filter(Boolean);

  return (
    <section className="py-6 bg-white border-b border-heritage-brass/20">
      <div className="bg-parchment rounded-2xl p-8 heritage-shadow">
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Search Input */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-heritage-brown mb-2">
              Search Monuments
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-heritage-brass" />
              <Input
                type="text"
                placeholder="Search by name, region, or era..."
                value={filters.search}
                onChange={(e) => updateFilter("search", e.target.value)}
                className="pl-10 border-heritage-brass/30 focus:ring-heritage-teal focus:border-heritage-teal"
              />
            </div>
          </div>
          
          {/* Region Filter */}
          <div>
            <label className="block text-sm font-medium text-heritage-brown mb-2">
              Historic Region
            </label>
            <Select value={filters.region} onValueChange={(value) => updateFilter("region", value === "all" ? "" : value)}>
              <SelectTrigger className="border-heritage-brass/30 focus:ring-heritage-teal">
                <SelectValue placeholder="All Regions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                <SelectItem value="Shahjahanabad">Shahjahanabad (Old Delhi)</SelectItem>
                <SelectItem value="Tughlaqabad">Tughlaqabad</SelectItem>
                <SelectItem value="Jahanpanah">Jahanpanah</SelectItem>
                <SelectItem value="Siri">Siri</SelectItem>
                <SelectItem value="Firozabad">Firozabad</SelectItem>
                <SelectItem value="Purana Qila">Purana Qila (Dinpanah)</SelectItem>
                <SelectItem value="British Delhi">British Delhi (New Delhi)</SelectItem>
                <SelectItem value="Mehrauli">Mehrauli</SelectItem>
                <SelectItem value="Hauz Khas">Hauz Khas</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Era Filter */}
          <div>
            <label className="block text-sm font-medium text-heritage-brown mb-2">
              Era
            </label>
            <Select value={filters.era} onValueChange={(value) => updateFilter("era", value === "all" ? "" : value)}>
              <SelectTrigger className="border-heritage-brass/30 focus:ring-heritage-teal">
                <SelectValue placeholder="All Eras" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Eras</SelectItem>
                <SelectItem value="Delhi Sultanate">Delhi Sultanate</SelectItem>
                <SelectItem value="Mughal Empire">Mughal Empire</SelectItem>
                <SelectItem value="British Raj">British Raj</SelectItem>
                <SelectItem value="Post-Independence">Post-Independence</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-heritage-brown mb-2">
              Category
            </label>
            <Select value={filters.category} onValueChange={(value) => updateFilter("category", value === "all" ? "" : value)}>
              <SelectTrigger className="border-heritage-brass/30 focus:ring-heritage-teal">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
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

        {/* Additional Filters */}
        <div className="mt-6 flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="hasPhotos"
              checked={filters.hasPhotos}
              onCheckedChange={(checked) => updateFilter("hasPhotos", checked)}
            />
            <label htmlFor="hasPhotos" className="text-sm text-heritage-brown cursor-pointer">
              Has community photos
            </label>
          </div>
        </div>
        
        {/* Active Filters */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-6">
            {activeFilters.map((filter: any) => (
              <Badge 
                key={filter.key}
                variant="secondary" 
                className="bg-heritage-teal text-white hover:bg-heritage-deep transition-colors"
              >
                {filter.label}
                <Button
                  variant="ghost"
                  size="sm"
                  className="ml-2 h-auto p-0 text-white/80 hover:text-white hover:bg-transparent"
                  onClick={() => clearFilter(filter.key)}
                >
                  <X className="w-3 h-3" />
                </Button>
              </Badge>
            ))}
            
            <Button
              variant="ghost"
              size="sm"
              className="text-heritage-brown hover:text-heritage-deep"
              onClick={() => onFiltersChange({
                search: "",
                region: "",
                era: "",
                category: "",
                hasPhotos: false,
              })}
            >
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
