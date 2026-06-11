import { useState } from 'react';
import { useDataStore } from '../stores/dataStore';
import { OrderCard } from '../components/Cards/OrderCard';
import { Order } from '../types';
import { FileText, Upload, Star, Check, X } from 'lucide-react';
import { formatPrice, formatQuantity, formatDateTime, getStatusText, getStatusColor } from '../utils/format';

const statusTabs = [
  { key: 'all', label: '全部' },
  { key: 'pending', label: '待处理' },
  { key: 'deposit_paid', label: '定金已付' },
  { key: 'inspected', label: '已验货' },
  { key: 'balance_paid', label: '尾款已付' },
  { key: 'completed', label: '已完成' },
];

export const WorkbenchPage = () => {
  const { orders, updateOrderStatus, addReview } = useDataStore();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const filteredOrders = activeTab === 'all' ? orders : orders.filter((order) => order.status === activeTab);

  const handlePayDeposit = (order: Order) => {
    updateOrderStatus(order.id, 'deposit_paid');
    setSelectedOrder(null);
  };

  const handleUploadInspection = (order: Order) => {
    updateOrderStatus(order.id, 'inspected');
    setSelectedOrder(null);
  };

  const handlePayBalance = (order: Order) => {
    updateOrderStatus(order.id, 'balance_paid');
    setSelectedOrder(null);
  };

  const handleComplete = (order: Order) => {
    updateOrderStatus(order.id, 'completed');
    setSelectedOrder(null);
  };

  const handleSubmitReview = () => {
    if (!selectedOrder) return;
    addReview({
      id: `review-${Date.now()}`,
      order_id: selectedOrder.id,
      reviewer_id: 'user-1',
      target_id: selectedOrder.seller_id,
      rating: reviewRating,
      comment: reviewComment,
      created_at: new Date().toISOString(),
    });
    setShowReviewModal(false);
    setReviewRating(5);
    setReviewComment('');
    setSelectedOrder(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">交易工作台</h1>
        <p className="text-gray-500">管理您的订单和交易流程</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {statusTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.key
                  ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              {tab.label}
              {tab.key !== 'all' && (
                <span className="ml-2 px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-full">
                  {orders.filter((o) => o.status === tab.key).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredOrders.map((order) => (
          <OrderCard key={order.id} order={order} onView={setSelectedOrder} />
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">暂无{activeTab !== 'all' ? getStatusText(activeTab) : ''}订单</p>
        </div>
      )}

      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setSelectedOrder(null)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">订单详情</h3>
              <button onClick={() => setSelectedOrder(null)}><X size={20} className="text-gray-500" /></button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3">订单信息</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">订单编号</span>
                    <span className="font-medium">{selectedOrder.id.split('-')[1].toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">状态</span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(selectedOrder.status)}`}>
                      {getStatusText(selectedOrder.status)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">下单时间</span>
                    <span>{formatDateTime(selectedOrder.created_at)}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3">商品信息</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">规格</span>
                    <span className="font-medium">{selectedOrder.source?.spec}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">产地</span>
                    <span>{selectedOrder.source?.origin}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">数量</span>
                    <span>{formatQuantity(selectedOrder.quantity)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">单价</span>
                    <span className="text-primary-600 font-medium">{formatPrice(selectedOrder.price)} 元/吨</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3">卖家信息</h4>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    {selectedOrder.seller?.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{selectedOrder.seller?.name}</p>
                    <p className="text-sm text-gray-500">{selectedOrder.seller?.company}</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3">买家信息</h4>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    {selectedOrder.buyer?.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{selectedOrder.buyer?.name}</p>
                    <p className="text-sm text-gray-500">{selectedOrder.buyer?.company}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="text-sm font-semibold text-gray-700 mb-3">金额明细</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-500">商品金额</span>
                  <span>{formatPrice(selectedOrder.total_amount)} 元</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">定金 (20%)</span>
                  <span>{formatPrice(selectedOrder.total_amount * 0.2)} 元</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">尾款</span>
                  <span>{formatPrice(selectedOrder.total_amount * 0.8)} 元</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-200">
                  <span className="font-medium">合计</span>
                  <span className="text-xl font-bold text-primary-600">{formatPrice(selectedOrder.total_amount)} 元</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              {selectedOrder.status === 'pending' && (
                <button
                  onClick={() => handlePayDeposit(selectedOrder)}
                  className="flex-1 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  支付定金
                </button>
              )}
              {selectedOrder.status === 'deposit_paid' && (
                <button
                  onClick={() => handleUploadInspection(selectedOrder)}
                  className="flex-1 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Upload size={16} />
                  上传验货照片
                </button>
              )}
              {selectedOrder.status === 'inspected' && (
                <button
                  onClick={() => handlePayBalance(selectedOrder)}
                  className="flex-1 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors"
                >
                  支付尾款
                </button>
              )}
              {selectedOrder.status === 'balance_paid' && (
                <button
                  onClick={() => handleComplete(selectedOrder)}
                  className="flex-1 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  确认完成
                </button>
              )}
              {selectedOrder.status === 'completed' && (
                <button
                  onClick={() => setShowReviewModal(true)}
                  className="flex-1 py-2 bg-gold-500 text-white rounded-lg hover:bg-gold-600 transition-colors flex items-center justify-center gap-2"
                >
                  <Star size={16} />
                  评价交易方
                </button>
              )}
              {selectedOrder.status !== 'completed' && (
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  关闭
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {showReviewModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowReviewModal(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-gray-800 mb-4">评价交易方</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">评分</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setReviewRating(star)}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                        reviewRating >= star
                          ? 'bg-gold-100 text-gold-500'
                          : 'bg-gray-100 text-gray-300 hover:bg-gray-200'
                      }`}
                    >
                      <Star size={20} fill={reviewRating >= star ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">评价内容</label>
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  rows={4}
                  placeholder="请输入您的评价..."
                />
              </div>
              <div className="flex gap-3">
                <button onClick={() => setShowReviewModal(false)} className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">取消</button>
                <button onClick={handleSubmitReview} className="flex-1 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center justify-center gap-2">
                  <Check size={16} />
                  提交评价
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
