import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Boxes,
  Users,
  BarChart3,
  Settings,
  Search,
  Bell,
  Moon,
  Sun,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  MoreHorizontal,
  ChevronDown,
  Diamond,
  IndianRupee,
  Plus,
  Pencil,
  Trash2,
  Download,
  CheckCircle2,
  Clock3,
  Truck,
  X,
} from "lucide-react";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import "./App.css";

/* =========================
   DEMO DATA
========================= */

const revenueData = [
  { name: "Mon", revenue: 42000, orders: 102 },
  { name: "Tue", revenue: 58000, orders: 128 },
  { name: "Wed", revenue: 47000, orders: 110 },
  { name: "Thu", revenue: 72000, orders: 164 },
  { name: "Fri", revenue: 68000, orders: 151 },
  { name: "Sat", revenue: 92000, orders: 201 },
  { name: "Sun", revenue: 84000, orders: 178 },
];

const categoryData = [
  { name: "Diamonds", value: 34 },
  { name: "Gold", value: 27 },
  { name: "Gemstones", value: 21 },
  { name: "Silver", value: 13 },
  { name: "Other", value: 5 },
];

const initialOrders = [
  {
    id: "#GM1024",
    customer: "Rahul Sharma",
    product: "Diamond Solitaire Ring",
    amount: 124000,
    status: "Delivered",
    date: "13 Aug 2026",
  },
  {
    id: "#GM1023",
    customer: "Priya Reddy",
    product: "Ruby Pendant",
    amount: 48500,
    status: "Processing",
    date: "13 Aug 2026",
  },
  {
    id: "#GM1022",
    customer: "Arjun Mehta",
    product: "Gold Heritage Bracelet",
    amount: 76200,
    status: "Shipped",
    date: "12 Aug 2026",
  },
  {
    id: "#GM1021",
    customer: "Sneha Kapoor",
    product: "Emerald Earrings",
    amount: 92000,
    status: "Confirmed",
    date: "12 Aug 2026",
  },
  {
    id: "#GM1020",
    customer: "Vikram Rao",
    product: "Sapphire Necklace",
    amount: 156000,
    status: "Delivered",
    date: "11 Aug 2026",
  },
  {
    id: "#GM1019",
    customer: "Ananya Singh",
    product: "Gold Bangles",
    amount: 68000,
    status: "Processing",
    date: "11 Aug 2026",
  },
];

const initialProducts = [
  {
    id: 1,
    name: "Diamond Solitaire Ring",
    category: "Rings",
    price: 124000,
    stock: 12,
    status: "Active",
  },
  {
    id: 2,
    name: "Ruby Pendant",
    category: "Necklaces",
    price: 48500,
    stock: 3,
    status: "Active",
  },
  {
    id: 3,
    name: "Gold Heritage Bracelet",
    category: "Bracelets",
    price: 76200,
    stock: 18,
    status: "Active",
  },
  {
    id: 4,
    name: "Emerald Earrings",
    category: "Earrings",
    price: 92000,
    stock: 5,
    status: "Active",
  },
  {
    id: 5,
    name: "Sapphire Necklace",
    category: "Necklaces",
    price: 156000,
    stock: 7,
    status: "Active",
  },
  {
    id: 6,
    name: "Gold Bangles",
    category: "Bracelets",
    price: 68000,
    stock: 24,
    status: "Active",
  },
  {
    id: 7,
    name: "Emerald Ring",
    category: "Rings",
    price: 87500,
    stock: 4,
    status: "Active",
  },
  {
    id: 8,
    name: "Silver Pearl Set",
    category: "Silver",
    price: 18500,
    stock: 32,
    status: "Active",
  },
];

const customers = [
  {
    name: "Rahul Sharma",
    email: "rahul@example.com",
    orders: 12,
    spent: 482000,
    status: "VIP",
  },
  {
    name: "Priya Reddy",
    email: "priya@example.com",
    orders: 8,
    spent: 294500,
    status: "Premium",
  },
  {
    name: "Arjun Mehta",
    email: "arjun@example.com",
    orders: 6,
    spent: 221200,
    status: "Premium",
  },
  {
    name: "Sneha Kapoor",
    email: "sneha@example.com",
    orders: 5,
    spent: 189000,
    status: "Regular",
  },
  {
    name: "Vikram Rao",
    email: "vikram@example.com",
    orders: 14,
    spent: 612000,
    status: "VIP",
  },
];

