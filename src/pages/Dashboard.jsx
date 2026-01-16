import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import { getCurrentPrice, bitcoinPriceData } from '../data/bitcoinData';
import { getCampaignStats } from '../data/campaigns';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { HiTrendingUp, HiTrendingDown, HiArrowUp, HiArrowDown, HiEye, HiRefresh, HiChartBar, HiCurrencyDollar, HiUserGroup, HiGlobe, HiClock, HiExclamationCircle, HiCog, HiDocumentDownload } from 'react-icons/hi';

const Dashboard = () => {
  const [priceData, setPriceData] = useState(getCurrentPrice());
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const campaignStats = getCampaignStats();

  // Real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      const newPrice = {
        ...priceData,
        price: priceData.price + (Math.random() - 0.5) * 100,
        change: ((Math.random() - 0.5) * 2).toFixed(2),
      };
      setPriceData(newPrice);
    }, 5000);

    return () => clearInterval(interval);
  }, [priceData]);

  // Manual refresh function
  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsRefreshing(false);
  };

  const isPositive = parseFloat(priceData.change) >= 0;

  // Enhanced stats with more metrics
  const stats = [
    {
      title: 'Total Revenue',
      value: `$${(campaignStats.totalSpent * 2.5).toLocaleString()}`,
      change: '+12.5%',
      isPositive: true,
      icon: HiCurrencyDollar,
      description: 'Revenue from all campaigns',
    },
    {
      title: 'Active Campaigns',
      value: campaignStats.active,
      change: `+${campaignStats.active}`,
      isPositive: true,
      icon: HiChartBar,
      description: 'Currently running campaigns',
    },
    {
      title: 'Total Conversions',
      value: campaignStats.totalConversions.toLocaleString(),
      change: '+8.2%',
      isPositive: true,
      icon: HiUserGroup,
      description: 'Successful conversions',
    },
    {
      title: 'Global Reach',
      value: '2.1M',
      change: '+15.3%',
      isPositive: true,
      icon: HiGlobe,
      description: 'Total audience reached',
    },
  ];

  // Performance data for charts
  const performanceData = [
    { name: 'Mon', revenue: 4200, conversions: 120, impressions: 45000 },
    { name: 'Tue', revenue: 3800, conversions: 98, impressions: 42000 },
    { name: 'Wed', revenue: 5100, conversions: 145, impressions: 52000 },
    { name: 'Thu', revenue: 4600, conversions: 132, impressions: 48000 },
    { name: 'Fri', revenue: 5800, conversions: 168, impressions: 61000 },
    { name: 'Sat', revenue: 4900, conversions: 141, impressions: 53000 },
    { name: 'Sun', revenue: 4300, conversions: 123, impressions: 47000 },
  ];

  // Campaign performance pie chart data
  const campaignPerformanceData = [
    { name: 'Summer Sale', value: 35, color: '#F7931A' },
    { name: 'Education', value: 25, color: '#FFB84D' },
    { name: 'DeFi Protocol', value: 20, color: '#FFD699' },
    { name: 'Wallet Launch', value: 15, color: '#FFE5CC' },
    { name: 'Trading Platform', value: 5, color: '#FFF0E6' },
  ];

  // Recent activities
  const recentActivities = [
    { id: 1, type: 'campaign', message: 'Summer Sale campaign reached 1M impressions', time: '2 hours ago', icon: HiChartBar },
    { id: 2, type: 'conversion', message: 'New user conversion from Education campaign', time: '4 hours ago', icon: HiUserGroup },
    { id: 3, type: 'revenue', message: 'Revenue milestone: $50K this week', time: '6 hours ago', icon: HiCurrencyDollar },
    { id: 4, type: 'campaign', message: 'Wallet Launch campaign paused for optimization', time: '1 day ago', icon: HiChartBar },
  ];

  // Quick actions
  const quickActions = [
    { label: 'Create Campaign', icon: HiChartBar, action: () => console.log('Create campaign') },
    { label: 'View Analytics', icon: HiTrendingUp, action: () => setActiveTab('analytics') },
    { label: 'Export Report', icon: HiDocumentDownload, action: () => console.log('Export report') },
    { label: 'Settings', icon: HiCog, action: () => console.log('Settings') },
  ];

  const chartData = bitcoinPriceData.slice(-7).map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    price: item.price,
  }));

  return (
    <div className="space-y-6">
      {/* Header with refresh */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Welcome back! Here's your marketing overview.</p>
        </div>
        <Button
          onClick={handleRefresh}
          disabled={isRefreshing}
          variant="outline"
          className="flex items-center gap-2"
        >
          <HiRefresh className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          {isRefreshing ? 'Refreshing...' : 'Refresh'}
        </Button>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit">
        {['overview', 'analytics', 'performance'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === tab
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <>
          {/* Bitcoin Price Card */}
          <Card className="bg-linear-to-r from-bitcoin-gold to-yellow-600 text-white">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div>
                <p className="text-white text-opacity-80 mb-2">Bitcoin Price</p>
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-4xl font-bold">${priceData.price.toLocaleString()}</span>
                  <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                    isPositive ? 'bg-green-500 bg-opacity-20 text-green-100' : 'bg-red-500 bg-opacity-20 text-red-100'
                  }`}>
                    {isPositive ? <HiArrowUp className="w-4 h-4" /> : <HiArrowDown className="w-4 h-4" />}
                    {priceData.change}%
                  </div>
                </div>
                <p className="text-white text-opacity-80">Market Cap: $1.2T • 24h Volume: $45.2B</p>
              </div>
              <div className="w-full lg:w-64 h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <Area
                      type="monotone"
                      dataKey="price"
                      stroke="#ffffff"
                      fill="#ffffff"
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>

          {/* Stats Grid - Enhanced for wider screens */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedMetric(stat)}>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg ${stat.isPositive ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'}`}>
                      <stat.icon className={`w-6 h-6 ${stat.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`} />
                    </div>
                    <div className={`flex items-center gap-1 text-sm font-medium ${
                      stat.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                    }`}>
                      {stat.isPositive ? <HiArrowUp className="w-4 h-4" /> : <HiArrowDown className="w-4 h-4" />}
                      {stat.change}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{stat.title}</p>
                  <p className="text-gray-500 dark:text-gray-500 text-xs mt-1">{stat.description}</p>
                </Card>
              </motion.div>
            ))}
            {/* Additional stat cards for wider screens */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="hidden xl:block"
            >
              <Card className="hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900">
                    <HiGlobe className={`w-6 h-6 text-blue-600 dark:text-blue-400`} />
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                    <HiArrowUp className="w-4 h-4" />
                    +5.2%
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">98.5%</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Uptime</p>
                <p className="text-gray-500 dark:text-gray-500 text-xs mt-1">System availability</p>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="hidden 2xl:block"
            >
              <Card className="hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900">
                    <HiTrendingUp className={`w-6 h-6 text-purple-600 dark:text-purple-400`} />
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-purple-600 dark:text-purple-400">
                    <HiArrowUp className="w-4 h-4" />
                    +15.3%
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">2.1M</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Global Reach</p>
                <p className="text-gray-500 dark:text-gray-500 text-xs mt-1">Audience reached</p>
              </Card>
            </motion.div>
          </div>

          {/* Charts Row - Enhanced for wider screens */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* Revenue Chart */}
            <Card className="xl:col-span-2 2xl:col-span-3">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Revenue Trend</h3>
                <select className="text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1 bg-white dark:bg-gray-700">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                </select>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="name" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        border: 'none',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#F7931A"
                      strokeWidth={3}
                      dot={{ fill: '#F7931A', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, stroke: '#F7931A', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Campaign Performance */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Campaign Performance</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={campaignPerformanceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {campaignPerformanceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap justify-center gap-4 mt-4">
                {campaignPerformanceData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">{item.name}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Recent Activity & Quick Actions - Enhanced for wider screens */}
          <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
            {/* Recent Activity */}
            <Card className="lg:col-span-2 xl:col-span-2 2xl:col-span-3">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700">
                      <activity.icon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 dark:text-white">{activity.message}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1">
                        <HiClock className="w-3 h-3" />
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="xl:col-span-1">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Quick Actions</h3>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={action.action}
                    className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-bitcoin-gold hover:bg-bitcoin-gold hover:bg-opacity-10 transition-all text-left"
                  >
                    <action.icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{action.label}</span>
                  </button>
                ))}
              </div>
            </Card>

            {/* Additional Insights - Only visible on xl screens */}
            <Card className="hidden xl:block">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Market Insights</h3>
              <div className="space-y-4">
                <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
                  <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">Trending Keywords</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 text-xs rounded-full">#Bitcoin</span>
                    <span className="px-2 py-1 bg-purple-100 dark:bg-purple-800 text-purple-800 dark:text-purple-200 text-xs rounded-full">#Crypto</span>
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-200 text-xs rounded-full">#DeFi</span>
                  </div>
                </div>
                <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg">
                  <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">Top Performing Region</p>
                  <p className="text-lg font-bold text-green-600 dark:text-green-400">North America</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">+23% conversion rate</p>
                </div>
                <div className="p-3 bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-lg">
                  <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">Next Campaign Suggestion</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Mobile app promotion</p>
                  <p className="text-xs text-orange-600 dark:text-orange-400">High potential ROI</p>
                </div>
              </div>
            </Card>
          </div>
        </>
      )}

      {activeTab === 'analytics' && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Advanced Analytics</h3>
          <div className="text-center py-12">
            <HiChartBar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">Advanced analytics features coming soon...</p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">Detailed campaign analysis, A/B testing results, and conversion funnels</p>
          </div>
        </Card>
      )}

      {activeTab === 'performance' && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Performance Metrics</h3>
          <div className="text-center py-12">
            <HiTrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">Performance monitoring features coming soon...</p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">Real-time performance tracking, alerts, and optimization suggestions</p>
          </div>
        </Card>
      )}

      {/* Metric Detail Modal */}
      {selectedMetric && (
        <Modal isOpen={!!selectedMetric} onClose={() => setSelectedMetric(null)} title={`${selectedMetric.title} Details`}>
          <div className="space-y-4">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-bitcoin-gold bg-opacity-10 rounded-full mb-4">
                <selectedMetric.icon className="w-8 h-8 text-bitcoin-gold" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{selectedMetric.value}</h3>
              <p className="text-gray-600 dark:text-gray-400">{selectedMetric.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Change</p>
                <p className={`text-lg font-semibold ${selectedMetric.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {selectedMetric.change}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Trend</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {selectedMetric.isPositive ? 'Increasing' : 'Decreasing'}
                </p>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Dashboard;
