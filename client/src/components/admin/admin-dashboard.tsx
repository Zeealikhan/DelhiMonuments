import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Activity, TrendingUp, Users, Camera, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatTimeAgo } from "@/lib/utils";

interface ActivityItem {
  id: number;
  type: "photo_upload" | "monument_added" | "source_updated";
  description: string;
  user: string;
  timestamp: Date;
}

export default function AdminDashboard() {
  const { data: stats } = useQuery({
    queryKey: ["/api/admin/stats"],
    queryFn: async () => {
      const response = await fetch("/api/admin/stats");
      if (!response.ok) throw new Error("Failed to fetch admin stats");
      return response.json();
    },
  });

  // Mock recent activity data - in a real app, this would come from an API
  const recentActivity: ActivityItem[] = [
    {
      id: 1,
      type: "photo_upload",
      description: "New photo uploaded for Red Fort",
      user: "heritage_lover",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    },
    {
      id: 2,
      type: "source_updated",
      description: "Source reference updated for Humayun's Tomb",
      user: "admin",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    },
    {
      id: 3,
      type: "monument_added",
      description: "New monument added: Safdarjung's Tomb",
      user: "admin",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "photo_upload":
        return <Camera className="w-4 h-4" />;
      case "monument_added":
        return <TrendingUp className="w-4 h-4" />;
      case "source_updated":
        return <Activity className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "photo_upload":
        return "heritage-teal";
      case "monument_added":
        return "heritage-deep";
      case "source_updated":
        return "heritage-brass";
      default:
        return "heritage-black";
    }
  };

  return (
    <div className="space-y-8">
      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="font-playfair text-heritage-deep">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-parchment rounded-xl p-6 text-center">
                <TrendingUp className="w-8 h-8 text-heritage-teal mx-auto mb-3" />
                <h3 className="font-playfair text-lg font-semibold text-heritage-deep mb-2">
                  Add New Monument
                </h3>
                <p className="text-heritage-brown mb-4 text-sm">Create a new monument entry</p>
                <Button className="w-full bg-heritage-teal text-white hover:bg-heritage-deep">
                  Create Monument
                </Button>
              </div>

              <div className="bg-parchment rounded-xl p-6 text-center">
                <Camera className="w-8 h-8 text-heritage-brass mx-auto mb-3" />
                <h3 className="font-playfair text-lg font-semibold text-heritage-deep mb-2">
                  Moderate Photos
                </h3>
                <p className="text-heritage-brown mb-4 text-sm">
                  {stats ? `${stats.pendingPhotos} photos pending` : "Review submissions"}
                </p>
                <Button className="w-full bg-heritage-brass text-white hover:bg-heritage-deep">
                  Review Queue
                </Button>
              </div>

              <div className="bg-parchment rounded-xl p-6 text-center">
                <Activity className="w-8 h-8 text-heritage-deep mx-auto mb-3" />
                <h3 className="font-playfair text-lg font-semibold text-heritage-deep mb-2">
                  Manage Sources
                </h3>
                <p className="text-heritage-brown mb-4 text-sm">Add historical references</p>
                <Button className="w-full bg-heritage-deep text-white hover:bg-heritage-teal">
                  Edit Sources
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* System Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="font-playfair text-heritage-deep">System Overview</CardTitle>
          </CardHeader>
          <CardContent>
            {stats ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-heritage-teal/10 rounded-lg">
                  <div className="text-2xl font-bold text-heritage-teal">{stats.totalMonuments}</div>
                  <div className="text-sm text-heritage-brown">Total Monuments</div>
                  <div className="text-xs text-heritage-brown mt-1">+2 this week</div>
                </div>
                <div className="text-center p-4 bg-heritage-brass/10 rounded-lg">
                  <div className="text-2xl font-bold text-heritage-brass">{stats.pendingPhotos}</div>
                  <div className="text-sm text-heritage-brown">Pending Photos</div>
                  <div className="text-xs text-heritage-brown mt-1">Needs review</div>
                </div>
                <div className="text-center p-4 bg-heritage-deep/10 rounded-lg">
                  <div className="text-2xl font-bold text-heritage-deep">{stats.totalSources}</div>
                  <div className="text-sm text-heritage-brown">Source References</div>
                  <div className="text-xs text-heritage-brown mt-1">+5 this month</div>
                </div>
                <div className="text-center p-4 bg-green-100 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{stats.activeUsers}</div>
                  <div className="text-sm text-heritage-brown">Active Users</div>
                  <div className="text-xs text-heritage-brown mt-1">+12% growth</div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="text-center p-4 bg-gray-100 rounded-lg">
                    <Skeleton className="h-8 w-16 mx-auto mb-2" />
                    <Skeleton className="h-4 w-20 mx-auto mb-1" />
                    <Skeleton className="h-3 w-16 mx-auto" />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="font-playfair text-heritage-deep">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between py-3 border-b border-heritage-brass/20 last:border-b-0"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 bg-${getActivityColor(activity.type)} rounded-full flex items-center justify-center text-white`}>
                      {getActivityIcon(activity.type)}
                    </div>
                    <div>
                      <p className="text-heritage-deep font-medium">{activity.description}</p>
                      <p className="text-heritage-brown text-sm">
                        by {activity.user} • {formatTimeAgo(activity.timestamp)}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-heritage-teal hover:text-heritage-deep"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="mt-6 text-center">
              <Button variant="outline" className="text-heritage-teal border-heritage-teal hover:bg-heritage-teal hover:text-white">
                View All Activity
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