/* =========================
   APP
========================= */

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activePage, setActivePage] = useState("Dashboard");

  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);

  const [productSearch, setProductSearch] = useState("");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderFilter, setOrderFilter] = useState("All");

  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [productForm, setProductForm] = useState({
    name: "",
    category: "Rings",
    price: "",
    stock: "",
  });

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Orders", icon: ShoppingBag },
    { name: "Products", icon: Package },
    { name: "Inventory", icon: Boxes },
    { name: "Customers", icon: Users },
    { name: "Analytics", icon: BarChart3 },
  ];

  /* =========================
     PRODUCT FUNCTIONS
  ========================= */

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(productSearch.toLowerCase())
    );
  }, [products, productSearch]);

  function openAddProduct() {
    setEditingProduct(null);

    setProductForm({
      name: "",
      category: "Rings",
      price: "",
      stock: "",
    });

    setShowProductModal(true);
  }

  function openEditProduct(product) {
    setEditingProduct(product);

    setProductForm({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
    });

    setShowProductModal(true);
  }

  function saveProduct(e) {
    e.preventDefault();

    if (!productForm.name || !productForm.price || !productForm.stock) {
      return;
    }

    if (editingProduct) {
      setProducts(
        products.map((product) =>
          product.id === editingProduct.id
            ? {
                ...product,
                name: productForm.name,
                category: productForm.category,
                price: Number(productForm.price),
                stock: Number(productForm.stock),
              }
            : product
        )
      );
    } else {
      setProducts([
        ...products,
        {
          id: Date.now(),
          name: productForm.name,
          category: productForm.category,
          price: Number(productForm.price),
          stock: Number(productForm.stock),
          status: "Active",
        },
      ]);
    }

    setShowProductModal(false);
  }

  function deleteProduct(id) {
    setProducts(products.filter((product) => product.id !== id));
  }

  /* =========================
     ORDER FUNCTIONS
  ========================= */

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
        order.customer.toLowerCase().includes(orderSearch.toLowerCase()) ||
        order.product.toLowerCase().includes(orderSearch.toLowerCase());

      const matchesFilter =
        orderFilter === "All" || order.status === orderFilter;

      return matchesSearch && matchesFilter;
    });
  }, [orders, orderSearch, orderFilter]);

  function changeOrderStatus(id, newStatus) {
    setOrders(
      orders.map((order) =>
        order.id === id ? { ...order, status: newStatus } : order
      )
    );
  }

  /* =========================
     CSV EXPORT
  ========================= */

  function exportOrdersCSV() {
    const header = "Order ID,Customer,Product,Amount,Status,Date\n";

    const rows = orders
      .map(
        (order) =>
          `${order.id},"${order.customer}","${order.product}",${order.amount},${order.status},"${order.date}"`
      )
      .join("\n");

    const blob = new Blob([header + rows], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "gemora-orders.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  /* =========================
     PAGE CONTENT
  ========================= */

  function renderPage() {
    switch (activePage) {
      case "Orders":
        return (
          <OrdersPage
            orders={filteredOrders}
            search={orderSearch}
            setSearch={setOrderSearch}
            filter={orderFilter}
            setFilter={setOrderFilter}
            changeStatus={changeOrderStatus}
            exportCSV={exportOrdersCSV}
          />
        );

      case "Products":
        return (
          <ProductsPage
            products={filteredProducts}
            search={productSearch}
            setSearch={setProductSearch}
            addProduct={openAddProduct}
            editProduct={openEditProduct}
            deleteProduct={deleteProduct}
          />
        );

      case "Inventory":
        return <InventoryPage products={products} />;

      case "Customers":
        return <CustomersPage />;

      case "Analytics":
        return <AnalyticsPage />;

      default:
        return <DashboardPage />;
    }
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>
      {/* SIDEBAR */}

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Diamond size={22} />
          </div>

          <div>
            <h1>GEMORA</h1>
            <span>COMMERCE INTELLIGENCE</span>
          </div>
        </div>

        <div className="nav-section">
          <p className="nav-title">WORKSPACE</p>

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => setActivePage(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        <div className="sidebar-bottom">
          <button className="nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="admin-profile">
            <div className="avatar">TC</div>

            <div>
              <strong>Tanish</strong>
              <span>Administrator</span>
            </div>

            <MoreHorizontal size={18} />
          </div>
        </div>
      </aside>

      {/* MAIN */}

      <main className="main">
        <header className="topbar">
          <div className="search-box">
            <Search size={18} />

            <input placeholder="Search anything..." />

            <kbd>⌘ K</kbd>
          </div>

          <div className="top-actions">
            <button
              className="icon-button"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>

            <button className="icon-button notification">
              <Bell size={19} />
              <span></span>
            </button>

            <div className="top-avatar">TC</div>
          </div>
        </header>

        <section className="content">{renderPage()}</section>
      </main>

      {/* PRODUCT MODAL */}

      {showProductModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowProductModal(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <p className="eyebrow">PRODUCT MANAGEMENT</p>

                <h3>
                  {editingProduct ? "Edit Product" : "Add Product"}
                </h3>
              </div>

              <button
                className="modal-close"
                onClick={() => setShowProductModal(false)}
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={saveProduct}>
              <label>
                Product Name

                <input
                  value={productForm.name}
                  onChange={(e) =>
                    setProductForm({
                      ...productForm,
                      name: e.target.value,
                    })
                  }
                  placeholder="e.g. Diamond Necklace"
                />
              </label>

              <label>
                Category

                <select
                  value={productForm.category}
                  onChange={(e) =>
                    setProductForm({
                      ...productForm,
                      category: e.target.value,
                    })
                  }
                >
                  <option>Rings</option>
                  <option>Necklaces</option>
                  <option>Bracelets</option>
                  <option>Earrings</option>
                  <option>Silver</option>
                </select>
              </label>

              <div className="form-grid">
                <label>
                  Price

                  <input
                    type="number"
                    value={productForm.price}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        price: e.target.value,
                      })
                    }
                    placeholder="₹"
                  />
                </label>

                <label>
                  Stock

                  <input
                    type="number"
                    value={productForm.stock}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        stock: e.target.value,
                      })
                    }
                    placeholder="0"
                  />
                </label>
              </div>

              <button className="save-button" type="submit">
                {editingProduct ? "Save Changes" : "Add Product"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================
   DASHBOARD
========================= */

function DashboardPage() {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">OVERVIEW</p>

          <h2>Dashboard</h2>

          <p className="subtitle">
            Monitor your jewellery business performance in real time.
          </p>
        </div>

        <button className="date-button">
          Last 7 days <ChevronDown size={16} />
        </button>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Revenue"
          value="₹12.84L"
          change="+18.4%"
          positive
          icon={<IndianRupee size={20} />}
        />

        <StatCard
          title="Total Orders"
          value="1,284"
          change="+12.7%"
          positive
          icon={<ShoppingBag size={20} />}
        />

        <StatCard
          title="Customers"
          value="8,492"
          change="+8.2%"
          positive
          icon={<Users size={20} />}
        />

        <StatCard
          title="Avg. Order Value"
          value="₹9,999"
          change="-2.4%"
          positive={false}
          icon={<TrendingUp size={20} />}
        />
      </div>

      <div className="chart-grid">
        <div className="panel revenue-panel">
          <div className="panel-header">
            <div>
              <h3>Revenue Overview</h3>
              <p>Revenue generated over the selected period</p>
            </div>

            <button className="small-button">
              Weekly <ChevronDown size={14} />
            </button>
          </div>

          <div className="revenue-number">
            ₹4,63,000

            <span>
              <TrendingUp size={14} /> 18.4%
            </span>
          </div>

          <div className="chart">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient
                    id="revenueGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopOpacity={0.35} />
                    <stop offset="100%" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  opacity={0.1}
                />

                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `₹${value / 1000}k`}
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#c7a45d"
                  fill="url(#revenueGradient)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel category-panel">
          <div className="panel-header">
            <div>
              <h3>Sales by Category</h3>
              <p>Revenue distribution</p>
            </div>

            <MoreHorizontal size={19} />
          </div>

          <div className="pie-wrapper">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={90}
                  paddingAngle={3}
                >
                  {categoryData.map((_, index) => (
                    <Cell key={index} fill="#c7a45d" />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="pie-center">
              <strong>₹12.84L</strong>
              <span>Total</span>
            </div>
          </div>

          <div className="legend">
            {categoryData.map((item) => (
              <div className="legend-item" key={item.name}>
                <span className="legend-dot"></span>
                <span>{item.name}</span>
                <strong>{item.value}%</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lower-grid">
        <div className="panel orders-panel">
          <div className="panel-header">
            <div>
              <h3>Recent Orders</h3>
              <p>Your latest customer transactions</p>
            </div>

            <button className="view-button">View all</button>
          </div>

          <div className="orders-table">
            <div className="table-head">
              <span>ORDER</span>
              <span>CUSTOMER</span>
              <span>PRODUCT</span>
              <span>AMOUNT</span>
              <span>STATUS</span>
            </div>

            {initialOrders.slice(0, 4).map((order) => (
              <div className="table-row" key={order.id}>
                <strong>{order.id}</strong>
                <span>{order.customer}</span>
                <span>{order.product}</span>
                <strong>₹{order.amount.toLocaleString("en-IN")}</strong>
                <Status status={order.status} />
              </div>
            ))}
          </div>
        </div>

        <div className="panel inventory-panel">
          <div className="panel-header">
            <div>
              <h3>Inventory Alerts</h3>
              <p>Products requiring attention</p>
            </div>

            <AlertTriangle size={19} />
          </div>

          <div className="inventory-list">
            {initialProducts
              .filter((product) => product.stock <= 5)
              .map((item) => (
                <div className="inventory-item" key={item.id}>
                  <div className="product-icon">
                    <Diamond size={18} />
                  </div>

                  <div className="product-info">
                    <strong>{item.name}</strong>
                    <span>{item.category}</span>
                  </div>

                  <div className="stock-warning">
                    <strong>{item.stock}</strong>
                    <span>left</span>
                  </div>
                </div>
              ))}
          </div>

          <button className="inventory-button">
            View inventory
          </button>
        </div>
      </div>

      <div className="insight-card">
        <div className="insight-icon">✦</div>

        <div>
          <span>GEMORA INSIGHT</span>

          <h3>
            Diamond jewellery is driving your growth this week.
          </h3>

          <p>
            Diamond category revenue increased by 18.4% compared with
            the previous period. Consider increasing inventory for your
            top-performing diamond products.
          </p>
        </div>

        <button>View analytics →</button>
      </div>
    </>
  );
}

/* =========================
   PRODUCTS
========================= */

function ProductsPage({
  products,
  search,
  setSearch,
  addProduct,
  editProduct,
  deleteProduct,
}) {
  return (
    <>
      <PageTitle
        eyebrow="CATALOG"
        title="Products"
        subtitle="Manage your jewellery catalogue and pricing."
        button={
          <button className="primary-button" onClick={addProduct}>
            <Plus size={17} /> Add Product
          </button>
        }
      />

      <div className="page-toolbar">
        <div className="large-search">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
          />
        </div>

        <button className="filter-button">
          All categories <ChevronDown size={15} />
        </button>
      </div>

      <div className="panel full-panel">
        <div className="data-table">
          <div className="data-head product-grid">
            <span>PRODUCT</span>
            <span>CATEGORY</span>
            <span>PRICE</span>
            <span>STOCK</span>
            <span>STATUS</span>
            <span>ACTION</span>
          </div>

          {products.map((product) => (
            <div className="data-row product-grid" key={product.id}>
              <div className="product-name">
                <div className="mini-product-icon">
                  <Diamond size={16} />
                </div>

                <strong>{product.name}</strong>
              </div>

              <span>{product.category}</span>

              <strong>
                ₹{product.price.toLocaleString("en-IN")}
              </strong>

              <span
                className={
                  product.stock <= 5 ? "stock-low" : "stock-good"
                }
              >
                {product.stock} units
              </span>

              <Status status={product.status} />

              <div className="action-buttons">
                <button onClick={() => editProduct(product)}>
                  <Pencil size={15} />
                </button>

                <button onClick={() => deleteProduct(product.id)}>
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* =========================
   ORDERS
========================= */

function OrdersPage({
  orders,
  search,
  setSearch,
  filter,
  setFilter,
  changeStatus,
  exportCSV,
}) {
  const filters = [
    "All",
    "Confirmed",
    "Processing",
    "Shipped",
    "Delivered",
  ];

  return (
    <>
      <PageTitle
        eyebrow="COMMERCE"
        title="Orders"
        subtitle="Track and manage customer orders."
        button={
          <button className="secondary-button" onClick={exportCSV}>
            <Download size={16} /> Export CSV
          </button>
        }
      />

      <div className="page-toolbar">
        <div className="large-search">
          <Search size={18} />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order, customer or product..."
          />
        </div>

        <div className="filter-tabs">
          {filters.map((item) => (
            <button
              key={item}
              className={filter === item ? "selected" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="panel full-panel">
        <div className="data-table">
          <div className="data-head order-grid">
            <span>ORDER</span>
            <span>CUSTOMER</span>
            <span>PRODUCT</span>
            <span>AMOUNT</span>
            <span>DATE</span>
            <span>STATUS</span>
          </div>

          {orders.map((order) => (
            <div className="data-row order-grid" key={order.id}>
              <strong>{order.id}</strong>

              <span>{order.customer}</span>

              <span>{order.product}</span>

              <strong>
                ₹{order.amount.toLocaleString("en-IN")}
              </strong>

              <span>{order.date}</span>

              <select
                className="status-select"
                value={order.status}
                onChange={(e) =>
                  changeStatus(order.id, e.target.value)
                }
              >
                <option>Confirmed</option>
                <option>Processing</option>
                <option>Shipped</option>
                <option>Delivered</option>
              </select>
            </div>
          ))}

          {orders.length === 0 && (
            <div className="empty-state">
              No orders found.
            </div>
          )}
        </div>
      </div>
    </>
  );
}

/* =========================
   INVENTORY
========================= */

function InventoryPage({ products }) {
  return (
    <>
      <PageTitle
        eyebrow="STOCK CONTROL"
        title="Inventory"
        subtitle="Monitor stock levels and identify products that need attention."
      />

      <div className="stats-grid">
        <StatCard
          title="Total Products"
          value={products.length}
          change="+4.2%"
          positive
          icon={<Package size={20} />}
        />

        <StatCard
          title="Units in Stock"
          value={products.reduce((sum, p) => sum + p.stock, 0)}
          change="+8.1%"
          positive
          icon={<Boxes size={20} />}
        />

        <StatCard
          title="Low Stock"
          value={products.filter((p) => p.stock <= 5).length}
          change="Attention"
          positive={false}
          icon={<AlertTriangle size={20} />}
        />

        <StatCard
          title="Healthy Stock"
          value={products.filter((p) => p.stock > 5).length}
          change="+6.3%"
          positive
          icon={<CheckCircle2 size={20} />}
        />
      </div>

      <div className="inventory-cards">
        {products.map((product) => {
          const percentage = Math.min(product.stock * 3, 100);
          const low = product.stock <= 5;

          return (
            <div className="panel stock-card" key={product.id}>
              <div className="stock-card-top">
                <div className="product-icon large">
                  <Diamond size={22} />
                </div>

                <Status status={low ? "Low Stock" : "Healthy"} />
              </div>

              <h3>{product.name}</h3>

              <p>{product.category}</p>

              <div className="stock-number">
                <strong>{product.stock}</strong>
                <span>units available</span>
              </div>

              <div className="stock-bar">
                <div
                  className={low ? "low-bar" : "good-bar"}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>

              {low && (
                <div className="stock-alert">
                  <AlertTriangle size={14} />
                  Reorder recommended
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

/* =========================
   CUSTOMERS
========================= */

function CustomersPage() {
  return (
    <>
      <PageTitle
        eyebrow="CUSTOMER RELATIONSHIPS"
        title="Customers"
        subtitle="Understand your highest-value customers."
      />

      <div className="stats-grid">
        <StatCard
          title="Total Customers"
          value="8,492"
          change="+8.2%"
          positive
          icon={<Users size={20} />}
        />

        <StatCard
          title="VIP Customers"
          value="184"
          change="+14.1%"
          positive
          icon={<Diamond size={20} />}
        />

        <StatCard
          title="Repeat Rate"
          value="42.8%"
          change="+5.6%"
          positive
          icon={<TrendingUp size={20} />}
        />

        <StatCard
          title="Customer LTV"
          value="₹48.2K"
          change="+9.4%"
          positive
          icon={<IndianRupee size={20} />}
        />
      </div>

      <div className="panel full-panel">
        <div className="panel-header">
          <div>
            <h3>Top Customers</h3>
            <p>Customers ranked by lifetime spending</p>
          </div>
        </div>

        <div className="data-table customer-table">
          <div className="data-head customer-grid">
            <span>CUSTOMER</span>
            <span>EMAIL</span>
            <span>ORDERS</span>
            <span>LIFETIME VALUE</span>
            <span>SEGMENT</span>
          </div>

          {customers.map((customer) => (
            <div className="data-row customer-grid" key={customer.email}>
              <strong>{customer.name}</strong>
              <span>{customer.email}</span>
              <strong>{customer.orders}</strong>
              <strong>
                ₹{customer.spent.toLocaleString("en-IN")}
              </strong>
              <Status status={customer.status} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* =========================
   ANALYTICS
========================= */

function AnalyticsPage() {
  return (
    <>
      <PageTitle
        eyebrow="BUSINESS INTELLIGENCE"
        title="Analytics"
        subtitle="Turn store data into actionable business insights."
        button={
          <button className="date-button">
            Last 30 days <ChevronDown size={16} />
          </button>
        }
      />

      <div className="analytics-grid">
        <div className="panel analytics-main">
          <div className="panel-header">
            <div>
              <h3>Revenue Performance</h3>
              <p>Daily revenue and order activity</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={revenueData}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                opacity={0.1}
              />

              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `₹${value / 1000}k`}
              />

              <Tooltip />

              <Bar
                dataKey="revenue"
                fill="#c7a45d"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="panel insights-panel">
          <div className="panel-header">
            <div>
              <h3>Business Insights</h3>
              <p>Automated observations</p>
            </div>
          </div>

          <div className="business-insight">
            <div className="business-insight-icon">
              <TrendingUp size={17} />
            </div>

            <div>
              <strong>Revenue growth</strong>
              <p>
                Revenue increased 18.4% compared with the previous
                period.
              </p>
            </div>
          </div>

          <div className="business-insight">
            <div className="business-insight-icon">
              <Diamond size={17} />
            </div>

            <div>
              <strong>Diamond category</strong>
              <p>
                Diamonds contribute 34% of total store revenue.
              </p>
            </div>
          </div>

          <div className="business-insight warning">
            <div className="business-insight-icon">
              <AlertTriangle size={17} />
            </div>

            <div>
              <strong>Inventory risk</strong>
              <p>
                3 products are currently below the recommended stock
                threshold.
              </p>
            </div>
          </div>

          <div className="business-insight">
            <div className="business-insight-icon">
              <Users size={17} />
            </div>

            <div>
              <strong>Customer growth</strong>
              <p>
                Customer count has increased by 8.2% this period.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* =========================
   COMPONENTS
========================= */

function PageTitle({ eyebrow, title, subtitle, button }) {
  return (
    <div className="page-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>

        <h2>{title}</h2>

        <p className="subtitle">{subtitle}</p>
      </div>

      {button && button}
    </div>
  );
}

function StatCard({ title, value, change, positive, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className="stat-icon">{icon}</div>

        <span
          className={positive ? "change positive" : "change negative"}
        >
          {positive ? (
            <TrendingUp size={13} />
          ) : (
            <TrendingDown size={13} />
          )}

          {change}
        </span>
      </div>

      <p>{title}</p>

      <h3>{value}</h3>
    </div>
  );
}

function Status({ status }) {
  const statusClass = status.toLowerCase().replace(" ", "-");

  return (
    <span className={`status ${statusClass}`}>
      {status}
    </span>
  );
}

export default App;