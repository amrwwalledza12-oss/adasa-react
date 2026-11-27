import React, { useState } from 'react';
import { Link } from 'react-router';
import postsData from '../../data/posts.json';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const { siteInfo } = postsData;
  const socialLinks = siteInfo?.social || {};

  const footerCategories = ['إضاءة', 'بورتريه', 'مناظر طبيعية', 'تقنيات'];

  const socials = [
    {
      name: 'YouTube',
      href: socialLinks.youtube || 'https://youtube.com',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: socialLinks.linkedin || 'https://linkedin.com',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
        </svg>
      ),
    },
    {
      name: 'GitHub',
      href: socialLinks.github || 'https://github.com',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      ),
    },
    {
      name: 'X',
      href: socialLinks.twitter || 'https://x.com',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer dir="rtl" className="bg-[#0b0b0b] border-t border-white/10 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* العمود الأول: عدسة */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center text-white font-extrabold">
              ع
            </div>
            <span className="font-extrabold text-lg text-white">
              {siteInfo?.name || 'عدسة'}
            </span>
          </Link>

          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
            {siteInfo?.description ||
              'مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.'}
          </p>

          <div className="flex items-center gap-2.5 pt-1">
            {socials.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                title={item.name}
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-orange-500 text-gray-300 hover:text-white border border-white/10 flex items-center justify-center transition"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        {/* العمود الثاني: استكشف */}
        <div>
          <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
            <span className="w-5 h-0.5 bg-orange-500 inline-block" />
            <span>استكشف</span>
          </h3>
          <ul className="space-y-2.5 text-sm text-gray-400">
            <li>
              <Link to="/" className="hover:text-orange-400 transition">
                الرئيسية
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-orange-400 transition">
                المدونة
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-orange-400 transition">
                من نحن
              </Link>
            </li>
          </ul>
        </div>

        {/* العمود الثالث: التصنيفات */}
        <div>
          <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
            <span className="w-5 h-0.5 bg-orange-500 inline-block" />
            <span>التصنيفات</span>
          </h3>
          <ul className="space-y-2.5 text-sm text-gray-400">
            {footerCategories.map((cat) => (
              <li key={cat}>
                <Link
                  to={`/blog?category=${encodeURIComponent(cat)}`}
                  className="hover:text-orange-400 transition"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* العمود الرابع: ابقى على اطلاع */}
        <div>
          <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
            <span className="w-5 h-0.5 bg-orange-500 inline-block" />
            <span>ابقى على اطلاع</span>
          </h3>
          <p className="text-xs sm:text-sm text-gray-400 mb-4 leading-relaxed">
            اشترك للحصول على أحدث المقالات والتحديثات.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="أدخل بريدك الإلكتروني"
              className="w-full bg-[#161616] border border-white/10 focus:border-orange-500 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm transition cursor-pointer"
            >
              {subscribed ? 'تم الاشتراك بنجاح ✓' : 'اشترك'}
            </button>
          </form>
        </div>
      </div>

      {/* الشريط السفلي */}
      <div className="border-t border-white/10 py-5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© 2026 {siteInfo?.name || 'عدسة'}. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-orange-400 transition">
              سياسة الخصوصية
            </Link>
            <Link to="/terms" className="hover:text-orange-400 transition">
              شروط الخدمة
            </Link>
          </div>
        </div>
      </div>
      </footer>
  );
}