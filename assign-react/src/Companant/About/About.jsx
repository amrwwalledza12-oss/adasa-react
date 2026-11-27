import React from 'react';
import { Link } from 'react-router';
import postsData from '../../data/posts.json';

export default function About() {
  const { siteInfo } = postsData;
  const contactEmail = siteInfo?.email || 'hello@adasah.com';

  const stats = [
    {
      number: '+2 مليون',
      label: 'قارئ شهرياً',
      icon: '👥',
    },
    {
      number: '500+',
      label: 'مقالة منشورة',
      icon: '📰',
    },
    {
      number: '50+',
      label: 'كاتب خبير',
      icon: '✍️',
    },
    {
      number: '15+',
      label: 'تصنيف',
      icon: '📁',
    },
  ];

  const values = [
    {
      title: 'الجودة أولاً',
      description: 'محتوى مدروس ومكتوب بخبرة',
      icon: '🎯',
    },
    {
      title: 'تركيز عملي',
      description: 'أمثلة واقعية يمكنك تطبيقها اليوم',
      icon: '⚡',
    },
    {
      title: 'المجتمع',
      description: 'تعلم مع آلاف المصورين',
      icon: '🤝',
    },
    {
      title: 'دائماً محدث',
      description: 'أحدث الاتجاهات وأفضل الممارسات',
      icon: '🔄',
    },
  ];

  return (
    <div dir="rtl" className="bg-[#0a0a0a] text-white">
      {/* السيكشن 1: المهمة والإحصائيات */}
      <section className="relative overflow-hidden py-20 md:py-24 px-4 border-b border-white/10">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w:500px h:280px bg-orange-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs sm:text-sm font-semibold mb-6">
            • • من نحن
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            مهمتنا هي{' '}
            <span className="text-orange-500">الإعلام والإلهام</span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-lg max-w-3xl mx-auto leading-relaxed mb-14">
            {siteInfo?.description ||
              'مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.'}{' '}
            نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-[#141414]/95 border border-white/10 hover:border-orange-500/40 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 transition"
              >
                <span className="text-xl text-orange-400">{item.icon}</span>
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

      {/* السيكشن 2: قيمنا */}
      <section className="py-16 md:py-20 px-4 sm:px-6 border-b border-white/10 bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
              <span className="text-orange-500">|</span> قيمنا{' '}
              <span className="text-orange-500">|</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              المبادئ التي توجه كل ما نقوم بإنشائه
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((val, index) => (
              <div
                key={index}
                className="bg-[#151515] border border-white/10 hover:border-orange-500/40 rounded-2xl p-6 text-center flex flex-col items-center justify-center gap-3 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center text-lg">
                  {val.icon}
                </div>
                <h3 className="text-lg font-extrabold text-white">{val.title}</h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* السيكشن 3: لديك أسئلة؟ دعنا نتحدث! */}
      <section className="py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto rounded-3xl bg-linear-to-l from-orange-600 via-orange-500 to-amber-500 p-8 sm:p-14 text-center text-white shadow-xl shadow-orange-500/15">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
            لديك أسئلة؟ دعنا نتحدث!
          </h2>

          <p className="text-sm sm:text-lg text-white/95 max-w-2xl mx-auto leading-relaxed mb-8">
            نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {/* يفتح الإيميل للتواصل مباشرة */}
            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent('تواصل مع مدونة عدسة')}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#18120e] hover:bg-black text-white font-bold text-sm sm:text-base shadow-md transition"
            >
              <span>✉️</span>
              <span>تواصل معنا</span>
            </a>

            {/* ينقلك لصفحة المدونة */}
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/50 font-bold text-sm sm:text-base transition"
            >
              <span>تصفح المقالات</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}