import React, { useState } from 'react';
import { Language, WebsiteCategory, PortfolioItem } from '../types';
import { PORTFOLIO_DATA, CATEGORY_PRESETS } from '../data';
import { ExternalLink, Eye, X } from 'lucide-react';

interface PortfolioProps {
  lang: Language;
  category: WebsiteCategory;
}

export const Portfolio: React.FC<PortfolioProps> = ({ lang, category }) => {
  const currentPreset = CATEGORY_PRESETS[category];
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [activeModalItem, setActiveModalItem] = useState<PortfolioItem | null>(null);

  const tags = ['All', 'E-Commerce', 'Web App', 'Corporate', 'Real Estate'];

  const filteredItems =
    selectedTag === 'All'
      ? PORTFOLIO_DATA
      : PORTFOLIO_DATA.filter((item) => item.tag === selectedTag);

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              {lang === 'bn' ? currentPreset.portfolioTitleBn : currentPreset.portfolioTitleEn}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              {lang === 'bn'
                ? 'আমাদের সাম্প্রতিক কিছু উল্লেখযোগ্য ওয়েব প্রজেক্ট ও সফল কেস স্টাডি।'
                : 'A curated selection of our recently launched web platforms and digital experiences.'}
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedTag === tag
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Image with overlay */}
              <div className="relative aspect-16/10 overflow-hidden bg-slate-200">
                <img
                  src={item.image}
                  alt={item.titleEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button
                    onClick={() => setActiveModalItem(item)}
                    className="p-3 bg-white/90 hover:bg-white text-slate-900 rounded-full shadow-lg transition-transform hover:scale-110"
                    title="Quick Preview"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/95 backdrop-blur-xs text-slate-900 font-semibold text-xs rounded-md shadow-xs">
                    {item.tag}
                  </span>
                </div>
              </div>

              {/* Card Meta */}
              <div className="p-6 bg-white flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">
                    {lang === 'bn' ? item.categoryBn : item.categoryEn}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-1">
                    {lang === 'bn' ? item.titleBn : item.titleEn}
                  </h3>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">
                    {lang === 'bn' ? 'সম্পূর্ণ রেসপনসিভ' : 'Full Responsive'}
                  </span>
                  <button
                    onClick={() => setActiveModalItem(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
                  >
                    <span>{lang === 'bn' ? 'প্রিভিউ' : 'View Preview'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Modal Preview */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-indigo-100 text-indigo-700 text-xs font-semibold">
                  {activeModalItem.tag}
                </span>
                <h3 className="font-bold text-slate-900 text-sm">
                  {lang === 'bn' ? activeModalItem.titleBn : activeModalItem.titleEn}
                </h3>
              </div>
              <button
                onClick={() => setActiveModalItem(null)}
                className="p-1 rounded-lg text-slate-500 hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="aspect-16/9 rounded-xl overflow-hidden mb-4 bg-slate-100">
                <img
                  src={activeModalItem.image}
                  alt={activeModalItem.titleEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'bn'
                  ? 'এই ওয়েবসাইটটি সম্পূর্ণ মডার্ন ডিজাইন, আল্ট্রা-ফাস্ট পারফরম্যান্স এবং মোবাইল ডিভাইসের জন্য রেসপনসিভভাবে তৈরি করা হয়েছে।'
                  : 'This project is engineered with modern aesthetics, clean component architecture, optimal page load speed, and 100% responsiveness across all mobile, tablet, and desktop devices.'}
              </p>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setActiveModalItem(null)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg"
              >
                {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
