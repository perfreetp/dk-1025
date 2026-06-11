import { useState, useMemo } from 'react';
import { useDataStore } from '../stores/dataStore';
import { Demand, ORIGINS, SPECS, Quote } from '../types';
import { Search, Filter, Plus, X, MapPin, Droplets, Package, Calendar, MessageCircle, Send } from 'lucide-react';
import { formatPrice, formatQuantity, formatDate, getRoleText } from '../utils/format';

interface DemandCardProps {
  demand: Demand;
  onQuote: (demand: Demand) => void;
}

const DemandCard = ({ demand, onQuote }: DemandCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full mb-2">
            求购
          </span>
          <h3 className="text-lg font-semibold text-gray-800">{demand.spec}</h3>
        </div>
        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
          有效
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {demand.origin && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin size={16} className="text-red-500" />
            <span>{demand.origin}产地</span>
          </div>
        )}
        {demand.moisture && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Droplets size={16} className="text-blue-500" />
            <span>水分: {demand.moisture}%</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Package size={16} className="text-orange-500" />
          <span>{formatQuantity(demand.quantity)}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar size={16} className="text-gray-400" />
          <span>{formatDate(demand.created_at)}</span>
        </div>
      </div>

      {demand.user && (
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs">
            {demand.user.name.charAt(0)}
          </div>
          <span>{demand.user.company}</span>
          <span className="text-xs bg-gray-100 px-2 py-0.5 rounded">{getRoleText(demand.user.role)}</span>
        </div>
      )}

      <div className="flex justify-between items-center">
        <div>
          {demand.price ? (
            <>
              <span className="text-2xl font-bold text-blue-600">{formatPrice(demand.price)}</span>
              <span className="text-sm text-gray-500 ml-1">元/吨</span>
            </>
          ) : (
            <span className="text-lg text-gray-500">价格面议</span>
          )}
        </div>
        <button
          onClick={() => onQuote(demand)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <MessageCircle size={16} />
          <span>报价</span>
        </button>
      </div>
    </div>
  );
};

