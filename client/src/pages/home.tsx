import { Link } from "wouter";
import { motion } from "framer-motion";
import { Search, Map, BookOpen, Building, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-96 bg-gradient-to-br from-heritage-deep/90 to-heritage-teal/90">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1587135941948-670b381f08ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600')"
          }}
        />
        <div className="absolute inset-0 bg-heritage-deep/70" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div 
            className="text-center text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-playfair text-4xl md:text-6xl font-bold mb-6">
              Delhi: A City of Stories <br />
              <span className="text-heritage-brass">Etched in Stone</span>
            </h1>
            <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed">
              Discover the rich tapestry of Delhi's monuments through authentic historical sources, 
              community contributions, and immersive storytelling.
            </p>

            {/* Quick Access Cards */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <motion.div 
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link href="/monuments">
                  <Search className="w-12 h-12 text-heritage-brass mb-4 mx-auto group-hover:scale-110 transition-transform" />
                  <h3 className="font-playfair text-xl font-semibold mb-2">Search by Name</h3>
                  <p className="text-white/80">Find monuments by their official or alternate names</p>
                </Link>
              </motion.div>
              
              <motion.div 
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link href="/map">
                  <Map className="w-12 h-12 text-heritage-brass mb-4 mx-auto group-hover:scale-110 transition-transform" />
                  <h3 className="font-playfair text-xl font-semibold mb-2">Browse by Map</h3>
                  <p className="text-white/80">Explore monuments on an interactive vintage map</p>
                </Link>
              </motion.div>
              
              <motion.div 
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link href="/monuments">
                  <BookOpen className="w-12 h-12 text-heritage-brass mb-4 mx-auto group-hover:scale-110 transition-transform" />
                  <h3 className="font-playfair text-xl font-semibold mb-2">Explore by Source</h3>
                  <p className="text-white/80">Discover through historical texts and manuscripts</p>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Monuments Preview */}
      <section className="py-16 parchment-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-heritage-deep mb-4">
              Featured Monuments
            </h2>
            <p className="text-lg text-heritage-brown max-w-2xl mx-auto">
              Explore Delhi's architectural heritage through carefully curated historical sources and community contributions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Red Fort Card */}
            <motion.div 
              className="bg-white rounded-2xl overflow-hidden heritage-shadow hover:shadow-lg transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div 
                className="relative h-48 bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1587135941948-670b381f08ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600')"
                }}
              >
                <div className="absolute top-4 left-4">
                  <span className="bg-heritage-teal text-white px-3 py-1 rounded-full text-sm font-medium">
                    UNESCO World Heritage
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-playfair text-xl font-semibold text-heritage-deep group-hover:text-heritage-teal transition-colors mb-2">
                  Red Fort (Lal Qila)
                </h3>
                <p className="text-heritage-brown mb-4 leading-relaxed">
                  The magnificent fortress-palace built by Emperor Shah Jahan, serving as the Mughal seat of power...
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="bg-heritage-brass/10 text-heritage-brass px-2 py-1 rounded text-xs">Mughal</span>
                    <span className="bg-heritage-teal/10 text-heritage-teal px-2 py-1 rounded text-xs">Fortress</span>
                  </div>
                  <Link href="/monuments/1">
                    <Button variant="ghost" className="text-heritage-teal hover:text-heritage-deep">
                      View Details →
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Humayun's Tomb Card */}
            <motion.div 
              className="bg-white rounded-2xl overflow-hidden heritage-shadow hover:shadow-lg transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div 
                className="relative h-48 bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600')"
                }}
              >
                <div className="absolute top-4 left-4">
                  <span className="bg-heritage-teal text-white px-3 py-1 rounded-full text-sm font-medium">
                    UNESCO World Heritage
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-playfair text-xl font-semibold text-heritage-deep group-hover:text-heritage-teal transition-colors mb-2">
                  Humayun's Tomb
                </h3>
                <p className="text-heritage-brown mb-4 leading-relaxed">
                  The first garden-tomb on the Indian subcontinent, inspiring the design of the Taj Mahal...
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="bg-heritage-brass/10 text-heritage-brass px-2 py-1 rounded text-xs">Mughal</span>
                    <span className="bg-heritage-teal/10 text-heritage-teal px-2 py-1 rounded text-xs">Tomb</span>
                  </div>
                  <Link href="/monuments/2">
                    <Button variant="ghost" className="text-heritage-teal hover:text-heritage-deep">
                      View Details →
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Qutub Minar Card */}
            <motion.div 
              className="bg-white rounded-2xl overflow-hidden heritage-shadow hover:shadow-lg transition-all duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div 
                className="relative h-48 bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600')"
                }}
              >
                <div className="absolute top-4 left-4">
                  <span className="bg-heritage-teal text-white px-3 py-1 rounded-full text-sm font-medium">
                    UNESCO World Heritage
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-playfair text-xl font-semibold text-heritage-deep group-hover:text-heritage-teal transition-colors mb-2">
                  Qutub Minar
                </h3>
                <p className="text-heritage-brown mb-4 leading-relaxed">
                  The tallest brick minaret in the world, marking the beginning of Islamic rule in Delhi...
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="bg-heritage-brass/10 text-heritage-brass px-2 py-1 rounded text-xs">Delhi Sultanate</span>
                    <span className="bg-heritage-teal/10 text-heritage-teal px-2 py-1 rounded text-xs">Minaret</span>
                  </div>
                  <Link href="/monuments/3">
                    <Button variant="ghost" className="text-heritage-teal hover:text-heritage-deep">
                      View Details →
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="text-center">
            <Link href="/monuments">
              <Button size="lg" className="bg-heritage-deep text-white hover:bg-heritage-brass">
                <Building className="w-4 h-4 mr-2" />
                Explore All Monuments
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-heritage-deep mb-6">
                Preserving Heritage Through Digital Innovation
              </h2>
              <p className="text-heritage-brown text-lg leading-relaxed mb-6">
                Our platform brings together authentic historical sources, community contributions, and 
                modern technology to create the most comprehensive digital guide to Delhi's monuments.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <BookOpen className="w-6 h-6 text-heritage-teal mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-heritage-deep">Authentic Sources</h4>
                    <p className="text-heritage-brown">Historical texts with original Urdu content and translations</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <MapPin className="w-6 h-6 text-heritage-brass mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-heritage-deep">Interactive Maps</h4>
                    <p className="text-heritage-brown">Explore monuments through vintage-style interactive maps</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <Calendar className="w-6 h-6 text-heritage-deep mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-heritage-deep">Community Driven</h4>
                    <p className="text-heritage-brown">User contributions with quality verification systems</p>
                  </div>
                </li>
              </ul>
            </motion.div>
            
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div 
                className="rounded-2xl overflow-hidden heritage-shadow h-96 bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1586500036706-41963de24d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400')"
                }}
              />
              <div className="absolute -bottom-6 -left-6 bg-heritage-teal text-white p-6 rounded-xl">
                <div className="text-2xl font-bold">127+</div>
                <div className="text-sm">Documented Monuments</div>
              </div>
              <div className="absolute -top-6 -right-6 bg-heritage-brass text-white p-6 rounded-xl">
                <div className="text-2xl font-bold">89</div>
                <div className="text-sm">Historical Sources</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
