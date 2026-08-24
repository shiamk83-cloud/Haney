import React, { useState } from 'react';
import { Language, WebsiteCategory } from '../types';
import { Sparkles, Globe, Menu, X, ArrowRight, Palette } from 'lucide-react';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  category: WebsiteCategory;
  onSelectCategory: (cat: WebsiteCategory) => void;
  siteName: string;
  themeColor: string;
  onChangeTheme: (color: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  category,
  onSelectCategory,
  siteName,
  themeColor,
  onChangeTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showThemePicker, setShowThemePicker] = useState(false);

  const colors = [
    { name: 'Indigo', value: 'indigo', hex: '#6366f1' },
    { name: 'Emerald', value: 'emerald', hex: '#10b981' },
    { name: 'Rose', value: 'rose', hex: '#f43f5e' },
    { name: 'Amber', value: 'amber', hex: '#f59e0b' },
    { name: 'Cyan', value: 'cyan', hex: '#06b6d4' },
  ];

  const navLinks = [
    { nameBn: 'হোম', nameEn: 'Home', href: '#home' },
    { nameBn: 'সেবাসমূহ', nameEn: 'Services', href: '#services' },
    { nameBn: 'পোর্টফোলিও', nameEn: 'Portfolio', href: '#portfolio' },
    { nameBn: 'গ্রাহক রিভিউ', nameEn: 'Reviews', href: '#testimonials' },
    { nameBn: 'যোগাযোগ', nameEn: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-indigo-400" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-slate-900 tracking-tight leading-tight">
                {siteName}
              </span>
              <span className="text-xs text-slate-500 font-medium capitalize">
                {category} mode
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors"
              >
                {lang === 'bn' ? link.nameBn : link.nameEn}
              </a>
            ))}
          </nav>

          {/* Action Bar */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Category Selector */}
            <div className="flex items-center p-1 bg-slate-100 rounded-lg text-xs font-medium">
              {(['agency', 'portfolio', 'ecommerce', 'blog'] as WebsiteCategory[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`px-2.5 py-1 rounded-md capitalize transition-all ${
                    category === cat
                      ? 'bg-white text-slate-900 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Language Toggle */}
            <button
              id="lang-toggle-btn"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              title={lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
            >
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span>{lang === 'bn' ? 'EN' : 'বাংলা'}</span>
            </button>

            {/* Theme Picker Dropdown */}
            <div className="relative">
              <button
                id="theme-picker-btn"
                onClick={() => setShowThemePicker(!showThemePicker)}
                className="p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
                title="Change accent color"
              >
                <Palette className="w-4 h-4 text-slate-600" />
              </button>

              {showThemePicker && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-slate-200 rounded-xl shadow-lg p-2.5 z-50">
                  <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 px-1">
                    Accent Color
                  </p>
                  <div className="flex gap-2">
                    {colors.map((c) => (
                      <button
                        key={c.value}
                        onClick={() => {
                          onChangeTheme(c.value);
                          setShowThemePicker(false);
                        }}
                        className={`w-6 h-6 rounded-full border-2 transition-transform ${
                          themeColor === c.value
                            ? 'scale-110 border-slate-900 ring-2 ring-slate-200'
                            : 'border-transparent hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* CTA Button */}
            <a
              id="nav-cta-btn"
              href="#contact"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all"
            >
              <span>{lang === 'bn' ? 'বার্তা পাঠান' : 'Get in Touch'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onToggleLang}
              className="px-2.5 py-1 rounded-md border border-slate-200 text-xs font-semibold text-slate-700"
            >
              {lang === 'bn' ? 'EN' : 'বাং'}
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 rounded-lg hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-3 pb-6 space-y-4">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
              >
                {lang === 'bn' ? link.nameBn : link.nameEn}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100">
            <p className="text-xs font-semibold text-slate-400 mb-2">
              {lang === 'bn' ? 'ওয়েবসাইট টাইপ নির্বাচন করুন:' : 'Choose Website Type:'}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {(['agency', 'portfolio', 'ecommerce', 'blog'] as WebsiteCategory[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    onSelectCategory(cat);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-lg text-xs font-medium capitalize text-left border ${
                    category === cat
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
