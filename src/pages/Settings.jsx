import { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useTheme } from '../context/ThemeContext';
import { useUI } from '../context/UIContext';
import { HiUser, HiBell, HiShieldCheck, HiMoon, HiSun } from 'react-icons/hi';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { addNotification } = useUI();
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    company: 'Bitcoin Marketing Inc.',
  });
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    campaignUpdates: true,
    priceAlerts: true,
    weeklyReports: true,
  });

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    addNotification({
      type: 'success',
      title: 'Profile updated',
      message: 'Your profile information has been saved successfully.',
    });
  };

  const handleNotificationChange = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key],
    });
    addNotification({
      type: 'info',
      title: 'Notification settings updated',
      message: `${key} notifications ${!notifications[key] ? 'enabled' : 'disabled'}.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage your account settings and preferences</p>
      </div>

      {/* Profile Settings */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-bitcoin-gold bg-opacity-20 rounded-lg flex items-center justify-center">
            <HiUser className="w-6 h-6 text-bitcoin-gold" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Profile Settings</h2>
        </div>
        <form onSubmit={handleProfileUpdate} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-bitcoin-gold focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-bitcoin-gold focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-bitcoin-gold focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Company
              </label>
              <input
                type="text"
                value={profile.company}
                onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-bitcoin-gold focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </Card>

      {/* Theme Settings */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-bitcoin-gold bg-opacity-20 rounded-lg flex items-center justify-center">
            {theme === 'dark' ? (
              <HiMoon className="w-6 h-6 text-bitcoin-gold" />
            ) : (
              <HiSun className="w-6 h-6 text-bitcoin-gold" />
            )}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Theme Settings</h2>
        </div>
        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">Appearance</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Switch between light and dark mode
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-3 px-6 py-3 bg-bitcoin-gold hover:bg-yellow-600 text-white rounded-lg transition-colors font-semibold"
          >
            {theme === 'dark' ? (
              <>
                <HiSun className="w-5 h-5" />
                Switch to Light
              </>
            ) : (
              <>
                <HiMoon className="w-5 h-5" />
                Switch to Dark
              </>
            )}
          </button>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-bitcoin-gold bg-opacity-20 rounded-lg flex items-center justify-center">
            <HiBell className="w-6 h-6 text-bitcoin-gold" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Notification Settings</h2>
        </div>
        <div className="space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div>
                <p className="font-semibold text-gray-900 dark:text-white capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {key === 'email' && 'Receive notifications via email'}
                  {key === 'push' && 'Receive push notifications'}
                  {key === 'sms' && 'Receive SMS notifications'}
                  {key === 'campaignUpdates' && 'Get updates about your campaigns'}
                  {key === 'priceAlerts' && 'Get alerts when Bitcoin price changes'}
                  {key === 'weeklyReports' && 'Receive weekly performance reports'}
                </p>
              </div>
              <button
                onClick={() => handleNotificationChange(key)}
                className={`relative w-14 h-7 rounded-full transition-colors ${
                  value ? 'bg-bitcoin-gold' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <motion.span
                  animate={{ x: value ? 28 : 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-md"
                />
              </button>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Security Settings */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-bitcoin-gold bg-opacity-20 rounded-lg flex items-center justify-center">
            <HiShieldCheck className="w-6 h-6 text-bitcoin-gold" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Security</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Change Password</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Update your password to keep your account secure
              </p>
            </div>
            <Button variant="outline">Change</Button>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Two-Factor Authentication</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Add an extra layer of security to your account
              </p>
            </div>
            <Button variant="outline">Enable</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Settings;
