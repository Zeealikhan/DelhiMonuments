import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Building, Shield, BookOpen, Users, PlusCircle, Eye, LogOut, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AdminDashboard from "@/components/admin/admin-dashboard";
import MonumentForm from "@/components/admin/monument-form";
import PhotoModeration from "@/components/admin/photo-moderation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const { data: stats } = useQuery({
    queryKey: ["/api/admin/stats"],
    queryFn: async () => {
      const response = await fetch("/api/admin/stats");
      if (!response.ok) throw new Error("Failed to fetch admin stats");
      return response.json();
    },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          className="bg-white rounded-2xl p-8 heritage-shadow mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-playfair text-2xl font-bold text-heritage-deep">
                Admin Dashboard
              </h1>
              <p className="text-heritage-brown">Manage monuments, sources, and community contributions</p>
            </div>
            <div className="flex items-center space-x-3">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <Circle className="w-2 h-2 mr-2 fill-current" />
                System Online
              </Badge>
              <Button variant="outline" className="text-heritage-deep">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>

          {/* Stats Overview */}
          {stats && (
            <motion.div 
              className="grid lg:grid-cols-4 gap-6 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card>
                <CardContent className="p-6 text-center">
                  <Building className="w-8 h-8 text-heritage-teal mx-auto mb-3" />
                  <div className="text-2xl font-bold text-heritage-deep">{stats.totalMonuments}</div>
                  <div className="text-sm text-heritage-brown">Total Monuments</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6 text-center">
                  <Shield className="w-8 h-8 text-heritage-brass mx-auto mb-3" />
                  <div className="text-2xl font-bold text-heritage-deep">{stats.pendingPhotos}</div>
                  <div className="text-sm text-heritage-brown">Pending Photos</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6 text-center">
                  <BookOpen className="w-8 h-8 text-heritage-deep mx-auto mb-3" />
                  <div className="text-2xl font-bold text-heritage-deep">{stats.totalSources}</div>
                  <div className="text-sm text-heritage-brown">Source References</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6 text-center">
                  <Users className="w-8 h-8 text-green-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-heritage-deep">{stats.activeUsers}</div>
                  <div className="text-sm text-heritage-brown">Active Users</div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </motion.div>

        {/* Admin Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-white heritage-shadow">
              <TabsTrigger value="dashboard" className="flex items-center space-x-2">
                <Eye className="w-4 h-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </TabsTrigger>
              <TabsTrigger value="monuments" className="flex items-center space-x-2">
                <PlusCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Add Monument</span>
              </TabsTrigger>
              <TabsTrigger value="photos" className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span className="hidden sm:inline">Moderate Photos</span>
              </TabsTrigger>
              <TabsTrigger value="sources" className="flex items-center space-x-2">
                <BookOpen className="w-4 h-4" />
                <span className="hidden sm:inline">Manage Sources</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard">
              <AdminDashboard />
            </TabsContent>

            <TabsContent value="monuments">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="font-playfair text-heritage-deep">
                      Add New Monument
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <MonumentForm />
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="photos">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="font-playfair text-heritage-deep">
                      Photo Moderation Queue
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <PhotoModeration />
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="sources">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="font-playfair text-heritage-deep">
                      Source Management
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <BookOpen className="w-16 h-16 text-heritage-brass mx-auto mb-4 opacity-50" />
                      <h3 className="text-lg font-semibold text-heritage-deep mb-2">
                        Source Management Coming Soon
                      </h3>
                      <p className="text-heritage-brown">
                        This feature will allow you to add and manage historical source references.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
