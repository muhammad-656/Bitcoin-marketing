import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '', 
  hover = false,
  onClick,
  ...props 
}) => {
  const baseStyles = 'bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700';
  
  const cardContent = (
    <div className={`${baseStyles} ${className}`} {...props}>
      {children}
    </div>
  );
  
  if (hover || onClick) {
    return (
      <motion.div
        whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : {}}
        onClick={onClick}
        className={onClick ? 'cursor-pointer' : ''}
      >
        {cardContent}
      </motion.div>
    );
  }
  
  return cardContent;
};

export default Card;
