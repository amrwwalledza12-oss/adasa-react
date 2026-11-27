import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router';
import postsData from '../../data/posts.json';

export default function Blog() {
  const { posts } = postsData;
  const [searchParams, setSearchParams] = useSearchParams();

  const categories = ['جميع المقالات', 'إضاءة', 'بورتريه', 'مناظر طبيعية', 'تقنيات', 'معدات'];

  const initialCategory = searchParams.get('category') || 'جميع المقالات';
  const [selectedCategory, setSelectedCategory] = useState(
    categories.includes(initialCategory) ? initialCategory : 'جميع المقالات'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  // تحديث الفلتر لو المستخدم ضغط على تصنيف من الفوتر أو غير الرابط
  useEffect(() => {
    const categoryFromUrl = searchParams.get('category');
    if (categoryFromUrl && categories.includes(categoryFromUrl)) {
      setSelectedCategory(categoryFromUrl);
      setCurrentPage(1);
    } else if (!categoryFromUrl) {
      setSelectedCategory('جميع المقالات');
    }
  }, [searchParams]);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    if (category === 'جميع المقالات') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  // فلترة المقالات بالتصنيف + البحث
  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === 'جميع المقالات' || post.category === selectedCategory;

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === '' ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q) ||
      (post.tags && post.tags.some((tag) => tag.toLowerCase().includes(q)));

    return matchesCategory && matchesSearch;
  });

  // حساب صفحات العرض (Pagination)
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / postsPerPage));
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage);

  return (
    <div dir="rtl" className="bg-[#0a0a0a] text-white min-h-screen pb-16">
      {/* هيرو المدونة */}
      <section className="relative overflow-hidden py-16 px-4 border-b border-white/10 text-center">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold mb-4">
            • • مدونتنا
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            استكشف <span className="text-orange-500">مقالاتنا</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

      {/* شريط البحث + أزرار التصنيفات */}
      <section className="border-b border-white/10 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* مربع البحث */}
          <div className="relative w-full lg:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="ابحث في المقالات..."
              className="w-full bg-[#161616] border border-white/10 focus:border-orange-500 rounded-xl py-2.5 pr-4 pl-10 text-sm text-white placeholder-gray-500 outline-none transition"
            />
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
              🔍
            </span>
          </div>

          {/* أزرار الفلترة */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryClick(category)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    isActive
                      ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                      : 'bg-[#161616] text-gray-300 hover:text-white border border-white/10'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* شريط العدد + التبديل بين الشبكة والقائمة */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-400">
            عرض <span className="text-white font-bold">{filteredPosts.length}</span> مقالات
          </p>

          {/* أزرار Grid / List */}
          <div className="flex items-center gap-1 bg-[#161616] p-1 rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              title="عرض شبكي"
              className={`p-2 rounded-lg transition cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('list')}
              title="عرض قائمة"
              className={`p-2 rounded-lg transition cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* عرض المقالات */}
        {currentPosts.length === 0 ? (
          <div className="text-center py-16 bg-[#141414] rounded-2xl border border-white/10">
            <p className="text-gray-400 text-base">لا توجد مقالات مطابقة لبحثك حالياً.</p>
          </div>
        ) : viewMode === 'grid' ? (
          /* العرض الشبكي (Grid) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group bg-[#141414] border border-white/10 hover:border-orange-500/40 rounded-2xl overflow-hidden flex flex-col justify-between transition"
              >
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/75 text-white text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                      <span>{post.readTime}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>

                    <h2 className="text-lg font-extrabold text-white group-hover:text-orange-400 transition mb-2 leading-snug">
                      {post.title}
                    </h2>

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

                  <span className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-orange-500 text-orange-400 group-hover:text-white flex items-center justify-center text-xs transition">
                    ←
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* عرض القائمة (List) */
          <div className="space-y-4">
            {currentPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group bg-[#141414] border border-white/10 hover:border-orange-500/40 rounded-2xl overflow-hidden flex flex-col sm:flex-row transition"
              >
                <div className="sm:w-72 h-48 sm:h-auto shrink-0 overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/75 text-white text-xs font-semibold">
                    {post.category}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                      <span>{post.readTime}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>

                    <h2 className="text-xl font-extrabold text-white group-hover:text-orange-400 transition mb-2">
                      {post.title}
                    </h2>

                    <p className="text-sm text-gray-400 line-clamp-2 mb-4">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="text-xs font-bold text-white">{post.author.name}</span>
                    </div>

                    <span className="text-xs font-bold text-orange-400">اقرأ المقال ←</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* أزرار التنقل بين الصفحات (Pagination) */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="w-9 h-9 rounded-lg bg-[#161616] border border-white/10 text-gray-300 disabled:opacity-40 hover:border-orange-500 transition cursor-pointer"
              >
                &gt;
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`w-9 h-9 rounded-lg text-sm font-bold transition cursor-pointer ${
                    currentPage === page
                      ? 'bg-orange-500 text-white'
                      : 'bg-[#161616] border border-white/10 text-gray-300 hover:border-orange-500'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="w-9 h-9 rounded-lg bg-[#161616] border border-white/10 text-gray-300 disabled:opacity-40 hover:border-orange-500 transition cursor-pointer"
              >
                &lt;
              </button>
            </div>
            <p className="text-xs text-gray-400">
              صفحة {currentPage} من {totalPages}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}