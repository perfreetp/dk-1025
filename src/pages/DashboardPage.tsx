import { useDataStore } from '../stores/dataStore';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  BarElement,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { TrendingUp, TrendingDown, Package, ShoppingCart, Users, AlertTriangle } from 'lucide-react';
import { formatPrice, formatQuantity } from '../utils/format';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler, BarElement, ArcElement);

export const DashboardPage = () => {
  const { priceTrends, marketStats, sources, demands, orders } = useDataStore();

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

  const originChartData = {
    labels: ['金乡', '邳州', '苍山', '莱芜', '安丘'],
    datasets: [
      {
        data: [35, 25, 20, 12, 8],
        backgroundColor: ['#22c55e', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'],
        borderWidth: 0,
      },
    ],
  };

  const orderStatusData = {
    labels: ['待处理', '定金已付', '已验货', '尾款已付', '已完成'],
    datasets: [
      {
        data: [8, 12, 15, 6, 4],
        backgroundColor: ['#eab308', '#3b82f6', '#8b5cf6', '#06b6d4', '#22c55e'],
        borderWidth: 0,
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

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
    },
  };

  const specStats = [
    { spec: '5.0cm以上', count: 45, avgPrice: 8500, change: 2.3 },
    { spec: '4.5-5.0cm', count: 38, avgPrice: 7200, change: -1.2 },
    { spec: '4.0-4.5cm', count: 28, avgPrice: 6500, change: 0.8 },
    { spec: '3.5-4.0cm', count: 14, avgPrice: 5800, change: -0.5 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">数据看板</h1>
        <p className="text-gray-500">实时数据分析和业务洞察</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-100 text-sm">今日均价</p>
              <p className="text-2xl font-bold mt-1">{formatPrice(marketStats.today_price)} <span className="text-sm font-normal">元/吨</span></p>
            </div>
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${marketStats.price_change >= 0 ? 'bg-red-500/30' : 'bg-green-500/30'}`}>
              {marketStats.price_change >= 0 ? (
                <TrendingUp size={20} />
              ) : (
                <TrendingDown size={20} />
              )}
            </div>
          </div>
          <p className={`text-sm mt-2 ${marketStats.price_change >= 0 ? 'text-red-200' : 'text-green-200'}`}>
            {marketStats.price_change >= 0 ? '+' : ''}{marketStats.price_change_percent}% 较昨日
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">成交量</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">{formatQuantity(marketStats.total_volume)}</p>
            </div>
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Package size={20} className="text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">有效货源</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">{marketStats.active_sources}</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <ShoppingCart size={20} className="text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">待处理订单</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">{marketStats.pending_orders}</p>
            </div>
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <AlertTriangle size={20} className="text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">价格走势</h3>
          <div className="h-72">
            <Line data={priceChartData} options={chartOptions} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">产地分布</h3>
          <div className="h-72 flex items-center justify-center">
            <Doughnut data={originChartData} options={doughnutOptions} />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">成交量趋势</h3>
          <div className="h-64">
            <Bar data={volumeChartData} options={chartOptions} />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">订单状态分布</h3>
          <div className="h-64 flex items-center justify-center">
            <Doughnut data={orderStatusData} options={doughnutOptions} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">规格行情</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {specStats.map((stat) => (
            <div key={stat.spec} className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-700 mb-2">{stat.spec}</p>
              <p className="text-xl font-bold text-primary-600">{formatPrice(stat.avgPrice)}</p>
              <p className="text-xs mt-1">
                <span className={`${stat.change >= 0 ? 'text-red-500' : 'text-green-500'}`}>
                  {stat.change >= 0 ? '+' : ''}{stat.change}%
                </span>
                <span className="text-gray-400 ml-1">| {stat.count} 条货源</span>
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">最新货源</h3>
          <div className="space-y-3">
            {sources.slice(0, 5).map((source) => (
              <div key={source.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                <div>
                  <p className="font-medium text-gray-800">{source.spec}</p>
                  <p className="text-sm text-gray-500">{source.origin} | {source.location}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary-600">{formatPrice(source.price)}</p>
                  <p className="text-xs text-gray-500">{formatQuantity(source.quantity)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">最新求购</h3>
          <div className="space-y-3">
            {demands.slice(0, 5).map((demand) => (
              <div key={demand.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                <div>
                  <p className="font-medium text-gray-800">{demand.spec}</p>
                  <p className="text-sm text-gray-500">{demand.origin || '不限产地'} | {formatQuantity(demand.quantity)}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-blue-600">
                    {demand.price ? formatPrice(demand.price) : '面议'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
