import { useState } from 'react';
import { useDataStore } from '../stores/dataStore';
import { Warehouse, Truck, Calendar, MapPin, Check, X, Clock, Edit } from 'lucide-react';
import { formatQuantity, formatDateTime, getStatusText, getStatusColor } from '../utils/format';
import { SourcesPage } from './SourcesPage';
import { Source, OutboundReservation, Logistics } from '../types';

const warehouseStats = [
  { label: '总库存量', value: '1,250 吨', color: 'bg-green-100 text-green-600' },
  { label: '可用库位', value: '85 个', color: 'bg-blue-100 text-blue-600' },
  { label: '今日出库', value: '35 吨', color: 'bg-orange-100 text-orange-600' },
  { label: '今日入库', value: '20 吨', color: 'bg-purple-100 text-purple-600' },
];

const mockInventory = [
  { id: 'inv-1', origin: '金乡', spec: '5.0cm以上', quantity: 250, location: 'A区-01', moisture: 65 },
  { id: 'inv-2', origin: '邳州', spec: '4.5-5.0cm', quantity: 320, location: 'A区-02', moisture: 68 },
  { id: 'inv-3', origin: '苍山', spec: '4.0-4.5cm', quantity: 180, location: 'B区-01', moisture: 72 },
  { id: 'inv-4', origin: '金乡', spec: '3.5-4.0cm', quantity: 500, location: 'C区-01', moisture: 70 },
];