export const DemandsPage = () => {
  const { demands, addDemand, addQuote } = useDataStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrigin, setSelectedOrigin] = useState<string>('');
  const [selectedSpec, setSelectedSpec] = useState<string>('');
  const [showFilter, setShowFilter] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedDemand, setSelectedDemand] = useState<Demand | null>(null);
  const [quotePrice, setQuotePrice] = useState(0);
  const [quoteQuantity, setQuoteQuantity] = useState(0);
  const [quoteRemark, setQuoteRemark] = useState('');

  const [newDemand, setNewDemand] = useState({
    origin: '',
    spec: '',
    moisture: 0,
    quantity: 0,
    unit: '吨',
    price: 0,
    description: '',
  });

  const filteredDemands = useMemo(() => {
    return demands.filter((demand) => {
      if (searchTerm && !demand.spec.includes(searchTerm) && !demand.origin?.includes(searchTerm)) {
        return false;
      }
      if (selectedOrigin && demand.origin !== selectedOrigin) {
        return false;
      }
      if (selectedSpec && demand.spec !== selectedSpec) {
        return false;
      }
      return true;
    });
  }, [demands, searchTerm, selectedOrigin, selectedSpec]);

  const handleAddDemand = () => {
    const demand: Demand = {
      id: `demand-${Date.now()}`,
      user_id: 'user-1',
      ...newDemand,
      price: newDemand.price || undefined,
      moisture: newDemand.moisture || undefined,
      origin: newDemand.origin || undefined,
      status: 'active',
      created_at: new Date().toISOString(),
    };
    addDemand(demand);
    setShowAddModal(false);
    setNewDemand({
      origin: '',
      spec: '',
      moisture: 0,
      quantity: 0,
      unit: '吨',
      price: 0,
      description: '',
    });
  };

  const resetFilters = () => {
    setSelectedOrigin('');
    setSelectedSpec('');
    setSearchTerm('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">求购大厅</h1>
          <p className="text-gray-500">浏览和响应大蒜求购信息</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          <span>发布求购</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="搜索规格、产地..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={() => setShowFilter(!showFilter)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
              showFilter ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Filter size={18} />
            <span>筛选</span>
          </button>
        </div>

        {showFilter && (
          <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-gray-100">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">产地</label>
              <select
                value={selectedOrigin}
                onChange={(e) => setSelectedOrigin(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">全部产地</option>
                {ORIGINS.map((origin) => (
                  <option key={origin} value={origin}>{origin}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">规格</label>
              <select
                value={selectedSpec}
                onChange={(e) => setSelectedSpec(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">全部规格</option>
                {SPECS.map((spec) => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={resetFilters}
                className="px-3 py-2 text-gray-600 hover:text-gray-800"
              >
                重置筛选
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
          <span>共 {filteredDemands.length} 条求购</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDemands.map((demand) => (
          <DemandCard key={demand.id} demand={demand} onQuote={setSelectedDemand} />
        ))}
      </div>

      {filteredDemands.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">暂无符合条件的求购信息</p>
        </div>
      )}

      {selectedDemand && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setSelectedDemand(null)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">报价 - {selectedDemand.spec}</h3>
              <button onClick={() => {
                setSelectedDemand(null);
                setQuotePrice(0);
                setQuoteQuantity(0);
                setQuoteRemark('');
              }}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">产地</p>
                  <p className="font-medium">{selectedDemand.origin || '不限'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">水分</p>
                  <p className="font-medium">{selectedDemand.moisture ? `${selectedDemand.moisture}%` : '不限'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">求购数量</p>
                  <p className="font-medium">{formatQuantity(selectedDemand.quantity)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">期望价格</p>
                  <p className="font-medium text-blue-600">{selectedDemand.price ? `${formatPrice(selectedDemand.price)} 元/吨` : '面议'}</p>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">报价 (元/吨)</label>
                <input
                  type="number"
                  value={quotePrice || ''}
                  onChange={(e) => setQuotePrice(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入报价"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">可供应数量 (吨)</label>
                <input
                  type="number"
                  value={quoteQuantity || ''}
                  onChange={(e) => setQuoteQuantity(Math.min(Number(e.target.value) || 1, selectedDemand.quantity))}
                  min="1"
                  max={selectedDemand.quantity}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入可供应数量"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">备注</label>
                <textarea
                  value={quoteRemark}
                  onChange={(e) => setQuoteRemark(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="请输入报价说明..."
                />
              </div>
              <div className="flex gap-3">
                <button onClick={() => {
                  setSelectedDemand(null);
                  setQuotePrice(0);
                  setQuoteQuantity(0);
                  setQuoteRemark('');
                }} className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">取消</button>
                <button
                  onClick={() => {
                    const quote: Quote = {
                      id: `quote-${Date.now()}`,
                      demand_id: selectedDemand.id,
                      seller_id: 'user-1',
                      price: quotePrice,
                      quantity: quoteQuantity,
                      remark: quoteRemark || undefined,
                      status: 'pending',
                      created_at: new Date().toISOString(),
                      demand: selectedDemand,
                    };
                    addQuote(quote);
                    setSelectedDemand(null);
                    setQuotePrice(0);
                    setQuoteQuantity(0);
                    setQuoteRemark('');
                  }}
                  className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  发送报价
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-lg mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">发布求购</h3>
              <button onClick={() => setShowAddModal(false)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">产地</label>
                <select
                  value={newDemand.origin}
                  onChange={(e) => setNewDemand({ ...newDemand, origin: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">不限产地</option>
                  {ORIGINS.map((origin) => (
                    <option key={origin} value={origin}>{origin}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">规格 *</label>
                <select
                  value={newDemand.spec}
                  onChange={(e) => setNewDemand({ ...newDemand, spec: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">请选择规格</option>
                  {SPECS.map((spec) => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">水分 (%)</label>
                <input
                  type="number"
                  value={newDemand.moisture || ''}
                  onChange={(e) => setNewDemand({ ...newDemand, moisture: Number(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入水分要求"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">求购数量 (吨) *</label>
                  <input
                    type="number"
                    value={newDemand.quantity}
                    onChange={(e) => setNewDemand({ ...newDemand, quantity: Number(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="数量"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">期望价格 (元/吨)</label>
                  <input
                    type="number"
                    value={newDemand.price || ''}
                    onChange={(e) => setNewDemand({ ...newDemand, price: Number(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="价格面议"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">备注</label>
                <textarea
                  value={newDemand.description}
                  onChange={(e) => setNewDemand({ ...newDemand, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="请输入求购要求..."
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={() => setShowAddModal(false)} className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">取消</button>
                <button onClick={handleAddDemand} className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">发布求购</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
