import React from 'react';
import { Language } from '../types';
import { Users, Award, Briefcase, Zap } from 'lucide-react';

interface StatsProps {
  lang: Language;
}

export const Stats: React.FC<StatsProps> = ({ lang }) => {
  const stats = [
    {
      icon: Briefcase,
      value: '120+',
      labelBn: 'সফল প্রজেক্ট সম্পন্ন',
      labelEn: 'Projects Completed',
    },
    {
      icon: Users,
      value: '99%',
      labelBn: 'সন্তুষ্ট ক্লায়েন্ট রেটিং',
      labelEn: 'Client Satisfaction',
    },
    {
      icon: Award,
      value: '5+ Years',
      labelBn: 'অভিজ্ঞতা ও দক্ষতা',
      labelEn: 'Industry Experience',
    },
    {
      icon: Zap,
      value: '0.4s',
      labelBn: 'গড় পেজ লোডিং টাইম',
      labelEn: 'Average Load Time',
    },
  ];

  return (
    <section className="py-12 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center text-center p-4 rounded-xl bg-slate-800/40 border border-slate-800"
              >
                <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-400 font-medium">
                  {lang === 'bn' ? stat.labelBn : stat.labelEn}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
