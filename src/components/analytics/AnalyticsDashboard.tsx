import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Users, Play, Eye, MousePointer, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface AnalyticsData {
  pageViews: number;
  uniqueVisitors: number;
  trackPlays: number;
  avgSessionDuration: number;
  bounceRate: number;
  topTracks: Array<{ name: string; plays: number }>;
  topPages: Array<{ page: string; views: number }>;
  userFlow: Array<{ step: string; users: number; dropoff: number }>;
  demographics: {
    countries: Array<{ country: string; percentage: number }>;
    devices: Array<{ device: string; percentage: number }>;
  };
}

const AnalyticsDashboard: React.FC = () => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAnalyticsData();
  }, [timeRange]);

  const loadAnalyticsData = async () => {
    setIsLoading(true);
    
    // Simulate API call - replace with real analytics service
    setTimeout(() => {
      const mockData: AnalyticsData = {
        pageViews: 15420,
        uniqueVisitors: 8930,
        trackPlays: 4560,
        avgSessionDuration: 245, // seconds
        bounceRate: 32.5,
        topTracks: [
          { name: 'Calles de Santiago', plays: 1250 },
          { name: 'Bassline Underground', plays: 980 },
          { name: 'Noches de Freestyle', plays: 750 },
          { name: 'Barrio Beats', plays: 620 },
          { name: 'Resistencia', plays: 450 },
        ],
        topPages: [
          { page: '/', views: 5420 },
          { page: '/proyectos', views: 3210 },
          { page: '/colectivo', views: 2180 },
          { page: '/contacto', views: 1890 },
          { page: '/eventos', views: 1520 },
        ],
        userFlow: [
          { step: 'Landing Page', users: 1000, dropoff: 0 },
          { step: 'Browse Projects', users: 650, dropoff: 35 },
          { step: 'Play Track', users: 420, dropoff: 35.4 },
          { step: 'Newsletter Signup', users: 180, dropoff: 57.1 },
          { step: 'Contact Form', users: 85, dropoff: 52.8 },
        ],
        demographics: {
          countries: [
            { country: 'Chile', percentage: 68 },
            { country: 'Argentina', percentage: 12 },
            { country: 'México', percentage: 8 },
            { country: 'Colombia', percentage: 6 },
            { country: 'Otros', percentage: 6 },
          ],
          devices: [
            { device: 'Mobile', percentage: 58 },
            { device: 'Desktop', percentage: 35 },
            { device: 'Tablet', percentage: 7 },
          ],
        },
      };
      
      setAnalyticsData(mockData);
      setIsLoading(false);
    }, 1000);
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-oxblood"></div>
        </div>
      </div>
    );
  }

  if (!analyticsData) return null;

  return (
    <div className="p-8 bg-carbon min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-serif font-bold text-3xl text-white">
            Analytics Dashboard
          </h1>
          <div className="flex items-center space-x-4">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="bg-asphalt border border-street-gray rounded-lg px-4 py-2 text-white focus:border-oxblood focus:outline-none"
            >
              <option value="7d">Últimos 7 días</option>
              <option value="30d">Últimos 30 días</option>
              <option value="90d">Últimos 90 días</option>
            </select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-asphalt rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-2">
              <Eye className="w-8 h-8 text-blue-500" />
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-white">
              {analyticsData.pageViews.toLocaleString()}
            </h3>
            <p className="text-gray-400 text-sm">Page Views</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-asphalt rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-purple-500" />
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-white">
              {analyticsData.uniqueVisitors.toLocaleString()}
            </h3>
            <p className="text-gray-400 text-sm">Unique Visitors</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-asphalt rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-2">
              <Play className="w-8 h-8 text-oxblood" />
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-white">
              {analyticsData.trackPlays.toLocaleString()}
            </h3>
            <p className="text-gray-400 text-sm">Track Plays</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-asphalt rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
            <h3 className="text-2xl font-bold text-white">
              {formatDuration(analyticsData.avgSessionDuration)}
            </h3>
            <p className="text-gray-400 text-sm">Avg. Session</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-asphalt rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-2">
              <MousePointer className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-2xl font-bold text-white">
              {analyticsData.bounceRate}%
            </h3>
            <p className="text-gray-400 text-sm">Bounce Rate</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Top Tracks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-asphalt rounded-xl p-6"
          >
            <h3 className="font-serif font-bold text-xl text-white mb-6">
              Top Tracks
            </h3>
            <div className="space-y-4">
              {analyticsData.topTracks.map((track, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-oxblood font-bold text-lg">
                      #{index + 1}
                    </span>
                    <span className="text-white">{track.name}</span>
                  </div>
                  <span className="text-gray-400">
                    {track.plays.toLocaleString()} plays
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Top Pages */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-asphalt rounded-xl p-6"
          >
            <h3 className="font-serif font-bold text-xl text-white mb-6">
              Top Pages
            </h3>
            <div className="space-y-4">
              {analyticsData.topPages.map((page, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-oxblood font-bold text-lg">
                      #{index + 1}
                    </span>
                    <span className="text-white font-mono text-sm">
                      {page.page}
                    </span>
                  </div>
                  <span className="text-gray-400">
                    {page.views.toLocaleString()} views
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* User Flow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-asphalt rounded-xl p-6 mb-8"
        >
          <h3 className="font-serif font-bold text-xl text-white mb-6">
            User Conversion Funnel
          </h3>
          <div className="space-y-4">
            {analyticsData.userFlow.map((step, index) => (
              <div key={index} className="relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-medium">{step.step}</span>
                  <div className="flex items-center space-x-4">
                    <span className="text-gray-400">
                      {step.users} usuarios
                    </span>
                    {step.dropoff > 0 && (
                      <span className="text-red-400">
                        -{step.dropoff}% dropoff
                      </span>
                    )}
                  </div>
                </div>
                <div className="w-full bg-street-gray rounded-full h-3">
                  <div
                    className="bg-oxblood h-3 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${(step.users / analyticsData.userFlow[0].users) * 100}%` 
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Demographics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Countries */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-asphalt rounded-xl p-6"
          >
            <h3 className="font-serif font-bold text-xl text-white mb-6">
              Top Countries
            </h3>
            <div className="space-y-4">
              {analyticsData.demographics.countries.map((country, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-white">{country.country}</span>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-street-gray rounded-full h-2">
                      <div
                        className="bg-oxblood h-2 rounded-full"
                        style={{ width: `${country.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-gray-400 w-12 text-right">
                      {country.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Devices */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-asphalt rounded-xl p-6"
          >
            <h3 className="font-serif font-bold text-xl text-white mb-6">
              Device Types
            </h3>
            <div className="space-y-4">
              {analyticsData.demographics.devices.map((device, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-white">{device.device}</span>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-street-gray rounded-full h-2">
                      <div
                        className="bg-oxblood h-2 rounded-full"
                        style={{ width: `${device.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-gray-400 w-12 text-right">
                      {device.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;