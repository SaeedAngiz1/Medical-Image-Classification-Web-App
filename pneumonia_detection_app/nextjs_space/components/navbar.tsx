
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Stethoscope, Home, Upload, Info, TestTube, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Upload & Predict', href: '/predict', icon: Upload },
  { name: 'About Model', href: '/about', icon: Info },
  { name: 'Sample Results', href: '/samples', icon: BarChart3 },
  { name: 'Try Demo', href: '/demo', icon: TestTube },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-b border-blue-100 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Stethoscope className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-blue-900">PneumoniaAI</h1>
              <p className="text-xs text-blue-600">Intelligent Detection</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navigation?.map((item) => {
              const Icon = item?.icon;
              return (
                <Link
                  key={item?.name}
                  href={item?.href}
                  className={cn(
                    'flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    pathname === item?.href
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'text-blue-700 hover:bg-blue-50'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item?.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="md:hidden">
            <select 
              className="border border-blue-200 rounded-lg px-3 py-2 text-sm"
              onChange={(e) => window.location.href = e.target.value}
              value={pathname}
            >
              {navigation?.map((item) => (
                <option key={item?.name} value={item?.href}>
                  {item?.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
}
