import { motion } from "framer-motion";
import { ExternalLink, Book, FileText, Scroll, Archive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Source } from "@shared/schema";

interface SourceReferencesProps {
  sources: Source[];
}

export default function SourceReferences({ sources }: SourceReferencesProps) {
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

  if (sources.length === 0) {
    return (
      <div className="bg-parchment rounded-2xl p-6 heritage-shadow">
        <h3 className="font-playfair text-xl font-semibold text-heritage-deep mb-4">
          Historical Sources
        </h3>
        <div className="text-center py-8">
          <Book className="w-12 h-12 text-heritage-brass mx-auto mb-4 opacity-50" />
          <p className="text-heritage-brown">
            No historical sources available yet. Sources are being compiled from various manuscripts and texts.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-parchment rounded-2xl p-6 heritage-shadow">
      <h3 className="font-playfair text-xl font-semibold text-heritage-deep mb-6">
        Historical Sources
      </h3>
      
      <div className="space-y-6">
        {sources.map((source, index) => (
          <motion.div
            key={source.id}
            className={`border-l-4 border-${getSourceColor(source.sourceType)} pl-4`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            {/* Source Header */}
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-medium text-heritage-deep flex items-center">
                {getSourceIcon(source.sourceType)}
                <span className="ml-2">{source.title}</span>
              </h4>
              <Badge 
                variant="secondary" 
                className={`bg-${getSourceColor(source.sourceType)}/10 text-${getSourceColor(source.sourceType)} text-xs`}
              >
                {source.sourceType}
              </Badge>
            </div>
            
            {/* Source Details */}
            <div className="text-sm text-heritage-brown mb-3">
              {source.author && (
                <span>{source.author}</span>
              )}
              {source.volume && (
                <span>{source.author ? ', ' : ''}{source.volume}</span>
              )}
              {source.page && (
                <span>, Page {source.page}</span>
              )}
              {source.year && (
                <span> ({source.year})</span>
              )}
            </div>
            
            {/* Urdu Text and Translation */}
            {(source.urduText || source.englishTranslation) && (
              <div className="bg-white/50 rounded-lg p-4 mb-3">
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
            
            {/* View Full Text Link */}
            <Button 
              variant="ghost" 
              size="sm"
              className="text-heritage-teal text-sm hover:text-heritage-deep transition-colors p-0 h-auto"
            >
              <ExternalLink className="w-3 h-3 mr-1" />
              {source.sourceType === 'manuscript' ? 'View Manuscript' : 
               source.sourceType === 'report' ? 'View Full Report' : 
               'View Full Text'}
            </Button>
          </motion.div>
        ))}
      </div>
      
      {/* Add Source Note */}
      <div className="mt-6 p-4 bg-heritage-teal/5 rounded-lg border border-heritage-teal/20">
        <p className="text-sm text-heritage-brown">
          <strong>Note:</strong> All historical sources are verified and cross-referenced from authentic manuscripts, 
          archaeological reports, and historical texts. Urdu content includes original script with English translations.
        </p>
      </div>
    </div>
  );
}
