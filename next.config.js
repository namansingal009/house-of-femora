'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ordersApi } from '@/lib/api';
import { useAuthStore } from '@/store';
import { useRouter } from 'next/navigation';
import { Package, ChevronRight } from 'lucide-react';

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  processing: 'bg-purple-100 text-purple-700',
  shipped: 'bg-indigo-100 text-indigo-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-600',
};

export default function OrdersPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { router.push('/login'); return; }
    ordersApi.myOrders().then(r => setOrders(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [user]);

  if (loading) return <div className="py-24 text-center text-pink-400">Loading orders...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="section-title mb-8">My Orders</h1>
      {orders.length === 0 ? (
        <div className="text-center py-24">
          <Package size={56} className="mx-auto text-pink-200 mb-4" />
          <p className="text-xl font-semibold text-gray-700 mb-2">No orders yet</p>
          <p className="text-gray-400 mb-6">Start shopping to see your orders here</p>
          <Link href="/products" className="btn-primary inline-block">Shop Now</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="card p-5">
              <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
                <div>
                  <p className="font-mono text-sm font-bold text-pink-600">{order.order_number}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
                <div className="text-right">
                  <span className={`badge text-xs ${STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-600'}`}>{order.status}</span>
                  <p className="text-lg font-bold text-pink-600 mt-1">₹{Number(order.total_amount).toLocaleString('en-IN')}</p>
                </div>
              </div>
              <div className="space-y-2.5 border-t border-gray-50 pt-4">
                {(order.items || []).slice(0, 3).map((item: any, i: number) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-pink-50 flex items-center justify-center text-lg flex-shrink-0">
                      {item.product_image ? <img src={item.product_image} alt="" className="w-full h-full object-cover rounded-lg" /> : '💍'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-700 truncate">{item.product_name}</p>
                      <p className="text-xs text-gray-400">Qty: {item.quantity} · ₹{Number(item.unit_price).toLocaleString('en-IN')} each</p>
                    </div>
                  </div>
                ))}
                {(order.items || []).length > 3 && (
                  <p className="text-xs text-gray-400">+{order.items.length - 3} more items</p>
                )}
              </div>
              {order.tracking_number && (
                <div className="mt-3 pt-3 border-t border-gray-50">
                  <p className="text-xs text-gray-500">Tracking: <span className="font-mono font-semibold text-indigo-600">{order.tracking_number}</span></p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
