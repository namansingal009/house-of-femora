'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { adminApi } from '@/lib/api';
import { useAuthStore } from '@/store';
import { ShoppingBag, Users, TrendingUp, Package, Plus, Eye, Edit, Trash2, BarChart2 } from 'lucide-react';
import toast from 'react-hot-toast';

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  processing: 'bg-purple-100 text-purple-700',
  shipped: 'bg-indigo-100 text-indigo-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'dashboard' | 'orders' | 'products' | 'customers'>('dashboard');
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);

  useEffect(() => {
    if (!user || user.role !== 'admin') { router.push('/'); return; }
    loadAnalytics();
  }, [user]);

  useEffect(() => {
    if (tab === 'orders') loadOrders();
    if (tab === 'products') loadProducts();
    if (tab === 'customers') loadCustomers();
  }, [tab]);

  const loadAnalytics = async () => {
    try {
      const res = await adminApi.analytics();
      setAnalytics(res.data);
    } catch { toast.error('Failed to load analytics'); }
    finally { setLoading(false); }
  };

  const loadOrders = async () => {
    try { const res = await adminApi.orders(); setOrders(res.data); } catch {}
  };
  const loadProducts = async () => {
    try { const res = await adminApi.products(); setProducts(res.data); } catch {}
  };
  const loadCustomers = async () => {
    try { const res = await adminApi.customers(); setCustomers(res.data); } catch {}
  };

  const updateOrderStatus = async (id: string, status: string) => {
    try {
      await adminApi.updateOrder(id, { status });
      toast.success('Order updated');
      loadOrders();
    } catch { toast.error('Update failed'); }
  };

  const deleteProduct = async (id: string) => {
    if (!confirm('Deactivate this product?')) return;
    try {
      await adminApi.deleteProduct(id);
      toast.success('Product deactivated');
      loadProducts();
    } catch { toast.error('Failed'); }
  };

  const TABS = [
    { key: 'dashboard', label: 'Dashboard', icon: BarChart2 },
    { key: 'orders', label: 'Orders', icon: ShoppingBag },
    { key: 'products', label: 'Products', icon: Package },
    { key: 'customers', label: 'Customers', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ADMIN NAV */}
      <div className="bg-pink-800 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-pink-400 flex items-center justify-center font-bold">F</div>
          <span className="font-semibold">Admin Panel</span>
        </div>
        <Link href="/" className="text-pink-200 hover:text-white text-sm">← Back to Store</Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* TABS */}
        <div className="flex gap-1 bg-white rounded-2xl p-1.5 border border-gray-100 shadow-sm mb-8 overflow-x-auto">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key as any)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${tab === key ? 'bg-pink-400 text-white shadow-sm' : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50'}`}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        {/* DASHBOARD TAB */}
        {tab === 'dashboard' && (
          <div className="space-y-8">
            {loading ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => <div key={i} className="h-28 bg-white rounded-2xl animate-pulse border border-gray-100" />)}
              </div>
            ) : analytics && (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Revenue', value: `₹${Number(analytics.revenue.total).toLocaleString('en-IN')}`, sub: `₹${Number(analytics.revenue.month).toLocaleString('en-IN')} this month`, icon: TrendingUp, color: 'text-green-600 bg-green-50' },
                    { label: 'Total Orders', value: analytics.orders.total, sub: `${analytics.orders.month} this month`, icon: ShoppingBag, color: 'text-blue-600 bg-blue-50' },
                    { label: 'Customers', value: analytics.customers.total, sub: 'Registered users', icon: Users, color: 'text-purple-600 bg-purple-50' },
                    { label: 'Products', value: products.length || '—', sub: 'Active listings', icon: Package, color: 'text-pink-600 bg-pink-50' },
                  ].map(({ label, value, sub, icon: Icon, color }) => (
                    <div key={label} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                      <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-3`}>
                        <Icon size={18} />
                      </div>
                      <p className="text-2xl font-bold text-gray-800">{value}</p>
                      <p className="text-xs text-gray-500 mt-1">{label}</p>
                      <p className="text-xs text-pink-400 mt-0.5">{sub}</p>
                    </div>
                  ))}
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                  {/* RECENT ORDERS */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                    <h3 className="font-semibold text-gray-800 mb-4">Recent Orders</h3>
                    <div className="space-y-3">
                      {analytics.recentOrders.slice(0, 6).map((o: any) => (
                        <div key={o.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                          <div>
                            <p className="text-sm font-medium text-gray-700">{o.order_number}</p>
                            <p className="text-xs text-gray-400">{o.customer_name}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-pink-600">₹{Number(o.total_amount).toLocaleString('en-IN')}</p>
                            <span className={`badge text-xs ${STATUS_COLORS[o.status] || 'bg-gray-100 text-gray-600'}`}>{o.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* TOP PRODUCTS */}
                  <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                    <h3 className="font-semibold text-gray-800 mb-4">Top Products</h3>
                    <div className="space-y-3">
                      {analytics.topProducts.map((p: any, i: number) => (
                        <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                          <span className="text-lg font-bold text-pink-200">#{i + 1}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-700 truncate">{p.name}</p>
                            <p className="text-xs text-gray-400">{p.sold} sold</p>
                          </div>
                          <p className="text-sm font-semibold text-green-600">₹{Number(p.revenue).toLocaleString('en-IN')}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* ORDERS TAB */}
        {tab === 'orders' && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">All Orders</h3>
              <span className="text-sm text-gray-400">{orders.length} total</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                  <tr>
                    {['Order #', 'Customer', 'Items', 'Total', 'Status', 'Date', 'Action'].map(h => (
                      <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orders.map(o => (
                    <tr key={o.id} className="hover:bg-pink-50 transition-colors">
                      <td className="px-5 py-3 font-mono text-xs font-semibold text-pink-600">{o.order_number}</td>
                      <td className="px-5 py-3">
                        <p className="font-medium text-gray-700">{o.customer_name}</p>
                        <p className="text-xs text-gray-400">{o.customer_email}</p>
                      </td>
                      <td className="px-5 py-3 text-gray-600">{o.item_count}</td>
                      <td className="px-5 py-3 font-semibold text-pink-600">₹{Number(o.total_amount).toLocaleString('en-IN')}</td>
                      <td className="px-5 py-3">
                        <span className={`badge text-xs ${STATUS_COLORS[o.status] || 'bg-gray-100 text-gray-600'}`}>{o.status}</span>
                      </td>
                      <td className="px-5 py-3 text-gray-400 text-xs">{new Date(o.created_at).toLocaleDateString('en-IN')}</td>
                      <td className="px-5 py-3">
                        <select
                          defaultValue={o.status}
                          onChange={e => updateOrderStatus(o.id, e.target.value)}
                          className="text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-pink-300"
                        >
                          {['pending','confirmed','processing','shipped','delivered','cancelled'].map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {orders.length === 0 && <p className="text-center py-12 text-gray-400">No orders yet</p>}
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {tab === 'products' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Products ({products.length})</h3>
              <Link href="/admin/products/new" className="btn-primary flex items-center gap-2 text-sm px-4 py-2">
                <Plus size={15} /> Add Product
              </Link>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                    <tr>
                      {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                        <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-pink-50 transition-colors">
                        <td className="px-5 py-3">
                          <p className="font-medium text-gray-700 max-w-[200px] truncate">{p.name}</p>
                          <p className="text-xs text-gray-400 font-mono">{p.sku}</p>
                        </td>
                        <td className="px-5 py-3 text-gray-500">{p.category_name}</td>
                        <td className="px-5 py-3 font-semibold text-pink-600">₹{Number(p.price).toLocaleString('en-IN')}</td>
                        <td className="px-5 py-3">
                          <span className={`badge text-xs ${p.stock_quantity <= 5 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-700'}`}>
                            {p.stock_quantity}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          <span className={`badge text-xs ${p.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                            {p.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <Link href={`/products/${p.slug}`} className="p-1.5 text-gray-400 hover:text-blue-500 transition-colors"><Eye size={14} /></Link>
                            <Link href={`/admin/products/${p.id}/edit`} className="p-1.5 text-gray-400 hover:text-pink-500 transition-colors"><Edit size={14} /></Link>
                            <button onClick={() => deleteProduct(p.id)} className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {products.length === 0 && <p className="text-center py-12 text-gray-400">No products yet</p>}
              </div>
            </div>
          </div>
        )}

        {/* CUSTOMERS TAB */}
        {tab === 'customers' && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800">Customers ({customers.length})</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                  <tr>
                    {['Name', 'Email', 'Phone', 'Orders', 'Total Spent', 'Joined'].map(h => (
                      <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {customers.map(c => (
                    <tr key={c.id} className="hover:bg-pink-50">
                      <td className="px-5 py-3 font-medium text-gray-700">{c.name}</td>
                      <td className="px-5 py-3 text-gray-500">{c.email}</td>
                      <td className="px-5 py-3 text-gray-500">{c.phone || '—'}</td>
                      <td className="px-5 py-3"><span className="badge bg-pink-100 text-pink-700">{c.order_count}</span></td>
                      <td className="px-5 py-3 font-semibold text-green-600">₹{Number(c.lifetime_value).toLocaleString('en-IN')}</td>
                      <td className="px-5 py-3 text-gray-400 text-xs">{new Date(c.created_at).toLocaleDateString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {customers.length === 0 && <p className="text-center py-12 text-gray-400">No customers yet</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
