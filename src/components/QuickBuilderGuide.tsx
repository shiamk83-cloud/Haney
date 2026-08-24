import React, { useState } from 'react';
import { Language, WebsiteCategory } from '../types';
import { HelpCircle, ChevronRight, Check, Sparkles, Copy, X } from 'lucide-react';

interface QuickBuilderGuideProps {
  lang: Language;
  onSelectCategory: (cat: WebsiteCategory) => void;
  currentCategory: WebsiteCategory;
}

export const QuickBuilderGuide: React.FC<QuickBuilderGuideProps> = ({
  lang,
  onSelectCategory,
  currentCategory,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const promptIdeas = [
    {
      titleBn: 'অনলাইন শপ / ই-কমার্স ওয়েবসাইট',
      titleEn: 'E-commerce Online Store',
      cat: 'ecommerce' as WebsiteCategory,
      promptBn: 'আমার জন্য একটি অনলাইন কাপড়ের/গ্যাজেটের শপ ওয়েবসাইট বানিয়ে দিন যাতে প্রোডাক্ট ফিল্টার, কার্ট এবং অর্ডার ফর্ম থাকে।',
      promptEn: 'Build me an online store with product catalog, cart system, filtering, and checkout form.',
    },
    {
      titleBn: 'পার্সোনাল পোর্টফোলিও ওয়েবসাইট',
      titleEn: 'Personal Portfolio / CV',
      cat: 'portfolio' as WebsiteCategory,
      promptBn: 'আমার একটি পার্সোনাল পোর্টফোলিও ওয়েবসাইট প্রয়োজন যেখানে আমার স্কিল, প্রজেক্ট, সিভি ডাউনলোড এবং কন্টাক্ট সেকশন থাকবে।',
      promptEn: 'Create a personal developer/designer portfolio with interactive project showcases, bio, and resume download.',
    },
    {
      titleBn: 'ডিজিটাল এজেন্সি / বিজনেস সাইট',
      titleEn: 'Agency / Business Landing Page',
      cat: 'agency' as WebsiteCategory,
      promptBn: 'আমাদের আইটি ফার্ম/এজেন্সির জন্য একটি আধুনিক সার্ভিস ল্যান্ডিং পেজ তৈরি করুন যাতে প্রাইসিং টেবিল এবং রিভিউ থাকে।',
      promptEn: 'Build a high-converting corporate agency site with service packages, pricing plans, and client reviews.',
    },
    {
      titleBn: 'ব্লগ ও ম্যাগাজিন ওয়েবসাইট',
      titleEn: 'Blog & Content Hub',
      cat: 'blog' as WebsiteCategory,
      promptBn: 'প্রযুক্তি এবং ভ্রমণ বিষয়ক একটি ব্লগ ওয়েবসাইট তৈরি করুন যেখানে আর্টিকেল রিডিং, ক্যাটাগরি এবং সার্চ অপশন থাকবে।',
      promptEn: 'Design a clean editorial blog with categorized articles, reading time, author profiles, and search.',
    },
  ];

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <>
      {/* Floating Helper Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          id="builder-guide-toggle"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 px-4 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full shadow-2xl border border-slate-700 hover:scale-105 transition-all text-xs font-semibold"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{lang === 'bn' ? 'কী ধরনের ওয়েবসাইট চান?' : 'Website Builder Ideas'}</span>
        </button>
      </div>

      {/* Helper Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            {/* Header */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-xs border-b border-slate-100 p-5 flex items-center justify-between z-10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">
                    {lang === 'bn' ? 'কী ধরনের ওয়েবসাইট বানাতে চান?' : 'Select a Website Archetype'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {lang === 'bn'
                      ? 'নিচের ক্যাটাগরিগুলো থেকে বেছে নিন বা সরাসরি নির্দেশ দিন:'
                      : 'Choose an option below to apply instant layout or copy a prompt:'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {promptIdeas.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border transition-all text-left flex flex-col justify-between ${
                      currentCategory === item.cat
                        ? 'border-indigo-600 bg-indigo-50/40 ring-1 ring-indigo-600'
                        : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-sm text-slate-900">
                          {lang === 'bn' ? item.titleBn : item.titleEn}
                        </span>
                        {currentCategory === item.cat && (
                          <span className="text-[11px] font-bold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-md">
                            {lang === 'bn' ? 'সক্রিয়' : 'Active'}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-3 mb-4">
                        &ldquo;{lang === 'bn' ? item.promptBn : item.promptEn}&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60">
                      <button
                        onClick={() => {
                          onSelectCategory(item.cat);
                          setIsOpen(false);
                        }}
                        className="flex-1 text-center py-1.5 px-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1"
                      >
                        <span>{lang === 'bn' ? 'প্রিভিউ করুন' : 'Preview'}</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>

                      <button
                        onClick={() => handleCopy(lang === 'bn' ? item.promptBn : item.promptEn, idx)}
                        className="p-1.5 rounded-lg border border-slate-300 hover:bg-white text-slate-600 transition-colors"
                        title="Copy text"
                      >
                        {copiedIndex === idx ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-slate-100 text-xs text-slate-600 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <p>
                  {lang === 'bn'
                    ? 'আপনি চ্যাটে যেকোনো বিশেষ রিকোয়ারমেন্ট (যেমন: আপনার ব্র্যান্ড নাম, রঙ, প্রোডাক্ট লিস্ট বা বিশেষ কোনো ফিচার) উল্লেখ করতে পারেন — আমি তাৎক্ষণিকভাবে আপনার চাহিদা অনুযায়ী কোড আপডেট করে দেব!'
                    : 'You can also specify your brand name, colors, products, or custom features in the chat prompt, and I will customize the entire site instantly.'}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold rounded-lg"
              >
                {lang === 'bn' ? 'ঠিক আছে' : 'Got it'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
