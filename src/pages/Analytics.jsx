import { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Analytics = () => {
  const [timeFilter, setTimeFilter] = useState('7d');

  const timeFilters = [
    { label: '7 Days', value: '7d' },
    { label: '30 Days', value: '30d' },
    { label: '90 Days', value: '90d' },
    { label: '1 Year', value: '1y' },
  ];

  // Mock data based on time filter
  const generateData = (days) => {
    const data = [];
    for (let i = days; i >= 0; i--) {
      data.push({
        date: `Day ${days - i + 1}`,
        impressions: Math.floor(Math.random() * 50000 + 100000),
        clicks: Math.floor(Math.random() * 5000 + 5000),
        conversions: Math.floor(Math.random() * 200 + 100),
        revenue: Math.floor(Math.random() * 10000 + 5000),
      });
    }
    return data;
  };

  const chartData = generateData(timeFilter === '7d' ? 7 : timeFilter === '30d' ? 30 : timeFilter === '90d' ? 90 : 365);

  const campaignData = [
    { name: 'Bitcoin Summer Sale', value: 35, color: '#F7931A' },
    { name: 'Crypto Education', value: 25, color: '#FFB84D' },
    { name: 'DeFi Protocol', value: 20, color: '#FFD699' },
    { name: 'Wallet Launch', value: 15, color: '#FFE5CC' },
    { name: 'Trading Platform', value: 5, color: '#FFF0E6' },
  ];

  const metrics = [
    { label: 'Total Impressions', value: '12.5M', change: '+15.2%', isPositive: true },
    { label: 'Total Clicks', value: '450K', change: '+8.7%', isPositive: true },
    { label: 'Conversion Rate', value: '3.6%', change: '+0.5%', isPositive: true },
    { label: 'Total Revenue', value: '$285K', change: '+22.1%', isPositive: true },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Analytics</h1>
          <p className="text-gray-600 dark:text-gray-400">Track your marketing performance</p>
        </div>
        <div className="flex gap-2">
          {timeFilters.map((filter) => (
            <Button
              key={filter.value}
              variant={timeFilter === filter.value ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setTimeFilter(filter.value)}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{metric.label}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {metric.value}
              </p>
              <p className={`text-sm font-semibold ${metric.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {metric.change} vs previous period
              </p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Impressions & Clicks</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
                labelStyle={{ color: '#fff' }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="impressions"
                stroke="#F7931A"
                strokeWidth={2}
                name="Impressions"
              />
              <Line
                type="monotone"
                dataKey="clicks"
                stroke="#3B82F6"
                strokeWidth={2}
                name="Clicks"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Conversions & Revenue</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
                labelStyle={{ color: '#fff' }}
              />
              <Legend />
              <Bar dataKey="conversions" fill="#10B981" name="Conversions" />
              <Bar dataKey="revenue" fill="#F7931A" name="Revenue ($)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Campaign Distribution */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Campaign Distribution</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={campaignData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {campaignData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-3">
            {campaignData.map((campaign, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: campaign.color }}
                  />
                  <span className="font-medium text-gray-900 dark:text-white">{campaign.name}</span>
                </div>
                <span className="font-bold text-gray-900 dark:text-white">{campaign.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Analytics;
