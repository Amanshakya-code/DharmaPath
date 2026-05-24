import { Outlet, NavLink } from 'react-router-dom';
import { Home, CircleDashed, Sparkles, BookOpen, User } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Layout() {
  const navItems = [
    { to: '/home', icon: Home, label: 'Home' },
    { to: '/jaap', icon: CircleDashed, label: 'Jaap' },
    { to: '/palm-reading', icon: Sparkles, label: 'Astro' },
    { to: '/puja', icon: BookOpen, label: 'Puja' },
    { to: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="flex flex-col h-[100dvh] bg-transparent max-w-md mx-auto relative shadow-xl overflow-hidden">
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>
      
      <nav className="absolute bottom-0 w-full bg-white/80 backdrop-blur-md border-t border-white/50 px-2 py-2 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50">
        <div className="flex justify-around items-center">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center justify-center w-16 h-14 rounded-xl transition-all duration-200",
                  isActive 
                    ? "text-orange-600 bg-orange-50 font-medium" 
                    : "text-stone-400 hover:text-orange-500 hover:bg-orange-50/50"
                )
              }
            >
              <item.icon className="w-6 h-6 mb-1" strokeWidth={2} />
              <span className="text-[10px]">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
