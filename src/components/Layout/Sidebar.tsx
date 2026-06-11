import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  ShoppingBag,
  ShoppingCart,
  Briefcase,
  Warehouse,
  CreditCard,
  User,
  BarChart3,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../../stores/authStore';
import { getRoleText } from '../../utils/format';

const menuItems = [
  { path: '/', icon: Home, label: '行情首页' },
  { path: '/sources', icon: ShoppingBag, label: '货源列表' },
  { path: '/demands', icon: ShoppingCart, label: '求购大厅' },
  { path: '/workbench', icon: Briefcase, label: '交易工作台' },
  { path: '/warehouse', icon: Warehouse, label: '仓储物流' },
  { path: '/settlement', icon: CreditCard, label: '资金结算' },
  { path: '/profile', icon: User, label: '商家中心' },
  { path: '/dashboard', icon: BarChart3, label: '数据看板' },
];

export const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-gradient-to-b from-primary-700 to-primary-900 text-white transform transition-transform duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gold-400 rounded-lg flex items-center justify-center">
              <span className="text-xl font-bold">蒜</span>
            </div>
            <div>
              <h1 className="text-lg font-bold">大蒜交易市场</h1>
              <p className="text-xs text-primary-200">产地现货交易平台</p>
            </div>
          </div>

          {user && (
            <div className="mb-6 p-4 bg-white/10 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <User size={20} />
                </div>
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-xs text-primary-200">{getRoleText(user.role)} | {user.company}</p>
                </div>
              </div>
            </div>
          )}

          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-primary-100 hover:bg-white/10'
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {user && (
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 mt-6 text-primary-200 hover:text-white hover:bg-white/10 rounded-lg transition-all"
            >
              <LogOut size={20} />
              <span>退出登录</span>
            </button>
          )}
        </div>
      </aside>
    </>
  );
};
