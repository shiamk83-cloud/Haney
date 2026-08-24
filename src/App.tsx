import React, { useState } from 'react';
import { Language, WebsiteCategory } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { QuickBuilderGuide } from './components/QuickBuilderGuide';

export default function App() {
  const [lang, setLang] = useState<Language>('bn');
  const [category, setCategory] = useState<WebsiteCategory>('agency');
  const [themeColor, setThemeColor] = useState<string>('indigo');

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'bn' ? 'en' : 'bn'));
  };

  const getSiteName = () => {
    switch (category) {
      case 'portfolio':
        return lang === 'bn' ? 'সাকিব হাসান | পোর্টফোলিও' : 'Sakib Hasan | Portfolio';
      case 'ecommerce':
        return lang === 'bn' ? 'অরা বাজার | শপ' : 'Aura Marketplace';
      case 'blog':
        return lang === 'bn' ? 'টেকইনসাইট | ব্লগ' : 'TechInsight Hub';
      case 'agency':
      default:
        return lang === 'bn' ? 'নেক্সাস ডিজিটাল' : 'Nexus Digital';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Top Banner with Quick Mode Indicator */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-medium text-slate-200">
              {lang === 'bn' ? 'লাইভ ওয়েবসাইট প্রিভিউ' : 'Live Website Preview Active'}
            </span>
            <span className="hidden sm:inline text-slate-500">•</span>
            <span className="hidden sm:inline text-slate-400">
              {lang === 'bn' ? 'বাংলা এবং ইংরেজি উভয় ভাষায় কাজ করে' : 'Bilingual Ready (Bangla & English)'}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            <span className="text-slate-400">
              {lang === 'bn' ? 'মোড নির্বাচন:' : 'Preset Mode:'}
            </span>
            <div className="flex gap-1.5 font-semibold">
              {(['agency', 'portfolio', 'ecommerce', 'blog'] as WebsiteCategory[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-2 py-0.5 rounded capitalize transition-all ${
                    category === cat
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <Navbar
        lang={lang}
        onToggleLang={toggleLanguage}
        category={category}
        onSelectCategory={setCategory}
        siteName={getSiteName()}
        themeColor={themeColor}
        onChangeTheme={setThemeColor}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero lang={lang} category={category} themeColor={themeColor} />
        <Stats lang={lang} />
        <Services lang={lang} category={category} />
        <Portfolio lang={lang} category={category} />
        <Testimonials lang={lang} />
        <Contact lang={lang} />
      </main>

      {/* Footer */}
      <Footer lang={lang} siteName={getSiteName()} />

      {/* Quick Interactive Guide Assistant Widget */}
      <QuickBuilderGuide
        lang={lang}
        onSelectCategory={setCategory}
        currentCategory={category}
      />
    </div>
  );
}
