import { useState, useMemo } from 'react';
import { useDataStore } from '../stores/dataStore';
import { SourceCard } from '../components/Cards/SourceCard';
import { Source, ORIGINS, SPECS, MOISTURE_OPTIONS, Inquiry } from '../types';
import { Search, Filter, Plus, X, Send } from 'lucide-react';
import { formatPrice } from '../utils/format';

export const SourcesPage = () => {
  const { sources, addSource, addInquiry } = useDataStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrigin, setSelectedOrigin] = useState<string>('');
  const [selectedSpec, setSelectedSpec] = useState<string>('');
  const [selectedMoisture, setSelectedMoisture] = useState<number | null>(null);
  const [showFilter, setShowFilter] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedSource, setSelectedSource] = useState<Source | null>(null);
  const [inquiryQuantity, setInquiryQuantity] = useState(1);
  const [inquiryRemark, setInquiryRemark] = useState('');

  const [newSource, setNewSource] = useState({
    origin: '',
    spec: '',
    moisture: 65,
    location: '',
    price: 0,
    quantity: 0,
    unit: '吨',
    description: '',
  });

  const filteredSources = useMemo(() => {
    return sources.filter((source) => {
      if (searchTerm && !source.spec.includes(searchTerm) && !source.origin.includes(searchTerm)) {
        return false;
      }
      if (selectedOrigin && source.origin !== selectedOrigin) {
        return false;
      }
      if (selectedSpec && source.spec !== selectedSpec) {
        return false;
      }
      if (selectedMoisture !== null) {
        if (selectedMoisture === 60 && source.moisture > 60) return false;
        if (selectedMoisture === 70 && (source.moisture <= 60 || source.moisture > 70)) return false;
        if (selectedMoisture === 80 && (source.moisture <= 70 || source.moisture > 80)) return false;
        if (selectedMoisture === 100 && source.moisture <= 80) return false;
      }
      return true;
    });
  }, [sources, searchTerm, selectedOrigin, selectedSpec, selectedMoisture]);

  const handleAddSource = () => {
    const source: Source = {
      id: `source-${Date.now()}`,
      user_id: 'user-1',
      ...newSource,
      status: 'active',
      created_at: new Date().toISOString(),
    };
    addSource(source);
    setShowAddModal(false);
    setNewSource({
      origin: '',
      spec: '',
      moisture: 65,
      location: '',
      price: 0,
      quantity: 0,
      unit: '吨',
      description: '',
    });
  };

  const resetFilters = () => {
    setSelectedOrigin('');
    setSelectedSpec('');
    setSelectedMoisture(null);
    setSearchTerm('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">货源列表</h1>
          <p className="text-gray-500">浏览和筛选大蒜货源信息</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Plus size={20} />
          <span>发布货源</span>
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
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <button
            onClick={() => setShowFilter(!showFilter)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
              showFilter ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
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
                className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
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
                className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">全部规格</option>
                {SPECS.map((spec) => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">水分</label>
              <select
                value={selectedMoisture ?? ''}
                onChange={(e) => setSelectedMoisture(e.target.value ? Number(e.target.value) : null)}
                className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">全部水分</option>
                {MOISTURE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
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
          <span>共 {filteredSources.length} 条货源</span>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSources.map((source) => (
          <SourceCard key={source.id} source={source} onInquire={setSelectedSource} />
        ))}
      </div>

      {filteredSources.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">暂无符合条件的货源</p>
        </div>
      )}

      {selectedSource && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setSelectedSource(null)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">询价 - {selectedSource.spec}</h3>
              <button onClick={() => {
                setSelectedSource(null);
                setInquiryQuantity(1);
                setInquiryRemark('');
              }}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">产地</p>
                  <p className="font-medium">{selectedSource.origin}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">水分</p>
                  <p className="font-medium">{selectedSource.moisture}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">可售数量</p>
                  <p className="font-medium">{selectedSource.quantity} {selectedSource.unit}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">单价</p>
                  <p className="font-medium text-primary-600">{formatPrice(selectedSource.price)} 元/吨</p>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">询价数量 (吨)</label>
                <input
                  type="number"
                  value={inquiryQuantity}
                  onChange={(e) => setInquiryQuantity(Math.min(Number(e.target.value) || 1, selectedSource.quantity))}
                  min="1"
                  max={selectedSource.quantity}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">备注</label>
                <textarea
                  value={inquiryRemark}
                  onChange={(e) => setInquiryRemark(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  rows={3}
                  placeholder="请输入您的询价需求..."
                />
              </div>
              <div className="flex gap-3">
                <button onClick={() => {
                  setSelectedSource(null);
                  setInquiryQuantity(1);
                  setInquiryRemark('');
                }} className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">取消</button>
                <button
                  onClick={() => {
                    const inquiry: Inquiry = {
                      id: `inquiry-${Date.now()}`,
                      source_id: selectedSource.id,
                      buyer_id: 'user-1',
                      quantity: inquiryQuantity,
                      remark: inquiryRemark || undefined,
                      status: 'pending',
                      created_at: new Date().toISOString(),
                      source: selectedSource,
                    };
                    addInquiry(inquiry);
                    setSelectedSource(null);
                    setInquiryQuantity(1);
                    setInquiryRemark('');
                  }}
                  className="flex-1 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  发送询价
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">发布货源</h3>
              <button onClick={() => setShowAddModal(false)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">产地 *</label>
                <select
                  value={newSource.origin}
                  onChange={(e) => setNewSource({ ...newSource, origin: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">请选择产地</option>
                  {ORIGINS.map((origin) => (
                    <option key={origin} value={origin}>{origin}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">规格 *</label>
                <select
                  value={newSource.spec}
                  onChange={(e) => setNewSource({ ...newSource, spec: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">请选择规格</option>
                  {SPECS.map((spec) => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">水分 (%) *</label>
                <input
                  type="number"
                  value={newSource.moisture}
                  onChange={(e) => setNewSource({ ...newSource, moisture: Number(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="请输入水分含量"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">库位位置 *</label>
                <input
                  type="text"
                  value={newSource.location}
                  onChange={(e) => setNewSource({ ...newSource, location: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="请输入库位位置"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">单价 (元/吨) *</label>
                  <input
                    type="number"
                    value={newSource.price}
                    onChange={(e) => setNewSource({ ...newSource, price: Number(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="单价"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">数量 (吨) *</label>
                  <input
                    type="number"
                    value={newSource.quantity}
                    onChange={(e) => setNewSource({ ...newSource, quantity: Number(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="数量"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">备注</label>
                <textarea
                  value={newSource.description}
                  onChange={(e) => setNewSource({ ...newSource, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  rows={3}
                  placeholder="请输入货源描述..."
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={() => setShowAddModal(false)} className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">取消</button>
                <button onClick={handleAddSource} className="flex-1 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">发布货源</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
