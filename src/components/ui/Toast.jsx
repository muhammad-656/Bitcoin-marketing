import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { IoCheckmarkCircle, IoCloseCircle, IoInformationCircle, IoWarning } from 'react-icons/io5';

const Toast = ({ notifications, removeNotification }) => {
  useEffect(() => {
    notifications.forEach(notification => {
      if (notification.autoClose !== false) {
        const timer = setTimeout(() => {
          removeNotification(notification.id);
        }, notification.duration || 5000);
        return () => clearTimeout(timer);
      }
    });
  }, [notifications, removeNotification]);
  
  const icons = {
    success: IoCheckmarkCircle,
    error: IoCloseCircle,
    info: IoInformationCircle,
    warning: IoWarning,
  };
  
  const colors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-yellow-500',
  };
  
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      <AnimatePresence>
        {notifications.map(notification => {
          const Icon = icons[notification.type] || IoInformationCircle;
          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              className={`${colors[notification.type] || colors.info} text-white rounded-lg shadow-lg p-4 min-w-[300px] flex items-start gap-3`}
            >
              <Icon className="w-6 h-6 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                {notification.title && (
                  <h4 className="font-semibold mb-1">{notification.title}</h4>
                )}
                <p className="text-sm">{notification.message}</p>
              </div>
              <button
                onClick={() => removeNotification(notification.id)}
                className="flex-shrink-0 hover:bg-white hover:bg-opacity-20 rounded p-1 transition-colors"
              >
                <IoCloseCircle className="w-5 h-5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
