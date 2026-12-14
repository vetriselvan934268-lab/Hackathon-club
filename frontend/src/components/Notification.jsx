import { CheckCircle2, XCircle, AlertCircle, Info } from 'lucide-react';

const Notification = ({ type = 'info', message, onClose }) => {
  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-green-400" />,
    error: <XCircle className="w-5 h-5 text-red-400" />,
    warning: <AlertCircle className="w-5 h-5 text-amber-400" />,
    info: <Info className="w-5 h-5 text-blue-400" />,
  };

  const colors = {
    success: 'bg-green-900/20 border-green-500/30 text-green-300',
    error: 'bg-red-900/20 border-red-500/30 text-red-300',
    warning: 'bg-amber-900/20 border-amber-500/30 text-amber-300',
    info: 'bg-blue-900/20 border-blue-500/30 text-blue-300',
  };

  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-lg border ${colors[type] || colors.info} animate-fade-in`}>
      {icons[type] || icons.info}
      <span className="text-sm">{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-auto p-1 hover:bg-white/10 rounded transition"
        >
          <XCircle className="w-4 h-5" />
        </button>
      )}
    </div>
  );
};

export default Notification;