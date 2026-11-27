import React from 'react';
import { Link, NavLink } from 'react-router';

export default function Navbar() {
  const navItems = [
    { label: 'الرئيسية', to: '/' },
    { label: 'المدونة', to: '/blog' },
    { label: 'من نحن', to: '/about' },
  ];

  return (
    <header dir="rtl" className="sticky top-0 z-50 bg-[#0b0b0b]/95 backdrop-blur border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        
        {/* البراند واللوجو */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-orange-500/20 group-hover:scale-105 transition">
            ع
          </div>
          <div className="leading-tight">
            <span className="block font-bold text-base sm:text-lg text-white">عدسة</span>
            <span className="block text-[11px] text-orange-400/90">عالم التصوير الفوتوغرافي</span>
          </div>
        </Link>

        {/* روابط التنقل الوسطى */}
        <nav className="hidden md:flex items-center gap-1 bg-white/5 p-1.5 rounded-full border border-white/10">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-5 py-2 rounded-full text-sm font-semibold transition ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-gray-300 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* أيقونة البحث وزر ابدأ القراءة */}
        <div className="flex items-center gap-3">
          <Link
            to="/blog"
            aria-label="بحث في المقالات"
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition"
          >
            🔍
          </Link>

          <Link
            to="/blog"
            className="px-5 py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold transition shadow-md shadow-orange-500/20"
          >
            ابدأ القراءة
          </Link>
        </div>

      </div>
    </header>
  );
}