export const WarehousePage = () => {
  const { logistics, orders, reservations, addReservation, updateOrderStatus, updateLogistics, addLogistics } = useDataStore();
  const [activeTab, setActiveTab] = useState<'inventory' | 'outbound' | 'logistics'>('inventory');
  const [showOutboundModal, setShowOutboundModal] = useState(false);
  const [showLogisticsEditModal, setShowLogisticsEditModal] = useState(false);
  const [selectedLogistics, setSelectedLogistics] = useState<Logistics | null>(logistics[0] || null);
  const [outboundForm, setOutboundForm] = useState({
    orderId: '',
    date: '',
    time: '',
    vehicle: '',
    driver: '',
    phone: '',
  });
  const [logisticsEditForm, setLogisticsEditForm] = useState({
    vehicle: '',
    driver_name: '',
    driver_phone: '',
    location: '',
  });

  const pendingOrders = orders.filter((o) => ['balance_paid', 'outbound'].includes(o.status));

  const handleSubmitOutbound = () => {
    if (!outboundForm.orderId || !outboundForm.date || !outboundForm.time) return;

    const reservation: OutboundReservation = {
      id: `reservation-${Date.now()}`,
      order_id: outboundForm.orderId,
      date: outboundForm.date,
      time: outboundForm.time,
      vehicle: outboundForm.vehicle || undefined,
      driver_name: outboundForm.driver || undefined,
      driver_phone: outboundForm.phone || undefined,
      status: 'pending',
      created_at: new Date().toISOString(),
    };

    addReservation(reservation);
    updateOrderStatus(outboundForm.orderId, 'outbound');

    const order = orders.find(o => o.id === outboundForm.orderId);
    if (order) {
      const newLogistics: Logistics = {
        id: `logistics-${Date.now()}`,
        order_id: outboundForm.orderId,
        carrier: '待安排',
        vehicle: outboundForm.vehicle || undefined,
        driver_name: outboundForm.driver || undefined,
        driver_phone: outboundForm.phone || undefined,
        status: 'pending',
        tracking_number: `DB${Date.now().toString().slice(-8)}`,
        location: {
          latitude: 35.0,
          longitude: 116.5,
          address: '仓库待出库',
        },
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      addLogistics(newLogistics);
    }

    setShowOutboundModal(false);
    setOutboundForm({
      orderId: '',
      date: '',
      time: '',
      vehicle: '',
      driver: '',
      phone: '',
    });
  };

  const handleOpenLogisticsEdit = (log: Logistics) => {
    setSelectedLogistics(log);
    setLogisticsEditForm({
      vehicle: log.vehicle || '',
      driver_name: log.driver_name || '',
      driver_phone: log.driver_phone || '',
      location: log.location.address,
    });
    setShowLogisticsEditModal(true);
  };

  const handleSubmitLogisticsEdit = () => {
    if (!selectedLogistics) return;

    updateLogistics(selectedLogistics.id, {
      vehicle: logisticsEditForm.vehicle || undefined,
      driver_name: logisticsEditForm.driver_name || undefined,
      driver_phone: logisticsEditForm.driver_phone || undefined,
      location: {
        ...selectedLogistics.location,
        address: logisticsEditForm.location,
      },
    });

    setShowLogisticsEditModal(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">仓储物流</h1>
        <p className="text-gray-500">管理库存、预约出库和物流追踪</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {warehouseStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
            <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex border-b border-gray-100">
          <button
            onClick={() => setActiveTab('inventory')}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
              activeTab === 'inventory'
                ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Warehouse size={18} />
            库存管理
          </button>
          <button
            onClick={() => setActiveTab('outbound')}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
              activeTab === 'outbound'
                ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Truck size={18} />
            出库预约
          </button>
          <button
            onClick={() => setActiveTab('logistics')}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
              activeTab === 'logistics'
                ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <MapPin size={18} />
            物流轨迹
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'inventory' && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">产地</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">规格</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">水分</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">库位</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">库存数量</th>
                  </tr>
                </thead>
                <tbody>
                  {mockInventory.map((item) => (
                    <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-800">{item.origin}</td>
                      <td className="py-3 px-4 text-sm text-gray-800">{item.spec}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{item.moisture}%</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{item.location}</td>
                      <td className="py-3 px-4 text-sm font-medium text-primary-600">{formatQuantity(item.quantity)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'outbound' && (
            <div className="space-y-4">
              <button
                onClick={() => setShowOutboundModal(true)}
                className="w-full py-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors flex flex-col items-center gap-2 text-gray-500 hover:text-primary-600"
              >
                <Calendar size={24} />
                <span>预约出库</span>
              </button>

              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-gray-700">预约记录</h4>
                {reservations.length > 0 ? (
                  <div className="space-y-3">
                    {reservations.map((reservation) => {
                      const order = orders.find((o) => o.id === reservation.order_id);
                      return (
                        <div key={reservation.id} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">预约单 {reservation.id.split('-')[1].toUpperCase()}</span>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                              reservation.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                              reservation.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {reservation.status === 'pending' ? '待确认' :
                               reservation.status === 'confirmed' ? '已确认' : '已完成'}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <div>
                              <span className="text-gray-500">订单:</span>
                              <span className="ml-1">{order?.id.split('-')[1].toUpperCase()}</span>
                            </div>
                            <div>
                              <span className="text-gray-500">规格:</span>
                              <span className="ml-1">{order?.source?.spec}</span>
                            </div>
                            <div>
                              <span className="text-gray-500">日期:</span>
                              <span className="ml-1">{reservation.date} {reservation.time}</span>
                            </div>
                            {reservation.vehicle && (
                              <div>
                                <span className="text-gray-500">车辆:</span>
                                <span className="ml-1">{reservation.vehicle}</span>
                              </div>
                            )}
                            {reservation.driver_name && (
                              <div>
                                <span className="text-gray-500">司机:</span>
                                <span className="ml-1">{reservation.driver_name}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">暂无预约记录</p>
                )}
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-gray-700">待出库订单</h4>
                {pendingOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">订单 {order.id.split('-')[1].toUpperCase()}</p>
                      <p className="text-sm text-gray-500">{order.source?.spec} x {formatQuantity(order.quantity)}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'logistics' && (
            <div className="grid md:grid-cols-2 gap-4">
              {logistics.map((log) => (
                <div
                  key={log.id}
                  className={`bg-gray-50 rounded-lg p-4 ${
                    selectedLogistics?.id === log.id ? 'ring-2 ring-primary-500' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-medium">运单号: {log.tracking_number}</span>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(log.status)}`}>
                        {getStatusText(log.status)}
                      </span>
                      <button
                        onClick={() => handleOpenLogisticsEdit(log)}
                        className="p-1 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded"
                      >
                        <Edit size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Truck size={14} className="text-gray-400" />
                      <span>{log.carrier} - {log.vehicle}</span>
                    </div>
                    {log.driver_name && (
                      <div className="flex items-center gap-2">
                        <Clock size={14} className="text-gray-400" />
                        <span>司机: {log.driver_name} {log.driver_phone}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-gray-400" />
                      <span>{log.location.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-gray-400" />
                      <span>更新时间: {formatDateTime(log.updated_at)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showOutboundModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowOutboundModal(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-lg mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">预约出库</h3>
              <button onClick={() => setShowOutboundModal(false)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">选择订单 *</label>
                <select
                  value={outboundForm.orderId}
                  onChange={(e) => setOutboundForm({ ...outboundForm, orderId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">请选择订单</option>
                  {pendingOrders.map((order) => (
                    <option key={order.id} value={order.id}>
                      {order.id.split('-')[1].toUpperCase()} - {order.source?.spec}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">预约日期 *</label>
                  <input
                    type="date"
                    value={outboundForm.date}
                    onChange={(e) => setOutboundForm({ ...outboundForm, date: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">预约时间 *</label>
                  <input
                    type="time"
                    value={outboundForm.time}
                    onChange={(e) => setOutboundForm({ ...outboundForm, time: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">车辆信息</label>
                <input
                  type="text"
                  value={outboundForm.vehicle}
                  onChange={(e) => setOutboundForm({ ...outboundForm, vehicle: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="车牌号"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">司机姓名</label>
                  <input
                    type="text"
                    value={outboundForm.driver}
                    onChange={(e) => setOutboundForm({ ...outboundForm, driver: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="司机姓名"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
                  <input
                    type="tel"
                    value={outboundForm.phone}
                    onChange={(e) => setOutboundForm({ ...outboundForm, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="联系电话"
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={() => setShowOutboundModal(false)} className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">取消</button>
                <button onClick={handleSubmitOutbound} className="flex-1 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center justify-center gap-2">
                  <Check size={16} />
                  提交预约
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showLogisticsEditModal && selectedLogistics && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowLogisticsEditModal(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">更新物流轨迹</h3>
              <button onClick={() => setShowLogisticsEditModal(false)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">车辆信息</label>
                <input
                  type="text"
                  value={logisticsEditForm.vehicle}
                  onChange={(e) => setLogisticsEditForm({ ...logisticsEditForm, vehicle: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="车牌号"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">司机姓名</label>
                <input
                  type="text"
                  value={logisticsEditForm.driver_name}
                  onChange={(e) => setLogisticsEditForm({ ...logisticsEditForm, driver_name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="司机姓名"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">司机电话</label>
                <input
                  type="tel"
                  value={logisticsEditForm.driver_phone}
                  onChange={(e) => setLogisticsEditForm({ ...logisticsEditForm, driver_phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="司机电话"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">当前位置</label>
                <input
                  type="text"
                  value={logisticsEditForm.location}
                  onChange={(e) => setLogisticsEditForm({ ...logisticsEditForm, location: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="当前位置地址"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={() => setShowLogisticsEditModal(false)} className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">取消</button>
                <button onClick={handleSubmitLogisticsEdit} className="flex-1 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center justify-center gap-2">
                  <Check size={16} />
                  更新轨迹
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
