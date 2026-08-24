import React from 'react';
import { Language, WebsiteCategory } from '../types';
import { SERVICES_DATA, CATEGORY_PRESETS } from '../data';
import { Layout, Smartphone, Zap, ShieldCheck, ArrowUpRight } from 'lucide-react';

interface ServicesProps {
  lang: Language;
  category: WebsiteCategory;
}

export const Services: React.FC<ServicesProps> = ({ lang, category }) => {
  const currentPreset = CATEGORY_PRESETS[category];

  const getIcon = (name: string) => {
    switch (name) {
      case 'Layout':
        return <Layout className="w-6 h-6 text-indigo-600" />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-indigo-600" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-indigo-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-indigo-600" />;
      default:
        return <Layout className="w-6 h-6 text-indigo-600" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-slate-50 border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            {lang === 'bn' ? currentPreset.servicesTitleBn : currentPreset.servicesTitleEn}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            {lang === 'bn'
              ? 'আমরা আধুনিক প্রযুক্তির সমন্বয়ে সর্বাধুনিক সমাধান তৈরি করি যা আপনার কাজকে সহজ ও দ্রুত করে তোলে।'
              : 'End-to-end capabilities designed to help you launch faster, perform better, and scale seamlessly.'}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="group bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {getIcon(service.iconName)}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {lang === 'bn' ? service.titleBn : service.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {lang === 'bn' ? service.descBn : service.descEn}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-indigo-600 group-hover:text-indigo-700">
                <span>{lang === 'bn' ? 'বিস্তারিত জানুন' : 'Learn More'}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
