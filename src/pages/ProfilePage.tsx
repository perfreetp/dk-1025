import { useState } from 'react';
import { useDataStore } from '../stores/dataStore';
import { User, Star, Bell, Heart, Settings, Edit, Check, X, AlertCircle, Trash2 } from 'lucide-react';
import { getRoleText, formatDate } from '../utils/format';
import { mockUsers } from '../data/mockData';
import { PriceAlert, Favorite, User as UserType } from '../types';

const mockViolations = [
  { id: 'vio-1', type: '逾期付款', description: '订单 ORDER-001 逾期3天付款', date: '2024-06-01', status: 'resolved' },
  { id: 'vio-2', type: '质量不符', description: '订单 ORDER-002 货物质量与描述不符', date: '2024-05-15', status: 'resolved' },
];

export const ProfilePage = () => {
  const { reviews, priceAlerts, addPriceAlert, togglePriceAlert, removePriceAlert, favorites, addFavorite, removeFavorite, userInfo, updateUserInfo } = useDataStore();
  const [activeTab, setActiveTab] = useState<'profile' | 'favorites' | 'alerts' | 'reviews' | 'violations'>('profile');
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [newAlert, setNewAlert] = useState({
    spec: '',
    targetPrice: 0,
    condition: 'below' as 'above' | 'below',
  });

  const [editForm, setEditForm] = useState({
    name: userInfo.name,
    company: userInfo.company,
    phone: userInfo.phone,
    email: userInfo.email,
  });

  const favoriteStats = [
    { label: '收藏商家', value: favorites.filter(f => f.target_type === 'user').length },
    { label: '收藏货源', value: favorites.filter(f => f.target_type === 'source').length },
  ];

  const handleAddAlert = () => {
    if (!newAlert.spec || !newAlert.targetPrice) return;
    const alert: PriceAlert = {
      id: `alert-${Date.now()}`,
      user_id: 'user-1',
      spec: newAlert.spec,
      target_price: newAlert.targetPrice,
      condition: newAlert.condition,
      enabled: true,
      created_at: new Date().toISOString(),
    };
    addPriceAlert(alert);
    setShowAlertModal(false);
    setNewAlert({ spec: '', targetPrice: 0, condition: 'below' });
  };

  const handleSaveProfile = () => {
    updateUserInfo(editForm);
    setShowEditModal(false);
  };

  const handleToggleFavorite = (user: UserType) => {
    const existingFavorite = favorites.find(f => f.target_id === user.id && f.target_type === 'user');
    if (existingFavorite) {
      removeFavorite(existingFavorite.id);
    } else {
      const favorite: Favorite = {
        id: `favorite-${Date.now()}`,
        user_id: 'user-1',
        target_id: user.id,
        target_type: 'user',
        created_at: new Date().toISOString(),
        target_user: user,
      };
      addFavorite(favorite);
    }
  };

  const isFavorited = (userId: string) => {
    return favorites.some(f => f.target_id === userId && f.target_type === 'user');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">商家中心</h1>
        <p className="text-gray-500">管理您的账户和偏好设置</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl p-6 text-white">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <User size={32} />
              </div>
              <div>
                <h2 className="text-xl font-bold">{userInfo.name}</h2>
                <p className="text-primary-100">{getRoleText(mockUsers[0].role)}</p>
              </div>
            </div>
            <p className="text-sm text-primary-100 mb-4">{userInfo.company}</p>
            <button
              onClick={() => setShowEditModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              <Edit size={16} />
              编辑资料
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800">快捷导航</h3>
            </div>
            <nav className="p-2">
              {[
                { key: 'profile', icon: User, label: '企业信息' },
                { key: 'favorites', icon: Heart, label: '收藏管理' },
                { key: 'alerts', icon: Bell, label: '价格提醒' },
                { key: 'reviews', icon: Star, label: '评价管理' },
                { key: 'violations', icon: AlertCircle, label: '违约记录' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.key}
                    onClick={() => setActiveTab(item.key as any)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === item.key
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="lg:col-span-2">
          {activeTab === 'profile' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-6">企业信息</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">企业名称</label>
                    <p className="font-medium">{userInfo.company}</p>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">联系人</label>
                    <p className="font-medium">{userInfo.name}</p>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">联系电话</label>
                    <p className="font-medium">{userInfo.phone}</p>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">电子邮箱</label>
                    <p className="font-medium">{userInfo.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">角色类型</label>
                    <span className="inline-block px-2 py-1 bg-primary-100 text-primary-700 text-sm rounded-full">
                      {getRoleText(mockUsers[0].role)}
                    </span>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">注册时间</label>
                    <p className="font-medium">{formatDate(mockUsers[0].created_at)}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <button
                    onClick={() => setShowEditModal(true)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2"
                  >
                    <Edit size={16} />
                    编辑信息
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'favorites' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                {favoriteStats.map((stat, index) => (
                  <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                    <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-primary-600">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="p-4 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-800">收藏商家</h3>
                </div>
                <div className="divide-y divide-gray-50">
                  {favorites.filter(f => f.target_type === 'user').length > 0 ? (
                    favorites.filter(f => f.target_type === 'user').map((favorite) => (
                      <div key={favorite.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                            {favorite.target_user?.name.charAt(0) || '?'}
                          </div>
                          <div>
                            <p className="font-medium">{favorite.target_user?.company}</p>
                            <p className="text-sm text-gray-500">{getRoleText(favorite.target_user?.role || 'cooperative')}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleToggleFavorite(favorite.target_user!)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <Heart size={18} fill="currentColor" />
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center text-gray-500">
                      暂无收藏商家，可在货源列表或求购大厅中收藏商家
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="p-4 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-800">所有商家</h3>
                  <p className="text-sm text-gray-500">点击心形图标收藏商家</p>
                </div>
                <div className="divide-y divide-gray-50">
                  {mockUsers.slice(1).map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium">{user.company}</p>
                          <p className="text-sm text-gray-500">{getRoleText(user.role)}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleToggleFavorite(user)}
                        className={`transition-colors ${isFavorited(user.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                      >
                        <Heart size={18} fill={isFavorited(user.id) ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'alerts' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-800">价格提醒</h3>
                <button
                  onClick={() => setShowAlertModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  <Bell size={16} />
                  添加提醒
                </button>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="divide-y divide-gray-50">
                  {priceAlerts.length > 0 ? (
                    priceAlerts.map((alert) => (
                      <div key={alert.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
                        <div>
                          <p className="font-medium">{alert.spec}</p>
                          <p className="text-sm text-gray-500">
                            当价格{alert.condition === 'below' ? '低于' : '高于'} {alert.target_price} 元/吨时提醒
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            alert.enabled ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'
                          }`}>
                            {alert.enabled ? '已启用' : '已禁用'}
                          </span>
                          <button
                            onClick={() => togglePriceAlert(alert.id)}
                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              alert.enabled ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            <Check size={16} />
                          </button>
                          <button
                            onClick={() => removePriceAlert(alert.id)}
                            className="w-10 h-10 rounded-lg flex items-center justify-center bg-red-100 text-red-600 hover:bg-red-200"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center text-gray-500">
                      暂无价格提醒，点击上方按钮添加
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-800">我的评价</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {reviews.map((review) => (
                  <div key={review.id} className="p-4 hover:bg-gray-50">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        {review.target_user?.name.charAt(0) || '?'}
                      </div>
                      <div>
                        <p className="font-medium">{review.target_user?.company}</p>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={14}
                              className={star <= review.rating ? 'text-gold-500' : 'text-gray-300'}
                              fill={star <= review.rating ? 'currentColor' : 'none'}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    {review.comment && <p className="text-sm text-gray-600 ml-13">{review.comment}</p>}
                    <p className="text-xs text-gray-400 mt-2">{formatDate(review.created_at)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'violations' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-800">违约记录</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {mockViolations.map((violation) => (
                  <div key={violation.id} className="p-4 hover:bg-gray-50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="px-2 py-1 bg-red-100 text-red-600 text-xs rounded-full">
                        {violation.type}
                      </span>
                      <span className={`text-xs ${violation.status === 'resolved' ? 'text-green-600' : 'text-yellow-600'}`}>
                        {violation.status === 'resolved' ? '已处理' : '处理中'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{violation.description}</p>
                    <p className="text-xs text-gray-400 mt-2">{formatDate(violation.date)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowEditModal(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-lg mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">编辑企业信息</h3>
              <button onClick={() => setShowEditModal(false)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">企业名称</label>
                <input
                  type="text"
                  value={editForm.company}
                  onChange={(e) => setEditForm({ ...editForm, company: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">联系人</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
                <input
                  type="tel"
                  value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">电子邮箱</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={() => setShowEditModal(false)} className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">取消</button>
                <button onClick={handleSaveProfile} className="flex-1 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center justify-center gap-2">
                  <Check size={16} />
                  保存修改
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAlertModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowAlertModal(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">添加价格提醒</h3>
              <button onClick={() => setShowAlertModal(false)}><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">规格 *</label>
                <select
                  value={newAlert.spec}
                  onChange={(e) => setNewAlert({ ...newAlert, spec: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">请选择规格</option>
                  {['5.0cm以上', '4.5-5.0cm', '4.0-4.5cm', '3.5-4.0cm', '3.0-3.5cm'].map((spec) => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">目标价格 (元/吨) *</label>
                <input
                  type="number"
                  value={newAlert.targetPrice || ''}
                  onChange={(e) => setNewAlert({ ...newAlert, targetPrice: Number(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="输入目标价格"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">提醒条件</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="condition"
                      checked={newAlert.condition === 'below'}
                      onChange={() => setNewAlert({ ...newAlert, condition: 'below' })}
                      className="w-4 h-4 text-primary-600"
                    />
                    <span className="text-sm">价格低于目标价时提醒</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="condition"
                      checked={newAlert.condition === 'above'}
                      onChange={() => setNewAlert({ ...newAlert, condition: 'above' })}
                      className="w-4 h-4 text-primary-600"
                    />
                    <span className="text-sm">价格高于目标价时提醒</span>
                  </label>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={() => setShowAlertModal(false)} className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">取消</button>
                <button onClick={handleAddAlert} className="flex-1 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center justify-center gap-2">
                  <Bell size={16} />
                  添加提醒
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
