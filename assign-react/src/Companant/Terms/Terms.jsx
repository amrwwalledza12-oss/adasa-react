import React, { useEffect } from 'react';
import { Link } from 'react-router';
import postsData from '../../data/posts.json';

export default function Terms() {
  const { siteInfo } = postsData;
  const contactEmail = siteInfo?.email || 'hello@adasah.com';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const licenseRestrictions = [
    'تعديل أو نسخ المواد',
    'استخدام المواد لأي غرض تجاري أو للعرض العام',
    'محاولة فك أو عكس هندسة أي برنامج على الموقع',
    'إزالة أي حقوق نشر أو علامات ملكية من المواد',
    'نقل المواد إلى شخص آخر أو نسخها على أي خادم آخر',
  ];

  const userContentRestrictions = [
    'أن يكون تشهيرياً أو فاحشاً أو مسيئاً',
    'انتهاك حقوق الملكية الفكرية للآخرين',
    'احتواء فيروسات أو أكواد ضارة',
    'انتهاك أي قوانين أو لوائح معمول بها',
    'الإعلان عن منتجات أو خدمات غير مصرح بها',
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
            <span className="text-orange-400 font-semibold">شروط الخدمة</span>
          </nav>

          {/* أيقونة المستند */}
          <div className="w-12 h-12 rounded-2xl bg-orange-500/15 border border-orange-500/30 text-orange-400 flex items-center justify-center mx-auto mb-5">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">
            شروط الخدمة
          </h1>
          <p className="text-xs sm:text-sm text-gray-400">
            آخر تحديث: 15 يناير 2026
          </p>
        </div>
      </section>

      {/* المحتوى الرئيسي */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-12 space-y-10">
        {/* صندوق الإشعار العلوي */}
        <div className="p-5 sm:p-6 rounded-2xl bg-linear-to-l from-orange-500/20 to-[#18120e] border border-orange-500/35 flex items-start gap-3.5">
          <span className="text-orange-400 text-xl mt-0.5">⚠️</span>
          <div>
            <h2 className="font-bold text-orange-300 text-sm sm:text-base mb-1">
              إشعار مهم
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              يرجى قراءة شروط الخدمة هذه بعناية قبل استخدام موقعنا. بالوصول أو استخدام عدسة، فإنك توافق على الالتزام بهذه الشروط.
            </p>
          </div>
        </div>

        {/* 1. الموافقة على الشروط */}
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-orange-500 inline-block shrink-0" />
            <span>الموافقة على الشروط</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-300 leading-8 pr-9">
            بالوصول أو استخدام عدسة، فإنك توافق على الالتزام بشروط الخدمة هذه وجميع القوانين واللوائح المعمول بها. إذا لم توافق على أي من هذه الشروط، فأنت ممنوع من استخدام هذا الموقع أو الوصول إليه.
          </p>
        </section>

        {/* 2. رخصة الاستخدام */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-orange-500 inline-block shrink-0" />
            <span>رخصة الاستخدام</span>
          </h2>
          <div className="pr-9 space-y-3 text-sm sm:text-base text-gray-300 leading-8">
            <p>
              يُمنح الإذن للوصول المؤقت إلى المواد على موقع عدسة للعرض الشخصي غير التجاري فقط. هذا منح ترخيص وليس نقل ملكية.
            </p>
            <p className="font-bold text-white text-sm">بموجب هذا الترخيص لا يجوز لك:</p>
            <ul className="space-y-2.5">
              {licenseRestrictions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-red-400 font-bold text-xs mt-1.5 shrink-0">✕</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. إخلاء المسؤولية */}
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-orange-500 inline-block shrink-0" />
            <span>إخلاء المسؤولية</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-300 leading-8 pr-9">
            المواد الموجودة على موقع عدسة مقدمة على أساس &apos;كما هي&apos;. عدسة لا يقدم أي ضمانات، صريحة أو ضمنية، ويخلي مسؤوليته من جميع الضمانات الأخرى.
          </p>
        </section>

        {/* 4. القيود */}
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-orange-500 inline-block shrink-0" />
            <span>القيود</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-300 leading-8 pr-9">
            في أي حال من الأحوال، لن يكون عدسة أو مورديه مسؤولين عن أي أضرار ناتجة عن استخدام أو عدم القدرة على استخدام المواد على الموقع.
          </p>
        </section>

        {/* 5. محتوى المستخدم */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-orange-500 inline-block shrink-0" />
            <span>محتوى المستخدم</span>
          </h2>
          <div className="pr-9 space-y-3 text-sm sm:text-base text-gray-300 leading-8">
            <p>
              إذا نشرت محتوى على موقعنا (مثل التعليقات)، فإنك تمنحنا ترخيصاً غير حصري وعالمي ومجاني لاستخدام هذا المحتوى وإعادة إنتاجه وتعديله وتوزيعه.
            </p>
            <p className="font-bold text-white text-sm">يجب ألا يكون محتواك:</p>
            <ul className="space-y-2.5">
              {userContentRestrictions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-red-400 font-bold text-xs mt-1.5 shrink-0">✕</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. التعديلات */}
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-orange-500 inline-block shrink-0" />
            <span>التعديلات</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-300 leading-8 pr-9">
            قد يراجع عدسة شروط الخدمة هذه في أي وقت دون إشعار. باستخدام هذا الموقع، فإنك توافق على الالتزام بالنسخة الحالية من شروط الخدمة.
          </p>
        </section>

        {/* 7. معلومات الاتصال */}
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-3">
            <span className="w-6 h-6 rounded-md bg-orange-500 inline-block shrink-0" />
            <span>معلومات الاتصال</span>
          </h2>
          <div className="pr-9 space-y-2 text-sm sm:text-base text-gray-300">
            <p>إذا كان لديك أي أسئلة حول شروط الخدمة هذه، يرجى التواصل معنا:</p>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-semibold transition"
            >
              <span>✉️</span>
              <span dir="ltr">{contactEmail}</span>
            </a>
          </div>
        </section>

        {/* السطر السفلي مع رابط سياسة الخصوصية */}
        <div className="pt-8 border-t border-white/10 text-center text-xs sm:text-sm text-gray-400">
          باستخدام موقعنا، فإنك توافق على شروط الخدمة هذه. انظر أيضاً{' '}
          <Link
            to="/privacy"
            className="text-orange-400 hover:text-orange-300 font-bold underline underline-offset-4 transition"
          >
            سياسة الخصوصية
          </Link>
        </div>
      </div>
    </div>
  );
}