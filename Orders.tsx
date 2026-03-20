import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, BarChart3, Store, Settings, LogOut, ChevronRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Package, label: 'Products', path: '/products' },
  { icon: ShoppingCart, label: 'Orders', path: '/orders' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  { icon: Store, label: 'Store Builder', path: '/builder' },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-border h-screen sticky top-0 bg-white flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white font-bold">
          D
        </div>
        <span className="font-bold text-xl tracking-tight">EliteShip</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group',
                isActive
                  ? 'bg-slate-100 text-primary font-medium'
                  : 'text-muted-foreground hover:bg-slate-50 hover:text-primary'
              )
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="flex-1">{item.label}</span>
            <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium">
            KC
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-primary truncate">K. Chaudhry</p>
            <p className="text-xs text-muted-foreground truncate">Free Plan</p>
          </div>
          <Settings className="w-4 h-4 text-muted-foreground" />
        </div>
        <button className="w-full mt-2 flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground hover:text-error transition-colors">
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
