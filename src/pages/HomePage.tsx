import { useDataStore } from '../stores/dataStore';
import { StatCard } from '../components/Cards/StatCard';
import { SourceCard } from '../components/Cards/SourceCard';
import {
  TrendingUp,
  ShoppingBag,
  ShoppingCart,
  FileText,
  BarChart,
  ArrowRight,
  X,
  Send,
} from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler, BarElement } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { formatPrice, formatQuantity } from '../utils/format';
import { Source, Inquiry } from '../types';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler, BarElement);

export const HomePage = () => {
  const { marketStats, priceTrends, sources, addInquiry } = useDataStore();
  const navigate = useNavigate();
  const [selectedSource, setSelectedSource] = useState<Source | null>(null);
  const [inquiryQuantity, setInquiryQuantity] = useState(1);
  const [inquiryRemark, setInquiryRemark] = useState('');

  const priceChartData = {
    labels: priceTrends.map((item) => item.date),
    datasets: [
      {
        label: '价格 (元/吨)',
        data: priceTrends.map((item) => item.price),
        fill: true,
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        borderColor: '#22c55e',
        tension: 0.4,
        pointBackgroundColor: '#22c55e',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
      },
    ],
  };

  const volumeChartData = {
    labels: priceTrends.map((item) => item.date),
    datasets: [
      {
        label: '成交量 (吨)',
        data: priceTrends.map((item) => item.volume),
        backgroundColor: 'rgba(245, 158, 11, 0.8)',
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: {
          color: '#f3f4f6',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  const quickActions = [
    { icon: ShoppingBag, label: '浏览货源', path: '/sources', color: 'bg-green-500' },
    { icon: ShoppingCart, label: '求购大厅', path: '/demands', color: 'bg-blue-500' },
    { icon: FileText, label: '交易工作台', path: '/workbench', color: 'bg-purple-500' },
    { icon: BarChart, label: '数据看板', path: '/dashboard', color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-6 text-white">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
          <div>
            <h1 className="text-2xl font-bold mb-2">今日大蒜行情</h1>
            <p className="text-primary-100">实时掌握市场动态，把握最佳交易时机</p>
          </div>
          <div className="flex items-center gap-2 mt-4 lg:mt-0">
            <TrendingUp size={24} />
            <span className="text-lg">6月10日 16:30 更新</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="今日均价"
          value={`${formatPrice(marketStats.today_price)} 元/吨`}
          change={marketStats.price_change_percent}
          icon={<TrendingUp className="text-green-600" size={20} />}
          color="green"
        />
        <StatCard
          title="成交量"
          value={`${formatQuantity(marketStats.total_volume)}`}
          icon={<ShoppingBag className="text-blue-600" size={20} />}
          color="blue"
        />
        <StatCard
          title="有效货源"
          value={marketStats.active_sources}
          icon={<FileText className="text-orange-600" size={20} />}
          color="orange"
        />
        <StatCard
          title="待处理订单"
          value={marketStats.pending_orders}
          icon={<BarChart className="text-purple-600" size={20} />}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.path}
              onClick={() => navigate(action.path)}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-all group"
            >
              <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <Icon className="text-white" size={24} />
              </div>
              <span className="font-medium text-gray-800">{action.label}</span>
              <ArrowRight className="inline-block ml-2 text-gray-400 group-hover:text-primary-600 transition-colors" size={16} />
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">价格走势</h3>
          <div className="h-64">
            <Line data={priceChartData} options={chartOptions} />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">成交量</h3>
          <div className="h-64">
            <Bar data={volumeChartData} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">最新货源</h3>
          <button
            onClick={() => navigate('/sources')}
            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            查看更多 <ArrowRight size={16} />
          </button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sources.slice(0, 3).map((source) => (
            <SourceCard key={source.id} source={source} onInquire={setSelectedSource} />
          ))}
        </div>
      </div>

      {selectedSource && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => {
          setSelectedSource(null);
          setInquiryQuantity(1);
          setInquiryRemark('');
        }}>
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
                  <p className="font-medium">{formatQuantity(selectedSource.quantity)}</p>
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
    </div>
  );
};
