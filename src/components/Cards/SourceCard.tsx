import { MapPin, Droplets, Package, Calendar, MessageCircle } from 'lucide-react';
import { Source } from '../../types';
import { formatPrice, formatQuantity, formatDate, getRoleText } from '../../utils/format';

interface SourceCardProps {
  source: Source;
  onInquire: (source: Source) => void;
}

export const SourceCard = ({ source, onInquire }: SourceCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="inline-block px-2 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full mb-2">
            {source.origin}产地
          </span>
          <h3 className="text-lg font-semibold text-gray-800">{source.spec}</h3>
        </div>
        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
          有效
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Droplets size={16} className="text-blue-500" />
          <span>水分: {source.moisture}%</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Package size={16} className="text-orange-500" />
          <span>{formatQuantity(source.quantity)}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin size={16} className="text-red-500" />
          <span className="truncate">{source.location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar size={16} className="text-gray-400" />
          <span>{formatDate(source.created_at)}</span>
        </div>
      </div>

      {source.user && (
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs">
            {source.user.name.charAt(0)}
          </div>
          <span>{source.user.company}</span>
          <span className="text-xs bg-gray-100 px-2 py-0.5 rounded">{getRoleText(source.user.role)}</span>
        </div>
      )}

      <div className="flex justify-between items-center">
        <div>
          <span className="text-2xl font-bold text-primary-600">{formatPrice(source.price)}</span>
          <span className="text-sm text-gray-500 ml-1">元/吨</span>
        </div>
        <button
          onClick={() => onInquire(source)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <MessageCircle size={16} />
          <span>询价</span>
        </button>
      </div>
    </div>
  );
};
