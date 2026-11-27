import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import postsData from '../../data/posts.json';

export default function PostDetails() {
  const { slug } = useParams();
  const { posts } = postsData;

  const post = posts.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!post) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center gap-4 px-4"
      >
        <h2 className="text-2xl font-bold">المقال غير موجود</h2>
        <Link
          to="/blog"
          className="px-5 py-2.5 rounded-full bg-orange-500 text-white font-semibold"
        >
          العودة للمدونة
        </Link>
      </div>
    );
  }

  const blocks = post.content.split('\n\n');
  const headings = blocks
    .filter((block) => block.startsWith('## '))
    .map((block) => block.replace('## ', '').trim());

  const relatedPosts = posts.filter((item) => item.id !== post.id).slice(0, 3);

  const scrollToHeading = (index) => {
    const el = document.getElementById(`heading-${index}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  let headingIndex = 0;

  return (
    <article dir="rtl" className="bg-[#0a0a0a] text-white min-h-screen pb-16">
      {/* هيرو المقال بصورة الخلفية + بياناته من posts.json */}
      <div className="relative min-h-430px sm:h-470px w-full overflow-hidden border-b border-white/10 flex flex-col justify-between">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0a0a0a] via-[#0a0a0a]/65 to-[#0a0a0a]/40" />

        {/* شريط المسار العلوي: هوم > المدونة > التصنيف */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6">
          <nav
            aria-label="مسار التنقل"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/65 border border-white/15 text-xs text-gray-200 backdrop-blur"
          >
            <Link
              to="/"
              title="الرئيسية"
              className="hover:text-orange-400 transition flex items-center"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </Link>
            <span className="text-gray-500">&gt;</span>
            <Link to="/blog" className="hover:text-orange-400 transition">
              المدونة
            </Link>
            <span className="text-gray-500">&gt;</span>
            <Link
              to={`/blog?category=${encodeURIComponent(post.category)}`}
              className="text-orange-400 font-semibold hover:underline"
            >
              {post.category}
            </Link>
          </nav>
        </div>

        {/* بيانات المقال الرئيسية */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 pb-10 pt-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-200 mb-4">
            <Link
              to={`/blog?category=${encodeURIComponent(post.category)}`}
              className="px-3.5 py-1 rounded-full bg-orange-500 text-white font-bold hover:bg-orange-600 transition"
            >
              {post.category}
            </Link>
            <span className="flex items-center gap-1.5 bg-black/50 px-3 py-1 rounded-full border border-white/10">
              <span>📅</span>
              <span>{post.date}</span>
            </span>
            <span className="flex items-center gap-1.5 bg-black/50 px-3 py-1 rounded-full border border-white/10">
              <span>⏱️</span>
              <span>{post.readTime}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold leading-tight max-w-4xl mb-6">
            {post.title}
          </h1>

          {/* بطاقة الكاتب في الهيرو */}
          <div className="inline-flex items-center gap-3 bg-black/60 border border-white/15 rounded-2xl px-4 py-2.5 backdrop-blur">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-11 h-11 rounded-full object-cover border border-orange-500/50"
            />
            <div>
              <p className="font-bold text-sm text-white">{post.author.name}</p>
              <p className="text-xs text-gray-300">{post.author.role}</p>
            </div>
          </div>
        </div>
      </div>

      {/* محتوى المقال + القائمة الجانبية */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* العمود الرئيسي للمقال */}
          <div className="lg:col-span-8 space-y-6">
            <blockquote className="p-5 rounded-2xl bg-orange-500/10 border-r-4 border-orange-500 text-orange-100 text-sm sm:text-base leading-relaxed">
              "{post.excerpt}"
            </blockquote>

            <div className="space-y-5 text-gray-300 leading-8 text-sm sm:text-base">
              {blocks.map((block, idx) => {
                if (block.startsWith('## ')) {
                  const currentIdx = headingIndex++;
                  return (
                    <h2
                      key={idx}
                      id={`heading-${currentIdx}`}
                      className="text-xl sm:text-2xl font-bold text-white pt-4 flex items-center gap-2 scroll-mt-24"
                    >
                      <span className="w-1.5 h-6 rounded-full bg-orange-500 inline-block" />
                      <span>{block.replace('## ', '')}</span>
                    </h2>
                  );
                }
                return <p key={idx}>{block}</p>;
              })}
            </div>

            {/* الوسوم */}
            {post.tags?.length > 0 && (
              <div className="p-5 rounded-2xl bg-[#141414] border border-white/10">
                <h3 className="text-sm font-bold text-white mb-3">الوسوم</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* بطاقة كاتب المقال */}
            <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-16 h-16 rounded-2xl object-cover"
              />
              <div>
                <span className="text-xs text-orange-400 font-semibold">كاتب المقال</span>
                <h3 className="text-lg font-bold text-white">{post.author.name}</h3>
                <p className="text-xs text-gray-400 mb-1">{post.author.role}</p>
                <p className="text-sm text-gray-300">
                  مصور فوتوغرافي شغوف بمشاركة المعرفة والخبرات العملية في عالم التصوير.
                </p>
              </div>
            </div>
          </div>

          {/* الشريط الجانبي */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            {/* محتويات المقال */}
            <div className="p-5 rounded-2xl bg-[#141414] border border-white/10">
              <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-orange-500">☰</span>
                <span>محتويات المقال</span>
              </h3>
              <ul className="space-y-2 text-sm">
                {headings.map((title, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => scrollToHeading(i)}
                      className="w-full text-right py-1.5 px-3 rounded-lg text-gray-300 hover:text-orange-400 hover:bg-white/5 transition flex items-center gap-2 cursor-pointer"
                    >
                      <span className="text-xs text-orange-500 font-bold">{i + 1}</span>
                      <span>{title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* تاريخ النشر ووقت القراءة */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-[#141414] border border-white/10 text-center">
                <div className="text-orange-400 text-sm mb-1">📅</div>
                <p className="text-xs sm:text-sm font-bold text-white">{post.date}</p>
                <p className="text-[11px] text-gray-400 mt-0.5">تاريخ النشر</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#141414] border border-white/10 text-center">
                <div className="text-orange-400 text-sm mb-1">⏱️</div>
                <p className="text-xs sm:text-sm font-bold text-white">{post.readTime}</p>
                <p className="text-[11px] text-gray-400 mt-0.5">وقت القراءة</p>
              </div>
            </div>

            {/* كارت: لا تفوّت جديدنا + تصفح المزيد */}
            <div className="p-6 rounded-2xl bg-linear-to-b from-orange-500/20 to-[#141414] border border-orange-500/30 text-center space-y-3">
              <div className="w-11 h-11 rounded-xl bg-orange-500/20 border border-orange-500/40 text-orange-400 flex items-center justify-center mx-auto text-lg">
                ✉️
              </div>
              <h3 className="text-lg font-extrabold text-white">لا تفوّت جديدنا</h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                اشترك للحصول على أحدث المقالات والتحديثات في عالم التصوير.
              </p>
              <Link
                to="/blog"
                className="mt-2 inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm transition"
              >
                تصفح المزيد ←
              </Link>
            </div>
          </aside>
        </div>

        {/* سيكشن: مقالات قد تعجبك */}
        <section className="mt-16 pt-12 border-t border-white/10">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">مقالات قد تعجبك</h2>
              <p className="text-sm text-gray-400 mt-1">استكشف المزيد من المحتوى المميز</p>
            </div>
            <Link
              to="/blog"
              className="text-sm font-bold text-orange-400 hover:text-orange-300 transition"
            >
              عرض الكل ←
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((item) => (
              <Link
                key={item.id}
                to={`/blog/${item.slug}`}
                className="group bg-[#141414] border border-white/10 hover:border-orange-500/40 rounded-2xl overflow-hidden transition flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 text-orange-400 text-xs font-semibold">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-white group-hover:text-orange-400 transition line-clamp-2 mb-3">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="px-4 pb-4 flex items-center justify-between text-xs text-gray-400">
                  <span>{item.author.name}</span>
                  <span>{item.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}