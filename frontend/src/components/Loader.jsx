import { Loader2 } from 'lucide-react';

const Loader = ({ className = '', size = 'medium' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <Loader2 className={`animate-spin ${sizeClasses[size] || sizeClasses.medium}`} />
    </div>
  );
};

export default Loader;