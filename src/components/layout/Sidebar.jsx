import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import {
  HiHome,
  HiChartBar,
  HiTrendingUp,
  HiCollection,
  HiCash,
  HiCog,
  HiMenu,
  HiX,
  HiPlus,
  HiSearch,
  HiFilter,
  HiBell,
  HiUser,
  HiSun,
} from 'react-icons/hi';
import { useUI } from '../../context/UIContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

const menuItems = [
  { path: '/dashboard', icon: HiHome, label: 'Dashboard', description: 'Overview & Analytics' },
  { path: '/analytics', icon: HiChartBar, label: 'Analytics', description: 'Detailed Insights' },
  { path: '/campaigns', icon: HiTrendingUp, label: 'Campaigns', description: 'Manage Campaigns' },
  { path: '/transactions', icon: HiCash, label: 'Transactions', description: 'Payment History' },
  { path: '/settings', icon: HiCog, label: 'Settings', description: 'Preferences' },
];

const Sidebar = () => {
  const { sidebarOpen, toggleSidebar } = useUI();
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMenuItems = menuItems.filter(item =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: sidebarOpen ? 0 : -320,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed lg:static inset-y-0 left-0 z-50 w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col shadow-xl lg:shadow-none"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-bitcoin-gold to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">₿</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-white">Bitcoin Marketing</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">Dashboard</p>
            </div>
          </div>
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>

        {/* User Profile Section */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <HiUser className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                {user?.name || user?.email?.split('@')[0] || 'User'}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Premium Member</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="relative">
            <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-bitcoin-gold focus:border-transparent transition-colors"
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-2 gap-3">
            <button className="flex flex-col items-center gap-2 p-3 bg-gradient-to-br from-bitcoin-gold to-yellow-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 group">
              <HiPlus className="w-5 h-5" />
              <span className="text-xs font-medium">New Campaign</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <HiChartBar className="w-5 h-5" />
              <span className="text-xs font-medium">Quick Report</span>
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `group flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-bitcoin-gold to-yellow-600 text-white shadow-lg'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:shadow-md'
                  }`
                }
                onClick={() => window.innerWidth < 1024 && toggleSidebar()}
              >
                <div className={`p-2 rounded-lg transition-colors ${
                  ({ isActive }) => isActive
                    ? 'bg-white bg-opacity-20'
                    : 'bg-gray-100 dark:bg-gray-600 group-hover:bg-gray-200 dark:group-hover:bg-gray-500'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{item.label}</p>
                  <p className="text-xs opacity-70">{item.description}</p>
                </div>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700 space-y-4">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
          >
            <div className="p-2 bg-gray-100 dark:bg-gray-600 rounded-lg">
              {theme === 'dark' ? (
                <HiSun className="w-5 h-5" />
              ) : (
                <HiMenu className="w-5 h-5" />
              )}
            </div>
            <span className="font-medium text-sm">
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </span>
          </button>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-lg font-bold text-bitcoin-gold">12</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Active Campaigns</p>
            </div>
            <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <p className="text-lg font-bold text-green-600">$45K</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">This Month</p>
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Mobile menu button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 lg:hidden bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 p-3 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-200"
      >
        <HiMenu className="w-6 h-6" />
      </button>
    </>
  );
};

export default Sidebar;
