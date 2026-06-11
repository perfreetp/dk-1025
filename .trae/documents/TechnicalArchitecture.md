## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend
        A[React Components]
        B[React Router]
        C[Zustand State]
        D[Tailwind CSS]
    end
    
    subgraph Backend
        E[Express API]
        F[Supabase Auth]
        G[Supabase Database]
        H[Supabase Storage]
    end
    
    A --> E
    B --> A
    C --> A
    A --> D
    E --> F
    E --> G
    E --> H
```

## 2. 技术说明
- **Frontend**: React@18 + TypeScript + tailwindcss@3 + vite
- **Initialization Tool**: vite-init
- **Backend**: Express@4 + Supabase
- **Database**: Supabase (PostgreSQL)
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Charts**: Chart.js + react-chartjs-2

## 3. 路由定义
| 路由 | 页面组件 | 用途 |
|------|----------|------|
| / | HomePage | 行情首页 |
| /sources | SourcesPage | 货源列表 |
| /demands | DemandsPage | 求购大厅 |
| /workbench | WorkbenchPage | 交易工作台 |
| /warehouse | WarehousePage | 仓储物流 |
| /settlement | SettlementPage | 资金结算 |
| /profile | ProfilePage | 商家中心 |
| /dashboard | DashboardPage | 数据看板 |

## 4. API 定义

### 4.1 用户认证
| 方法 | 路径 | 描述 |
|------|------|------|
| POST | /api/auth/login | 用户登录 |
| POST | /api/auth/register | 用户注册 |
| GET | /api/auth/me | 获取当前用户 |
| POST | /api/auth/logout | 用户登出 |

### 4.2 货源管理
| 方法 | 路径 | 描述 |
|------|------|------|
| GET | /api/sources | 获取货源列表 |
| POST | /api/sources | 发布货源 |
| GET | /api/sources/:id | 获取货源详情 |
| PUT | /api/sources/:id | 更新货源 |
| DELETE | /api/sources/:id | 删除货源 |

### 4.3 求购管理
| 方法 | 路径 | 描述 |
|------|------|------|
| GET | /api/demands | 获取求购列表 |
| POST | /api/demands | 发布求购 |
| GET | /api/demands/:id | 获取求购详情 |

### 4.4 订单管理
| 方法 | 路径 | 描述 |
|------|------|------|
| GET | /api/orders | 获取订单列表 |
| POST | /api/orders | 创建订单 |
| GET | /api/orders/:id | 获取订单详情 |
| PUT | /api/orders/:id | 更新订单状态 |

### 4.5 仓储物流
| 方法 | 路径 | 描述 |
|------|------|------|
| GET | /api/warehouse | 获取库存列表 |
| POST | /api/warehouse/outbound | 预约出库 |
| POST | /api/logistics | 登记物流轨迹 |

### 4.6 资金结算
| 方法 | 路径 | 描述 |
|------|------|------|
| GET | /api/settlement/deposits | 获取定金记录 |
| POST | /api/settlement/deposit | 支付定金 |
| POST | /api/settlement/balance | 支付尾款 |

## 5. 数据模型

### 5.1 ER 图
```mermaid
erDiagram
    USERS ||--o{ SOURCES : "发布"
    USERS ||--o{ DEMANDS : "发布"
    USERS ||--o{ ORDERS : "参与"
    SOURCES ||--o{ ORDERS : "关联"
    ORDERS ||--o{ INSPECTIONS : "验货"
    ORDERS ||--o{ SETTLEMENTS : "结算"
    ORDERS ||--o{ LOGISTICS : "物流"
    
    USERS {
        id uuid PK
        name varchar
        role varchar
        company varchar
        phone varchar
        created_at timestamp
    }
    
    SOURCES {
        id uuid PK
        user_id uuid FK
        origin varchar
        spec varchar
        moisture float
        location varchar
        price float
        quantity float
        created_at timestamp
    }
    
    DEMANDS {
        id uuid PK
        user_id uuid FK
        origin varchar
        spec varchar
        moisture float
        quantity float
        price float
        created_at timestamp
    }
    
    ORDERS {
        id uuid PK
        source_id uuid FK
        buyer_id uuid FK
        seller_id uuid FK
        quantity float
        price float
        status varchar
        created_at timestamp
    }
    
    INSPECTIONS {
        id uuid PK
        order_id uuid FK
        photos json
        quality varchar
        created_at timestamp
    }
    
    SETTLEMENTS {
        id uuid PK
        order_id uuid FK
        deposit float
        balance float
        status varchar
        created_at timestamp
    }
    
    LOGISTICS {
        id uuid PK
        order_id uuid FK
        carrier varchar
        vehicle varchar
        status varchar
        location json
        created_at timestamp
    }
```

### 5.2 数据定义语言

```sql
-- 用户表
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('cooperative', 'wholesaler', 'warehouse')),
    company VARCHAR(200) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 货源表
CREATE TABLE sources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    origin VARCHAR(50) NOT NULL,
    spec VARCHAR(50) NOT NULL,
    moisture FLOAT NOT NULL CHECK (moisture > 0 AND moisture <= 100),
    location VARCHAR(100) NOT NULL,
    price FLOAT NOT NULL CHECK (price > 0),
    quantity FLOAT NOT NULL CHECK (quantity > 0),
    unit VARCHAR(20) DEFAULT '吨',
    description TEXT,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 求购表
CREATE TABLE demands (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    origin VARCHAR(50),
    spec VARCHAR(50) NOT NULL,
    moisture FLOAT CHECK (moisture > 0 AND moisture <= 100),
    quantity FLOAT NOT NULL CHECK (quantity > 0),
    unit VARCHAR(20) DEFAULT '吨',
    price FLOAT CHECK (price > 0),
    description TEXT,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 订单表
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    source_id UUID REFERENCES sources(id),
    buyer_id UUID REFERENCES users(id),
    seller_id UUID REFERENCES users(id),
    quantity FLOAT NOT NULL CHECK (quantity > 0),
    price FLOAT NOT NULL CHECK (price > 0),
    total_amount FLOAT NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    contract_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 验货表
CREATE TABLE inspections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id),
    photos TEXT[],
    quality VARCHAR(20),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 结算表
CREATE TABLE settlements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id),
    deposit FLOAT DEFAULT 0,
    deposit_status VARCHAR(20) DEFAULT 'pending',
    balance FLOAT DEFAULT 0,
    balance_status VARCHAR(20) DEFAULT 'pending',
    total_amount FLOAT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 物流表
CREATE TABLE logistics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id),
    carrier VARCHAR(100),
    vehicle VARCHAR(50),
    driver_name VARCHAR(50),
    driver_phone VARCHAR(20),
    status VARCHAR(20) DEFAULT 'pending',
    tracking_number VARCHAR(50),
    location JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 收藏表
CREATE TABLE favorites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    target_id UUID,
    target_type VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 评价表
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id),
    reviewer_id UUID REFERENCES users(id),
    target_id UUID REFERENCES users(id),
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 价格提醒表
CREATE TABLE price_alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    spec VARCHAR(50),
    target_price FLOAT,
    condition VARCHAR(10),
    enabled BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 索引
CREATE INDEX idx_sources_user_id ON sources(user_id);
CREATE INDEX idx_sources_origin ON sources(origin);
CREATE INDEX idx_demands_user_id ON demands(user_id);
CREATE INDEX idx_orders_buyer_id ON orders(buyer_id);
CREATE INDEX idx_orders_seller_id ON orders(seller_id);
CREATE INDEX idx_orders_status ON orders(status);
```

## 6. 项目结构
```
src/
├── components/          # 公共组件
│   ├── Layout/         # 布局组件
│   ├── Navigation/     # 导航组件
│   ├── Cards/          # 卡片组件
│   ├── Forms/          # 表单组件
│   └── Charts/         # 图表组件
├── pages/              # 页面组件
│   ├── HomePage.tsx
│   ├── SourcesPage.tsx
│   ├── DemandsPage.tsx
│   ├── WorkbenchPage.tsx
│   ├── WarehousePage.tsx
│   ├── SettlementPage.tsx
│   ├── ProfilePage.tsx
│   └── DashboardPage.tsx
├── stores/             # Zustand store
│   ├── authStore.ts
│   ├── sourceStore.ts
│   ├── orderStore.ts
│   └── userStore.ts
├── api/                # API 调用
│   ├── auth.ts
│   ├── sources.ts
│   ├── demands.ts
│   ├── orders.ts
│   ├── warehouse.ts
│   └── settlement.ts
├── types/              # TypeScript 类型定义
│   └── index.ts
├── utils/              # 工具函数
│   ├── format.ts
│   └── validation.ts
├── App.tsx
├── main.tsx
└── index.css
```