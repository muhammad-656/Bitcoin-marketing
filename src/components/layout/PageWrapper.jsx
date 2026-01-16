import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Toast from '../ui/Toast';
import { useUI } from '../../context/UIContext';
import Card from '../ui/Card';
import { HiBell, HiChartBar, HiTrendingUp, HiClock, HiCheckCircle, HiExclamationCircle, HiCog, HiUserGroup, HiCurrencyDollar } from 'react-icons/hi';

const PageWrapper = ({ children }) => {
  const { notifications, removeNotification } = useUI();

  // Quick stats for right sidebar
  const quickStats = [
    { label: 'Active Users', value: '12.5K', change: '+8.2%', icon: HiUserGroup, color: 'text-blue-600' },
    { label: 'Revenue Today', value: '$2.4K', change: '+12.5%', icon: HiCurrencyDollar, color: 'text-green-600' },
    { label: 'Conversion Rate', value: '3.2%', change: '+0.5%', icon: HiTrendingUp, color: 'text-purple-600' },
  ];

  // Recent notifications for right sidebar
  const recentNotifications = [
    { id: 1, type: 'success', message: 'Campaign "Summer Sale" reached target', time: '2 min ago', icon: HiCheckCircle },
    { id: 2, type: 'warning', message: 'Budget limit approaching for Q4 Campaign', time: '15 min ago', icon: HiExclamationCircle },
    { id: 3, type: 'info', message: 'New user registration spike detected', time: '1 hour ago', icon: HiUserGroup },
  ];

  // Upcoming tasks
  const upcomingTasks = [
    { id: 1, title: 'Review Q4 Campaign Performance', due: 'Today', priority: 'high' },
    { id: 2, title: 'Update Social Media Strategy', due: 'Tomorrow', priority: 'medium' },
    { id: 3, title: 'Client Presentation Prep', due: 'Friday', priority: 'low' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      <Sidebar />
      <div className="flex-1 flex">
        {/* Main Content - Takes full width when no right sidebar */}
        <div className="flex-1 min-w-0">
          <Navbar />
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-4 lg:p-8 min-h-[calc(100vh-80px)]"
          >
            {children}
          </motion.main>
        </div>

        {/* Right Sidebar - Only visible on 2xl screens and up for better space utilization */}
        <div className="hidden 2xl:block w-80 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 overflow-y-auto flex-shrink-0">
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-bitcoin-gold to-yellow-600 rounded-lg flex items-center justify-center">
                <HiChartBar className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Overview</h2>
            </div>

            {/* Quick Stats */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">Key Metrics</h3>
              {quickStats.map((stat, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">{stat.value}</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-green-600">{stat.change}</span>
                  </div>
                </Card>
              ))}
            </div>

            {/* Recent Notifications */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">Recent Activity</h3>
                <button className="text-sm text-bitcoin-gold hover:text-yellow-600 font-medium">View All</button>
              </div>
              <div className="space-y-3">
                {recentNotifications.map((notification) => (
                  <div key={notification.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer">
                    <notification.icon className={`w-4 h-4 mt-0.5 ${
                      notification.type === 'success' ? 'text-green-600' :
                      notification.type === 'warning' ? 'text-yellow-600' : 'text-blue-600'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900 dark:text-white line-clamp-2">{notification.message}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1">
                        <HiClock className="w-3 h-3" />
                        {notification.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Tasks */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">Upcoming Tasks</h3>
              <div className="space-y-3">
                {upcomingTasks.map((task) => (
                  <div key={task.id} className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-bitcoin-gold transition-colors cursor-pointer">
                    <div className={`w-2 h-2 rounded-full ${
                      task.priority === 'high' ? 'bg-red-500' :
                      task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white line-clamp-1">{task.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Due {task.due}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* System Status */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">System Status</h3>
              <Card className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-600 dark:text-gray-400">API Status</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium text-green-600">Online</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Database</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium text-green-600">Healthy</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Last Backup</span>
                  <span className="text-sm text-gray-900 dark:text-white">2 hours ago</span>
                </div>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 uppercase tracking-wider">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="flex flex-col items-center gap-2 p-3 bg-gradient-to-br from-bitcoin-gold to-yellow-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 group">
                  <HiChartBar className="w-5 h-5" />
                  <span className="text-xs font-medium">New Report</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                  <HiCog className="w-5 h-5" />
                  <span className="text-xs font-medium">Settings</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Toast notifications={notifications} removeNotification={removeNotification} />
    </div>
  );
};

export default PageWrapper;
