export const formatPrice = (price: number): string => {
  return price.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

export const formatQuantity = (quantity: number, unit: string = '吨'): string => {
  return `${quantity.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${unit}`;
};

export const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
};

export const formatDateTime = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatPhone = (phone: string): string => {
  if (phone.length === 11) {
    return `${phone.slice(0, 3)}****${phone.slice(7)}`;
  }
  return phone;
};

export const getStatusText = (status: string): string => {
  const statusMap: Record<string, string> = {
    pending: '待处理',
    deposit_paid: '定金已付',
    inspected: '已验货',
    balance_paid: '尾款已付',
    outbound: '已出库',
    completed: '已完成',
    cancelled: '已取消',
    active: '有效',
    inactive: '无效',
    paid: '已支付',
    refunded: '已退款',
    picked: '已提货',
    in_transit: '运输中',
    delivered: '已送达',
    excellent: '优质',
    good: '良好',
    average: '一般',
    poor: '较差',
  };
  return statusMap[status] || status;
};

export const getRoleText = (role: string): string => {
  const roleMap: Record<string, string> = {
    cooperative: '合作社',
    wholesaler: '批发商',
    warehouse: '冷库',
  };
  return roleMap[role] || role;
};

export const getStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    deposit_paid: 'bg-blue-100 text-blue-800',
    inspected: 'bg-purple-100 text-purple-800',
    balance_paid: 'bg-cyan-100 text-cyan-800',
    outbound: 'bg-orange-100 text-orange-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-gray-100 text-gray-600',
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-600',
    paid: 'bg-green-100 text-green-800',
    refunded: 'bg-red-100 text-red-800',
    picked: 'bg-blue-100 text-blue-800',
    in_transit: 'bg-orange-100 text-orange-800',
    delivered: 'bg-green-100 text-green-800',
    excellent: 'bg-green-100 text-green-800',
    good: 'bg-blue-100 text-blue-800',
    average: 'bg-yellow-100 text-yellow-800',
    poor: 'bg-red-100 text-red-800',
  };
  return colorMap[status] || 'bg-gray-100 text-gray-600';
};

export const getPriceChangeClass = (change: number): string => {
  if (change > 0) return 'text-red-500';
  if (change < 0) return 'text-green-500';
  return 'text-gray-500';
};
