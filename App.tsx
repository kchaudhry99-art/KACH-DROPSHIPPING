import { ArrowUpRight, ArrowDownRight, Plus, ExternalLink } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '@/src/components/Card';
import { Button } from '@/src/components/Button';
import { Badge } from '@/src/components/Badge';
import { motion } from 'motion/react';

const data = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 2000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

const kpis = [
  { label: 'Total Revenue', value: '$12,845.00', change: 12.5, trend: 'up' },
  { label: 'Total Orders', value: '156', change: 8.2, trend: 'up' },
  { label: 'Avg. Order Value', value: '$82.34', change: -2.4, trend: 'down' },
  { label: 'Conversion Rate', value: '3.2%', change: 0.5, trend: 'up' },
];

const recentOrders = [
  { id: '#ORD-7829', customer: 'Sarah Jenkins', status: 'processing', total: '$124.00' },
  { id: '#ORD-7828', customer: 'Michael Chen', status: 'shipped', total: '$89.50' },
  { id: '#ORD-7827', customer: 'Emma Wilson', status: 'delivered', total: '$210.00' },
];

export function Dashboard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Good morning, K. Chaudhry</h1>
          <p className="text-muted-foreground">Here's what's happening with your store today.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" className="gap-2">
            <ExternalLink className="w-4 h-4" />
            View Store
          </Button>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Import Product
          </Button>
        </div>
      </header>

      {/* Onboarding Banner */}
      <Card className="bg-accent/5 border-accent/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
              <Plus className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-primary">Launch your first store</h3>
              <p className="text-sm text-muted-foreground">You're 2 steps away from your first sale. Import a product to get started.</p>
            </div>
          </div>
          <Button size="sm">Get Started</Button>
        </div>
      </Card>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
          <Card key={i}>
            <p className="text-sm font-medium text-muted-foreground">{kpi.label}</p>
            <div className="mt-2 flex items-baseline justify-between">
              <h4 className="text-2xl font-bold text-primary">{kpi.value}</h4>
              <div className={cn(
                'flex items-center text-xs font-medium',
                kpi.trend === 'up' ? 'text-success' : 'text-error'
              )}>
                {kpi.trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                {kpi.change}%
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <Card className="lg:col-span-2" title="Revenue Overview" subtitle="Last 7 days performance">
          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#2563EB" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorSales)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card title="Recent Orders" subtitle="Latest transactions from your store">
          <div className="space-y-4 mt-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-border">
                <div>
                  <p className="text-sm font-medium text-primary">{order.customer}</p>
                  <p className="text-xs text-muted-foreground">{order.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-primary">{order.total}</p>
                  <Badge variant={order.status === 'processing' ? 'warning' : order.status === 'shipped' ? 'info' : 'success'}>
                    {order.status}
                  </Badge>
                </div>
              </div>
            ))}
            <Button variant="ghost" className="w-full text-sm">View all orders</Button>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
