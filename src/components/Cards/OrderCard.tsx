import { Package, DollarSign, Calendar, Truck } from 'lucide-react';
import { Order } from '../../types';
import { formatPrice, formatQuantity, formatDateTime, getStatusText, getStatusColor } from '../../utils/format';

interface OrderCardProps {
  order: Order;
  onView: (order: Order) => void;
}

export const OrderCard = ({ order, onView }: OrderCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-gray-500 mb-1">订单编号</p>
          <p className="text-lg font-semibold text-gray-800">{order.id.split('-')[1].toUpperCase()}</p>
        </div>
        <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
          {getStatusText(order.status)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <Package size={16} className="text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">规格</p>
            <p className="text-sm font-medium text-gray-800">{order.source?.spec || '-'}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <DollarSign size={16} className="text-primary-500" />
          <div>
            <p className="text-xs text-gray-500">单价</p>
            <p className="text-sm font-medium text-gray-800">{formatPrice(order.price)} 元/吨</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Truck size={16} className="text-orange-500" />
          <div>
            <p className="text-xs text-gray-500">数量</p>
            <p className="text-sm font-medium text-gray-800">{formatQuantity(order.quantity)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Calendar size={16} className="text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">下单时间</p>
            <p className="text-sm font-medium text-gray-800">{formatDateTime(order.created_at)}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div>
          <p className="text-xs text-gray-500">订单金额</p>
          <p className="text-xl font-bold text-primary-600">{formatPrice(order.total_amount)} 元</p>
        </div>
        <button
          onClick={() => onView(order)}
          className="px-4 py-2 border border-primary-500 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors"
        >
          查看详情
        </button>
      </div>
    </div>
  );
};
