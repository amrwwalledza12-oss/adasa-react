import React, { useEffect } from 'react';
import { Link } from 'react-router';
import postsData from '../../data/posts.json';

export default function Privacy() {
  const { siteInfo } = postsData;
  const contactEmail = siteInfo?.email || 'hello@adasah.com';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const collectedData = [
    {
      title: 'بيانات الهوية:',
      desc: 'تشمل الاسم الأول، الاسم الأخير، اسم المستخدم أو معرف مشابه.',
    },
    {
      title: 'بيانات الاتصال:',
      desc: 'تشمل عنوان البريد الإلكتروني.',
    },
    {
      title: 'البيانات التقنية:',
      desc: 'تشمل عنوان IP، نوع المتصفح، المنطقة الزمنية، ونظام التشغيل.',
    },
    {
      title: 'بيانات الاستخدام:',
      desc: 'تشمل معلومات حول كيفية استخدامك لموقعنا وخدماتنا.',
    },
  ];

  const usagePurposes = [
    'لتقديم خدمتنا والحفاظ عليها',
    'لإخطارك بالتغييرات في خدمتنا',
    'لتقديم دعم العملاء',
    'لجمع تحليلات أو معلومات قيمة لتحسين خدمتنا',
    'لمراقبة استخدام خدمتنا',
    'لاكتشاف ومنع ومعالجة المشاكل التقنية',
  ];

  const userRights = [
    'طلب الوصول إلى بياناتك الشخصية',
    'طلب تصحيح بياناتك الشخصية',
    'طلب مسح بياناتك الشخصية',
    'الاعتراض على معالجة بياناتك الشخصية',
    'طلب تقييد معالجة بياناتك الشخصية',
    'الحق في سحب الموافقة',
  ];

  return (
    <div dir="rtl" className="bg-[#0a0a0a] text-white min-h-screen pb-16">
      {/* الهيرو العلوي مع خلفية المربعات */}
      <section className="relative overflow-hidden py-16 md:py-20 px-4 border-b border-white/10 text-center">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-450px h-250px bg-orange-500/10 blur-[110px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          {/* مسار التنقل */}
          <nav className="inline-flex items-center gap-2 text-xs text-gray-300 mb-6">
            <Link to="/" className="hover:text-orange-400 transition">
              الرئيسية
            </Link>
            <span className="text-gray-500">&gt;</span>
            <span className="text-orange-400 font-semibold">سياسة الخصوصية</span>
          </nav>

          {/* أيقونة القفل */}
          <div className="w-12 h-12 rounded-2xl bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center mx-auto mb-5">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">
            سياسة الخصوصية
          </h1>
          <p className="text-xs sm:text-sm text-gray-400">
            آخر تحديث: 15 يناير 2026
          </p>
        </div>
      </section>

      {/* المحتوى الرئيسي */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 space-y-10">
        {/* صندوق التنبيه العلوي: خصوصيتك تهمنا */}
        <div className="p-5 sm:p-6 rounded-2xl bg-linear-to-l from-orange-500/20 to-[#18120e] border border-orange-500/35 flex items-start gap-3.5">
          <span className="text-orange-400 text-xl mt-0.5">🛡️</span>
          <div>
            <h2 className="font-bold text-orange-300 text-sm sm:text-base mb-1">
              خصوصيتك تهمنا
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              نحن ملتزمون بحماية معلوماتك الشخصية والشفافية بشأن ما نجمعه.
            </p>
          </div>
        </div>

        {/* 1. مقدمة */}
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-orange-500 inline-block shrink-0" />
            <span>مقدمة</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-300 leading-8 pr-9">
            مرحباً بك في عدسة. نحن نحترم خصوصيتك وملتزمون بحماية بياناتك الشخصية. ستعلمك سياسة الخصوصية هذه بكيفية العناية ببياناتك الشخصية عند زيارة موقعنا وتخبرك عن حقوق الخصوصية الخاصة بك.
          </p>
        </section>

        {/* 2. المعلومات التي نجمعها */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-orange-500 inline-block shrink-0" />
            <span>المعلومات التي نجمعها</span>
          </h2>
          <ul className="space-y-3 pr-9 text-sm sm:text-base text-gray-300">
            {collectedData.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="w-4 h-4 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-[10px] mt-1.5 shrink-0">
                  ✓
                </span>
                <span>
                  <strong className="text-white">{item.title}</strong> {item.desc}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* 3. كيف نستخدم معلوماتك */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-orange-500 inline-block shrink-0" />
            <span>كيف نستخدم معلوماتك</span>
          </h2>
          <ul className="space-y-3 pr-9 text-sm sm:text-base text-gray-300">
            {usagePurposes.map((purpose, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="w-4 h-4 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-[10px] mt-1.5 shrink-0">
                  ✓
                </span>
                <span>{purpose}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. ملفات تعريف الارتباط */}
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-orange-500 inline-block shrink-0" />
            <span>ملفات تعريف الارتباط</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-300 leading-8 pr-9">
            نستخدم ملفات تعريف الارتباط وتقنيات التتبع المشابهة لتتبع النشاط على موقعنا. يمكنك توجيه متصفحك لرفض جميع ملفات تعريف الارتباط أو للإشارة عند إرسال ملف تعريف ارتباط. ومع ذلك، إذا لم تقبل ملفات تعريف الارتباط، فقد لا تتمكن من استخدام بعض أجزاء موقعنا.
          </p>
        </section>

        {/* 5. أمان البيانات */}
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-orange-500 inline-block shrink-0" />
            <span>أمان البيانات</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-300 leading-8 pr-9">
            لقد وضعنا تدابير أمنية مناسبة لمنع فقدان بياناتك الشخصية أو استخدامها أو الوصول إليها بشكل غير مصرح به عن طريق الخطأ. نحن نحد الوصول إلى بياناتك الشخصية لأولئك الذين لديهم حاجة عملية للمعرفة.
          </p>
        </section>

        {/* 6. حقوقك */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-orange-500 inline-block shrink-0" />
            <span>حقوقك</span>
          </h2>
          <ul className="space-y-3 pr-9 text-sm sm:text-base text-gray-300">
            {userRights.map((right, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="w-4 h-4 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-[10px] mt-1.5 shrink-0">
                  ✓
                </span>
                <span>{right}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 7. تواصل معنا */}
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-orange-500 inline-block shrink-0" />
            <span>تواصل معنا</span>
          </h2>
          <div className="pr-9 space-y-2 text-sm sm:text-base text-gray-300">
            <p>إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا:</p>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-semibold transition"
            >
              <span>✉️</span>
              <span dir="ltr">{contactEmail}</span>
            </a>
          </div>
        </section>

        {/* السطر السفلي مع رابط شروط الخدمة */}
        <div className="pt-8 border-t border-white/10 text-center text-xs sm:text-sm text-gray-400">
          باستخدام موقعنا، فإنك توافق على سياسة الخصوصية هذه. انظر أيضاً{' '}
          <Link
            to="/terms"
            className="text-orange-400 hover:text-orange-300 font-bold underline underline-offset-4 transition"
          >
            شروط الخدمة
          </Link>
        </div>
      </div>
    </div>
  );
}