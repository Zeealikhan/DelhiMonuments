import { motion } from "framer-motion";
import { Building, Facebook, Twitter, Instagram, Youtube, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-heritage-deep text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <motion.div 
              className="flex items-center space-x-3 mb-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="w-8 h-8 bg-heritage-brass rounded-lg flex items-center justify-center">
                <Building className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-playfair text-2xl font-bold">Delhi Heritage Guide</h3>
            </motion.div>
            
            <motion.p 
              className="text-heritage-brass leading-relaxed max-w-md mb-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Preserving and sharing Delhi's magnificent architectural heritage through authentic historical sources, 
              community contributions, and immersive digital experiences.
            </motion.p>
            
            <motion.div 
              className="flex space-x-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <a href="#" className="text-heritage-brass hover:text-white transition-colors p-2 rounded-lg hover:bg-heritage-brass/20">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-heritage-brass hover:text-white transition-colors p-2 rounded-lg hover:bg-heritage-brass/20">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-heritage-brass hover:text-white transition-colors p-2 rounded-lg hover:bg-heritage-brass/20">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-heritage-brass hover:text-white transition-colors p-2 rounded-lg hover:bg-heritage-brass/20">
                <Youtube className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
          
          {/* Explore Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="font-playfair text-lg font-semibold mb-4">Explore</h4>
            <ul className="space-y-3">
              <li><a href="/monuments" className="text-heritage-brass hover:text-white transition-colors">All Monuments</a></li>
              <li><a href="/map" className="text-heritage-brass hover:text-white transition-colors">Interactive Map</a></li>
              <li><a href="#" className="text-heritage-brass hover:text-white transition-colors">Historical Sources</a></li>
              <li><a href="#" className="text-heritage-brass hover:text-white transition-colors">Photo Gallery</a></li>
              <li><a href="#" className="text-heritage-brass hover:text-white transition-colors">Mobile App</a></li>
            </ul>
          </motion.div>
          
          {/* Support Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="font-playfair text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-heritage-brass hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-heritage-brass hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="text-heritage-brass hover:text-white transition-colors">Contributors</a></li>
              <li><a href="#" className="text-heritage-brass hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-heritage-brass hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </motion.div>
        </div>
        
        {/* Copyright */}
        <motion.div 
          className="border-t border-heritage-brass/20 mt-12 pt-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-heritage-brass flex items-center justify-center">
            © 2024 Delhi Heritage Guide. Made with 
            <Heart className="w-4 h-4 text-red-400 mx-2 fill-current" />
            for preserving Delhi's cultural legacy.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
