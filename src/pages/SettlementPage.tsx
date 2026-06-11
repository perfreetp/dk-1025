import { useState } from 'react';
import { useDataStore } from '../stores/dataStore';
import { CreditCard, Wallet, Banknote, Check, X, FileText } from 'lucide-react';
import { formatPrice, formatDateTime, getStatusText, getStatusColor } from '../utils/format';

const settlementStats = [
  { label: '待收定金', value: '¥ 16,600', color: 'bg-yellow-100 text-yellow-600' },
  { label: '待收尾款', value: '¥ 66,400', color: 'bg-blue-100 text-blue-600' },
  { label: '已完成结算', value: '¥ 261,000', color: 'bg-green-100 text-green-600' },
  { label: '本月交易', value: '8 笔', color: 'bg-purple-100 text-purple-600' },
];

const mockTransactions = [
  { id: 'tx-1', type: 'deposit', orderId: 'ORDER-001', amount: 16600, status: 'paid', date: '2024-06-10 11:30' },
  { id: 'tx-2', type: 'deposit', orderId: 'ORDER-003', amount: 38400, status: 'paid', date: '2024-06-08 16:00' },
  { id: 'tx-3', type: 'balance', orderId: 'ORDER-003', amount: 153600, status: 'paid', date: '2024-06-10 14:00' },
  { id: 'tx-4', type: 'deposit', orderId: 'ORDER-002', amount: 25800, status: 'pending', date: '2024-06-09 15:00' },
];

export const SettlementPage = () => {
  const { settlements } = useDataStore();
  const [activeTab, setActiveTab] = useState<'deposit' | 'balance' | 'history'>('deposit');
  const [selectedSettlement, setSelectedSettlement] = useState(settlements[0] || null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">资金结算</h1>
        <p className="text-gray-500">管理定金、尾款和交易结算</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {settlementStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
            <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex border-b border-gray-100">
          <button
            onClick={() => setActiveTab('deposit')}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
              activeTab === 'deposit'
                ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Wallet size={18} />
            定金管理
          </button>
          <button
            onClick={() => setActiveTab('balance')}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
              activeTab === 'balance'
                ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Banknote size={18} />
            尾款结算
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
              activeTab === 'history'
                ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <FileText size={18} />
            结算记录
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'deposit' && (
            <div className="space-y-4">
              {settlements.map((settlement) => (
                <div
                  key={settlement.id}
                  onClick={() => setSelectedSettlement(settlement)}
                  className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-colors ${
                    selectedSettlement?.id === settlement.id
                      ? 'bg-primary-50 ring-2 ring-primary-200'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      settlement.deposit_status === 'paid' ? 'bg-green-100' : 'bg-yellow-100'
                    }`}>
                      {settlement.deposit_status === 'paid' ? (
                        <Check size={20} className="text-green-600" />
                      ) : (
                        <Wallet size={20} className="text-yellow-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">订单 {settlement.order_id.split('-')[1].toUpperCase()}</p>
                      <p className="text-sm text-gray-500">{formatDateTime(settlement.created_at)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-primary-600">{formatPrice(settlement.deposit)} 元</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(settlement.deposit_status)}`}>
                      {getStatusText(settlement.deposit_status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'balance' && (
            <div className="space-y-4">
              {settlements.map((settlement) => (
                <div
                  key={settlement.id}
                  onClick={() => setSelectedSettlement(settlement)}
                  className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-colors ${
                    selectedSettlement?.id === settlement.id
                      ? 'bg-primary-50 ring-2 ring-primary-200'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      settlement.balance_status === 'paid' ? 'bg-green-100' : 'bg-blue-100'
                    }`}>
                      {settlement.balance_status === 'paid' ? (
                        <Check size={20} className="text-green-600" />
                      ) : (
                        <Banknote size={20} className="text-blue-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">订单 {settlement.order_id.split('-')[1].toUpperCase()}</p>
                      <p className="text-sm text-gray-500">{formatDateTime(settlement.updated_at)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-primary-600">{formatPrice(settlement.balance)} 元</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(settlement.balance_status)}`}>
                      {getStatusText(settlement.balance_status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">交易编号</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">类型</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">关联订单</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">金额</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">状态</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">交易时间</th>
                  </tr>
                </thead>
                <tbody>
                  {mockTransactions.map((tx) => (
                    <tr key={tx.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-800">{tx.id.toUpperCase()}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          tx.type === 'deposit' ? 'bg-yellow-100 text-yellow-600' : 'bg-blue-100 text-blue-600'
                        }`}>
                          {tx.type === 'deposit' ? '定金' : '尾款'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{tx.orderId}</td>
                      <td className="py-3 px-4 text-sm font-medium text-right text-primary-600">
                        +{formatPrice(tx.amount)}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(tx.status)}`}>
                          {getStatusText(tx.status)}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500 text-right">{tx.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {selectedSettlement && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setSelectedSettlement(null)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">结算详情</h3>
              <button onClick={() => setSelectedSettlement(null)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-500">订单编号</span>
                <span className="font-medium">{selectedSettlement.order_id.split('-')[1].toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">订单金额</span>
                <span className="font-medium text-primary-600">{formatPrice(selectedSettlement.total_amount)} 元</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">定金</span>
                <div className="text-right">
                  <span className="font-medium">{formatPrice(selectedSettlement.deposit)} 元</span>
                  <span className={`ml-2 px-2 py-0.5 text-xs rounded-full ${getStatusColor(selectedSettlement.deposit_status)}`}>
                    {getStatusText(selectedSettlement.deposit_status)}
                  </span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">尾款</span>
                <div className="text-right">
                  <span className="font-medium">{formatPrice(selectedSettlement.balance)} 元</span>
                  <span className={`ml-2 px-2 py-0.5 text-xs rounded-full ${getStatusColor(selectedSettlement.balance_status)}`}>
                    {getStatusText(selectedSettlement.balance_status)}
                  </span>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-100">
                <button className="w-full py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center justify-center gap-2">
                  <CreditCard size={16} />
                  在线支付
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
