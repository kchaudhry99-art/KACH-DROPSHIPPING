import { Search, Filter, Plus, MoreVertical, Download, Package } from 'lucide-react';
import { Card } from '@/src/components/Card';
import { Button } from '@/src/components/Button';
import { Badge } from '@/src/components/Badge';
import { motion } from 'motion/react';

const products = [
  {
    id: '1',
    name: 'Wireless Noise Cancelling Headphones',
    price: 129.99,
    cost: 45.00,
    margin: 65,
    image: 'https://picsum.photos/seed/headphones/400/400',
    category: 'Electronics',
    inventory: 45,
    status: 'active'
  },
  {
    id: '2',
    name: 'Minimalist Leather Wallet',
    price: 39.00,
    cost: 12.50,
    margin: 68,
    image: 'https://picsum.photos/seed/wallet/400/400',
    category: 'Accessories',
    inventory: 120,
    status: 'active'
  },
  {
    id: '3',
    name: 'Smart Water Bottle with LED',
    price: 55.00,
    cost: 18.00,
    margin: 67,
    image: 'https://picsum.photos/seed/bottle/400/400',
    category: 'Lifestyle',
    inventory: 0,
    status: 'draft'
  },
  {
    id: '4',
    name: 'Portable Espresso Maker',
    price: 89.00,
    cost: 32.00,
    margin: 64,
    image: 'https://picsum.photos/seed/coffee/400/400',
    category: 'Kitchen',
    inventory: 28,
    status: 'active'
  }
];

export function Products() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Products</h1>
          <p className="text-muted-foreground">Manage your product inventory and pricing.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Add Product
          </Button>
        </div>
      </header>

      {/* Filters & Search */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" className="gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
            <select className="bg-white border border-border rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent/20">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Accessories</option>
              <option>Lifestyle</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card key={product.id} noPadding className="group">
            <div className="relative aspect-square overflow-hidden bg-slate-100">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 right-3">
                <Badge variant={product.status === 'active' ? 'success' : 'neutral'}>
                  {product.status}
                </Badge>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{product.category}</p>
                <h3 className="font-semibold text-primary line-clamp-1 group-hover:text-accent transition-colors">{product.name}</h3>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-bold text-primary">${product.price}</p>
                  <p className="text-xs text-muted-foreground">Cost: ${product.cost}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-success">{product.margin}% Margin</p>
                  <p className={cn(
                    'text-xs font-medium',
                    product.inventory === 0 ? 'text-error' : 'text-muted-foreground'
                  )}>
                    {product.inventory} in stock
                  </p>
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <Button className="flex-1 text-sm py-1.5">Edit</Button>
                <Button variant="secondary" className="px-2">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State Example (if no products) */}
      {products.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
            <Package className="w-10 h-10" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-primary">No products found</h3>
            <p className="text-muted-foreground max-w-xs mx-auto">Start by importing products from our catalog or add your own custom items.</p>
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Import First Product
          </Button>
        </div>
      )}
    </motion.div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
