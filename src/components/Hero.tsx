import React from 'react';
import { Language, WebsiteCategory } from '../types';
import { CATEGORY_PRESETS } from '../data';
import { ArrowRight, Sparkles, CheckCircle2, Code2, Rocket, Layers } from 'lucide-react';

interface HeroProps {
  lang: Language;
  category: WebsiteCategory;
  themeColor: string;
}

export const Hero: React.FC<HeroProps> = ({ lang, category, themeColor }) => {
  const currentPreset = CATEGORY_PRESETS[category];

  const getColorClass = () => {
    switch (themeColor) {
      case 'emerald':
        return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case 'rose':
        return 'text-rose-600 bg-rose-50 border-rose-200';
      case 'amber':
        return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'cyan':
        return 'text-cyan-600 bg-cyan-50 border-cyan-200';
      default:
        return 'text-indigo-600 bg-indigo-50 border-indigo-200';
    }
  };

  const getPrimaryBtnClass = () => {
    switch (themeColor) {
      case 'emerald':
        return 'bg-emerald-600 hover:bg-emerald-700 text-white';
      case 'rose':
        return 'bg-rose-600 hover:bg-rose-700 text-white';
      case 'amber':
        return 'bg-amber-600 hover:bg-amber-700 text-white';
      case 'cyan':
        return 'bg-cyan-600 hover:bg-cyan-700 text-white';
      default:
        return 'bg-indigo-600 hover:bg-indigo-700 text-white';
    }
  };

  return (
    <section id="home" className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-slate-100 rounded-full blur-3xl -z-10 opacity-70 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold tracking-wide shadow-xs backdrop-blur-xs">
              <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${getColorClass()}`}>
                {lang === 'bn' ? currentPreset.nameBn : currentPreset.nameEn}
              </span>
              <span className="text-slate-600 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                {lang === 'bn' ? 'আধুনিক রেসপনসিভ ওয়েবসাইট' : 'Modern Responsive Architecture'}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.2]">
              {lang === 'bn' ? currentPreset.heroTitleBn : currentPreset.heroTitleEn}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {lang === 'bn' ? currentPreset.heroSubtitleBn : currentPreset.heroSubtitleEn}
            </p>

            {/* Key benefits pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-xs font-medium text-slate-600">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>{lang === 'bn' ? '১০০% মোবাইল ফ্রেন্ডলি' : '100% Mobile Ready'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>{lang === 'bn' ? 'দ্রুত লোডিং স্পিড' : 'Lightning Fast'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>{lang === 'bn' ? 'এসইও অপটিমাইজড' : 'SEO Friendly'}</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-4">
              <a
                id="hero-primary-cta"
                href="#contact"
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg transition-all ${getPrimaryBtnClass()}`}
              >
                <span>{lang === 'bn' ? currentPreset.ctaTextBn : currentPreset.ctaTextEn}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                id="hero-secondary-cta"
                href="#portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-all shadow-xs"
              >
                <span>{lang === 'bn' ? 'প্রজেক্ট দেখুন' : 'Explore Portfolio'}</span>
              </a>
            </div>
          </div>

          {/* Right Hero Graphic Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md bg-gradient-to-b from-slate-900 to-slate-950 p-6 rounded-2xl shadow-2xl border border-slate-800 text-white">
              {/* Top Card Bar */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="text-[11px] font-mono text-slate-400">
                  responsive_preview.tsx
                </div>
              </div>

              {/* Code / Visual Mock */}
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                    <Rocket className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">
                      {lang === 'bn' ? 'রেডি টু লঞ্চ আর্কিটেকচার' : 'Production Ready'}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {lang === 'bn' ? 'ক্লিন কোড ও আধুনিক ইন্টারফেস' : 'High modularity & spotless code'}
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">
                      {lang === 'bn' ? 'রিঅ্যাক্ট + টেইলউইন্ড' : 'React 19 + Tailwind CSS'}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {lang === 'bn' ? 'সহজ কাস্টমাইজেশন ও স্কেলেবিলিটি' : 'Smooth animations & flexible layout'}
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">
                      {lang === 'bn' ? 'বাংলা ও ইংরেজি সাপোর্ট' : 'Bilingual Localization'}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {lang === 'bn' ? 'যেকোনো ভাষায় সহজে রূপান্তরযোগ্য' : 'Seamless multi-language capability'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Status footer inside card */}
              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Preview
                </span>
                <span className="font-mono text-[11px] text-slate-500">v2.4.0</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
