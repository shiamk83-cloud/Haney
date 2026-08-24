import React, { useState } from 'react';
import { Language } from '../types';
import { Sparkles, ArrowRight, Check } from 'lucide-react';

interface FooterProps {
  lang: Language;
  siteName: string;
}

export const Footer: React.FC<FooterProps> = ({ lang, siteName }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5 text-white">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-base tracking-tight text-white">
                {siteName}
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              {lang === 'bn'
                ? 'একটি আধুনিক, দ্রুতগতির এবং মোবাইল-রেসপনসিভ ওয়েবসাইট প্ল্যাটফর্ম। আপনার ব্যবসার সার্বিক ডিজিটাল অগ্রগতিতে আমরা প্রতিশ্রুতবদ্ধ।'
                : 'A modern, lightning-fast, and responsive digital website platform built for creators and growing businesses.'}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-xs tracking-wider uppercase">
              {lang === 'bn' ? 'নেভিগেশন' : 'Navigation'}
            </h4>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-white transition-colors">{lang === 'bn' ? 'হোম' : 'Home'}</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">{lang === 'bn' ? 'সেবাসমূহ' : 'Services'}</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">{lang === 'bn' ? 'পোর্টফোলিও' : 'Portfolio'}</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">{lang === 'bn' ? 'গ্রাহক রিভিউ' : 'Reviews'}</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">{lang === 'bn' ? 'যোগাযোগ' : 'Contact'}</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-xs tracking-wider uppercase">
              {lang === 'bn' ? 'সেবাসমূহ' : 'Solutions'}
            </h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-white transition-colors">{lang === 'bn' ? 'ওয়েব ডেভেলপমেন্ট' : 'Web Development'}</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">{lang === 'bn' ? 'UI/UX ডিজাইন' : 'UI/UX Design'}</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">{lang === 'bn' ? 'স্পিড অপটিমাইজেশন' : 'Performance Tuning'}</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">{lang === 'bn' ? 'সিকিউরিটি & এসইও' : 'SEO & Security'}</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-xs tracking-wider uppercase">
              {lang === 'bn' ? 'নিউজলেটার' : 'Newsletter'}
            </h4>
            <p className="text-slate-400 mb-3 text-[11px]">
              {lang === 'bn' ? 'নতুন আপডেট ও টিপস পেতে ইমেইল দিয়ে যুক্ত থাকুন।' : 'Stay updated with latest features & news.'}
            </p>
            {subscribed ? (
              <div className="flex items-center gap-1.5 text-emerald-400 font-medium text-xs bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-800">
                <Check className="w-4 h-4" />
                <span>{lang === 'bn' ? 'সাবস্ক্রাইব সম্পন্ন!' : 'Subscribed!'}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={lang === 'bn' ? 'আপনার ইমেইল...' : 'Your email...'}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs transition-colors"
                >
                  <span>{lang === 'bn' ? 'যুক্ত হোন' : 'Join'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>© {new Date().getFullYear()} {siteName}. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
