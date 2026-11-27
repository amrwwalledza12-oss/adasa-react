import React, { useState } from 'react';
import { Link } from 'react-router';
import postsData from '../../data/posts.json';

export default function Home() {
  const { posts, categories: jsonCategories } = postsData;

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // السيكشن 1: الإحصائيات
  const stats = [
    { number: '+50', label: 'مقالة' },
    { number: '+10ألف', label: 'قارئ' },
    { number: '4', label: 'تصنيفات' },
    { number: '6', label: 'كاتب' },
  ];

  // السيكشن 2: مقالات مختارة
  const featuredPosts = posts.filter((post) => post.featured).slice(0, 3);

  // السيكشن 3: التصنيفات (مع حساب العدد الفعلي من posts.json)
  const topicList = [
    { name: 'إضاءة', icon: '💡', highlight: true },
    { name: 'بورتريه', icon: '👤', highlight: false },
    { name: 'مناظر طبيعية', icon: '🏔️', highlight: false },
    { name: 'تقنيات', icon: '⚙️', highlight: false },
    { name: 'معدات', icon: '📷', highlight: false },
  ];

  const getCategoryCount = (name) => {
    const matchedPosts = posts.filter((p) => p.category === name).length;
    if (matchedPosts > 0) return matchedPosts;
    const fromJson = jsonCategories?.find((c) => c.name === name);
    return fromJson ? fromJson.count : 0;
  };

  // السيكشن 4: أحدث المقالات (3 مقالات)
  const latestPosts = [...posts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  // السيكشن 5: الاشتراك في النشرة الإخبارية
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <div dir="rtl" className="bg-[#0a0a0a] text-white">
      {/* السيكشن 1: Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-28 px-4 border-b border-white/5">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-500px h-300px bg-orange-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-300 text-xs sm:text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            <span>مرحباً بك في عدسة</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6">
            اكتشف <span className="text-orange-500">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="text-gray-400 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-linear-to-l from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm sm:text-base shadow-lg shadow-orange-500/25 transition"
            >
              <span>استكشف المقالات</span>
              <span>←</span>
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/3 hover:bg-white/8 text-gray-200 border border-white/15 font-semibold text-sm sm:text-base transition"
            >
              <span>اعرف المزيد</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-[#141414]/90 border border-white/10 hover:border-orange-500/40 rounded-2xl p-5 flex flex-col items-center justify-center gap-2 transition"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-orange-500">
                  {item.number}
                </div>
                <div className="text-xs sm:text-sm text-gray-400 font-medium">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* السيكشن 2: مقالات مختارة */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-white/5">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold mb-3">
              • • مميز
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">مقالات مختارة</h2>
            <p className="text-sm sm:text-base text-gray-400 mt-1">
              محتوى منتقى لبدء رحلة تعلمك
            </p>
          </div>

          <Link
            to="/blog"
            className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold transition"
          >
            عرض الكل &gt;
          </Link>
        </div>

        <div className="space-y-6">
          {featuredPosts.map((post) => (
            <div
              key={post.id}
              className="bg-[#141414] border border-white/10 hover:border-orange-500/40 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 transition"
            >
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mb-4">
                    <span className="px-3 py-1 rounded-full bg-orange-500/15 text-orange-400 font-bold">
                      {post.category}
                    </span>
                    <span>• {post.readTime}</span>
                  </div>

                  <Link to={`/blog/${post.slug}`}>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white hover:text-orange-400 transition mb-3">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="text-sm text-gray-400 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                    <div className="text-xs">
                      <p className="font-bold text-white">{post.author.name}</p>
                      <p className="text-gray-400">{post.date}</p>
                    </div>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="text-sm font-bold text-orange-400 hover:text-orange-300 transition"
                  >
                    اقرأ المقال ←
                  </Link>
                </div>
              </div>

              <Link
                to={`/blog/${post.slug}`}
                className="md:col-span-5 relative min-h-240px block overflow-hidden"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
                {post.featured && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-bold">
                    ★ مميز
                  </span>
                )}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* السيكشن 3: استكشف حسب الموضوع */}
      <section className="bg-[#0e0e0e] border-b border-white/5 py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold mb-3">
              • • التصنيفات
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
              استكشف حسب الموضوع
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              اعثر على محتوى مصمم حسب اهتماماتك
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {topicList.map((topic) => {
              const count = getCategoryCount(topic.name);
              return (
                <Link
                  key={topic.name}
                  to={`/blog?category=${encodeURIComponent(topic.name)}`}
                  className={`group rounded-2xl p-6 transition border flex flex-col justify-between min-h-33.75 ${
                    topic.highlight
                      ? 'bg-linear-to-br from-orange-500 to-amber-500 text-white border-orange-400 shadow-lg shadow-orange-500/20'
                      : 'bg-[#151515] hover:bg-linear-to-br hover:from-orange-500 hover:to-amber-500 text-white border-white/10 hover:border-orange-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                        topic.highlight
                          ? 'bg-white/20 text-white'
                          : 'bg-orange-500/10 text-orange-400 group-hover:bg-white/20 group-hover:text-white'
                      }`}
                    >
                      {topic.icon}
                    </span>

                    <span
                      className={`text-xs transition transform group-hover:-translate-x-1 ${
                        topic.highlight
                          ? 'text-white'
                          : 'text-gray-400 group-hover:text-white'
                      }`}
                    >
                      ←
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold">{topic.name}</h3>
                    <p
                      className={`text-xs mt-1 ${
                        topic.highlight
                          ? 'text-white/90'
                          : 'text-gray-400 group-hover:text-white/90'
                      }`}
                    >
                      {count} مقالة
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* السيكشن 4: أحدث المقالات */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-white/5">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold mb-3">
              • • الأحدث
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">أحدث المقالات</h2>
            <p className="text-sm sm:text-base text-gray-400 mt-1">
              محتوى جديد طازج من المطبعة
            </p>
          </div>

          <Link
            to="/blog"
            className="text-sm font-bold text-orange-400 hover:text-orange-300 transition flex items-center gap-1"
          >
            <span>عرض جميع المقالات</span>
            <span>←</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestPosts.map((post) => (
            <div
              key={post.id}
              className="group bg-[#141414] border border-white/10 hover:border-orange-500/40 rounded-2xl overflow-hidden flex flex-col justify-between transition"
            >
              <div>
                <Link to={`/blog/${post.slug}`} className="relative h-48 block overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/75 text-white text-xs font-semibold">
                    {post.category}
                  </span>
                </Link>

                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-2.5">
                    <span>{post.readTime}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>

                  <Link to={`/blog/${post.slug}`}>
                    <h3 className="text-lg font-extrabold text-white group-hover:text-orange-400 transition mb-2 leading-snug line-clamp-2">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="text-xs sm:text-sm text-gray-400 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 py-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="text-xs">
                    <p className="font-bold text-white">{post.author.name}</p>
                    <p className="text-[11px] text-gray-400">{post.author.role}</p>
                  </div>
                </div>

                <Link
                  to={`/blog/${post.slug}`}
                  aria-label={`اقرأ ${post.title}`}
                  className="w-8 h-8 rounded-full bg-orange-500/15 hover:bg-orange-500 text-orange-400 hover:text-white flex items-center justify-center text-xs transition"
                >
                  &lt;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* السيكشن 5: اشترك في نشرتنا الإخبارية */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-[#141414] border border-white/10 rounded-3xl p-8 sm:p-12 text-center shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center mx-auto mb-5 text-xl shadow-md shadow-orange-500/30">
            ✉️
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3">
            اشترك في نشرتنا الإخبارية
          </h2>

          <p className="text-xs sm:text-base text-gray-400 max-w-xl mx-auto mb-8 leading-relaxed">
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="max-w-lg mx-auto flex flex-col sm:flex-row items-stretch gap-3 mb-6"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="أدخل بريدك الإلكتروني"
              className="flex-1 bg-[#1e1e1e] border border-white/10 focus:border-orange-500 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-linear-to-l from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm transition cursor-pointer shrink-0"
            >
              {subscribed ? 'تم الاشتراك ✓' : 'اشترك الآن'}
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-400">
            <span>انضم لـ +10,000 مصور</span>
            <span>•</span>
            <span>بدون إزعاج</span>
            <span>•</span>
            <span>إلغاء الاشتراك في أي وقت</span>
          </div>
        </div>
      </section>
    </div>
  );
}