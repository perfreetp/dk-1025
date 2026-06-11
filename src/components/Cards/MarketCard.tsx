import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { formatPrice, getPriceChangeClass } from '../../utils/format';

interface MarketCardProps {
  title: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  color: string;
}

export const MarketCard = ({ title, price, change, changePercent, volume, color }: MarketCardProps) => {
  const ChangeIcon = change > 0 ? TrendingUp : change < 0 ? TrendingDown : Minus;
  const changeClass = getPriceChangeClass(change);

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-600 font-medium">{title}</h3>
        <div className={`w-3 h-3 rounded-full ${color}`}></div>
      </div>
      <div className="mb-2">
        <span className="text-3xl font-bold text-gray-800">{formatPrice(price)}</span>
        <span className="text-sm text-gray-500 ml-2">元/吨</span>
      </div>
      <div className={`flex items-center gap-1 text-sm ${changeClass}`}>
        <ChangeIcon size={16} />
        <span>{change > 0 ? '+' : ''}{change}</span>
        <span>({changePercent > 0 ? '+' : ''}{changePercent.toFixed(2)}%)</span>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-sm text-gray-500">成交量: <span className="text-gray-700">{volume} 吨</span></p>
      </div>
    </div>
  );
};
