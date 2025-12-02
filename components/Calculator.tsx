import React, { useState } from 'react';
import { Calculator as CalcIcon, DollarSign, Server, Monitor, CheckCircle, Database, Zap, Info, TrendingDown } from 'lucide-react';

interface CalculatorProps {
    lang?: 'ar' | 'en';
}

export const Calculator: React.FC<CalculatorProps> = ({ lang = 'ar' }) => {
  const [screens, setScreens] = useState<number>(5);

  const t = {
    ar: {
        server: 'Cloud Server',
        active: 'النظام نشط',
        connected: 'شاشات متصلة',
        question: 'أدخل عدد الشاشات',
        slide: 'حرك المؤشر لتحديد العدد وحساب التكلفة',
        
        // Breakdown Labels
        breakdown: 'تفاصيل التكلفة',
        unit_price: 'سعر الوحدة',
        quantity: 'العدد',
        server_fees: 'رسوم السيرفر',
        license_fees: 'تراخيص الشاشات',

        // Setup Box
        setup_title: 'رسوم إعداد وربط الشاشات بالنظام',
        setup_badge: 'لمرة واحدة',
        setup_tooltip: 'هذه الرسوم تغطي تكلفة الإعداد والتنصيب الفني لكل شاشة وربطها بالشبكة والسيرفر (تدفع لمرة واحدة فقط).',
        
        // Monthly Box
        monthly_title: 'الاشتراك الشهري الشامل',
        monthly_desc: 'سيرفر + إدارة + تحديثات',
        monthly_tooltip: 'هذا الاشتراك يغطي تكلفة السيرفر الخاص المتغير (VPS)، والدومين، وإدارة المنظومة، وخدمات التحديث والدعم الشهري.',
        
        // Average Box
        avg_title: 'متوسط تكلفة الشاشة الواحدة شهرياً',
        avg_tooltip: 'هذا الرقم يوضح الخصم الفعلي الذي تحصل عليه مع زيادة عدد الشاشات لديك، حيث يقل السعر بزيادة الكمية.',

        per_month: '/ شهرياً',
        note: 'السعر الشهري يشمل رسوم السيرفر المتغيرة (تبدأ من 750 ج.م وتزداد كل 15 شاشة) + تكلفة مخفضة لكل شاشة إضافية.',
        currency: 'ج.م'
    },
    en: {
        server: 'Cloud Server',
        active: 'System Active',
        connected: 'Screens Connected',
        question: 'Enter Number of Screens',
        slide: 'Slide to set the quantity and calculate cost',
        
        breakdown: 'Cost Breakdown',
        unit_price: 'Unit Price',
        quantity: 'Quantity',
        server_fees: 'Server Fees',
        license_fees: 'Screen Licenses',

        setup_title: 'Setup & Screen Connection Fee',
        setup_badge: 'One Time',
        setup_tooltip: 'Covers technical setup, installation per screen, and server connection.',
        
        monthly_title: 'Total Monthly Subscription',
        monthly_desc: 'Server + Management + Updates',
        monthly_tooltip: 'Covers variable VPS server cost, domain, system management, and monthly support.',
        
        avg_title: 'Average Cost Per Screen / Month',
        avg_tooltip: 'Shows the effective discount you get as volume increases.',

        per_month: '/ Month',
        note: 'Monthly price includes variable server fees (starting at 750 EGP, increasing every 15 screens) + discounted rate per additional screen.',
        currency: 'EGP'
    }
  };
  const text = t[lang];

  // --- Logic Implementation ---

  // 1. Setup Fee
  // 499 EGP per screen
  const setupUnitCost = 499;
  const setupCost = screens * setupUnitCost;

  // 2. Dynamic Server Cost
  // Base 750, increases 35% every full 15 screens.
  const serverIncrements = Math.floor((screens - 1) / 15);
  const serverCost = 750 * Math.pow(1.35, serverIncrements);

  // 3. Screen Subscription (Tiered)
  let screenSubCost = 0;
  let remainingScreens = screens;

  // Tier 1 (1-5)
  const tier1 = Math.min(remainingScreens, 5);
  screenSubCost += tier1 * 500;
  remainingScreens -= tier1;

  // Tier 2 (6-10)
  if (remainingScreens > 0) {
      const tier2 = Math.min(remainingScreens, 5);
      screenSubCost += tier2 * 450;
      remainingScreens -= tier2;
  }

  // Tier 3 (11-20)
  if (remainingScreens > 0) {
      const tier3 = Math.min(remainingScreens, 10);
      screenSubCost += tier3 * 400;
      remainingScreens -= tier3;
  }

  // Tier 4 (21-30)
  if (remainingScreens > 0) {
      const tier4 = Math.min(remainingScreens, 10);
      screenSubCost += tier4 * 350;
      remainingScreens -= tier4;
  }

  // Tier 5 (31+)
  if (remainingScreens > 0) {
      screenSubCost += remainingScreens * 300;
  }

  const totalMonthlyCost = serverCost + screenSubCost;
  const averageCost = totalMonthlyCost / screens;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-EG', { style: 'currency', currency: 'EGP', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-6xl mx-auto border border-white/10 flex flex-col lg:flex-row">
      
      {/* Visual Section (Left on Desktop) */}
      <div className="lg:w-4/12 bg-gray-900 p-8 relative overflow-hidden flex flex-col items-center justify-center min-h-[300px]">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#4b5563 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        {/* Central Server Node */}
        <div className="relative z-10 mb-8">
            <div className="w-24 h-24 bg-blue-900/50 rounded-full border-2 border-blue-500 flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.5)] animate-pulse">
                <Database size={40} className="text-blue-400" />
            </div>
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-blue-300 text-xs font-bold tracking-widest uppercase">
                {text.server}
            </div>
        </div>

        {/* Dynamic visuals */}
        <div className="relative w-full h-32 flex justify-center items-center">
             <div className="flex flex-wrap justify-center gap-4 max-w-xs transition-all duration-500">
                {Array.from({ length: Math.min(screens, 6) }).map((_, i) => (
                    <div key={i} className={`flex flex-col items-center transform transition-all duration-300 ${i === 5 && screens > 6 ? 'scale-110' : 'scale-100'}`}>
                        <div className="w-0.5 h-4 bg-gradient-to-b from-blue-500/0 to-blue-500 mb-1"></div>
                        <div className="w-10 h-8 bg-gray-800 border border-secondary/50 rounded flex items-center justify-center shadow-lg relative group">
                            {i === 5 && screens > 6 ? (
                                <span className="text-secondary font-bold text-xs">+{screens - 5}</span>
                            ) : (
                                <Monitor size={16} className="text-secondary" />
                            )}
                            <div className="absolute inset-0 bg-secondary/20 blur-sm rounded opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                    </div>
                ))}
             </div>
        </div>
        
        <div className="mt-8 bg-white/10 backdrop-blur-md py-2 px-4 rounded-full border border-white/20 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
            <span className="text-white text-sm">{text.active}: {screens} {text.connected}</span>
        </div>
      </div>

      {/* Calculator Controls (Right on Desktop) */}
      <div className="lg:w-8/12 p-8 lg:p-10">
        <div className="mb-8">
            <h3 className="text-2xl font-black text-gray-800 mb-2">{text.question}</h3>
            <p className="text-gray-500 text-sm mb-6">{text.slide}</p>
            
            <div className="relative pt-6 pb-2">
                <div className="flex justify-between text-lg font-bold text-gray-400 px-1 mb-2">
                    <span>1</span>
                    <span className="text-primary text-3xl">{screens}</span>
                    <span>100</span>
                </div>
                <input
                    type="range"
                    min="1"
                    max="100"
                    value={screens}
                    onChange={(e) => setScreens(Number(e.target.value))}
                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-secondary hover:accent-yellow-500 transition-all"
                />
            </div>
        </div>

        {/* Results Grid - 3 Boxes */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
            
            {/* Box 1: Setup Fee */}
            <div className="col-span-1 p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-300 transition-colors relative group">
                {/* Detailed Tooltip with Cost Breakdown */}
                <div className={`absolute bottom-full mb-2 w-72 bg-gray-800 text-white text-xs p-3 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 ${lang === 'ar' ? 'left-0' : 'right-0'}`}>
                    <div className="font-bold border-b border-gray-600 pb-1 mb-2 text-secondary">{text.breakdown}</div>
                    <div className="flex justify-between mb-1">
                        <span className="text-gray-400">{text.unit_price}:</span>
                        <span>{formatCurrency(setupUnitCost)}</span>
                    </div>
                    <div className="flex justify-between mb-2 border-b border-gray-600 pb-2">
                        <span className="text-gray-400">{text.quantity}:</span>
                        <span>{screens}</span>
                    </div>
                    <p className="leading-relaxed opacity-90">{text.setup_tooltip}</p>
                    <div className={`absolute bottom-[-6px] w-3 h-3 bg-gray-800 rotate-45 ${lang === 'ar' ? 'left-4' : 'right-4'}`}></div>
                </div>

                <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-blue-100 rounded-lg text-blue-700">
                        <Zap size={18} />
                    </div>
                    <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">{text.setup_badge}</span>
                </div>
                <div className="flex items-center gap-1 mb-1">
                    <h4 className="font-bold text-gray-700 text-sm">{text.setup_title}</h4>
                    <Info size={14} className="text-gray-400" />
                </div>
                <div className="text-2xl font-black text-gray-900">{formatCurrency(setupCost)}</div>
            </div>

            {/* Box 3: Average Cost */}
            <div className="col-span-1 p-4 bg-green-50 rounded-xl border border-green-200 hover:border-green-300 transition-colors relative group">
                {/* Tooltip */}
                <div className={`absolute bottom-full mb-2 w-64 bg-gray-800 text-white text-xs p-3 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 ${lang === 'ar' ? 'left-0' : 'right-0'}`}>
                    <div className="font-bold border-b border-gray-600 pb-1 mb-2 text-green-400">{text.avg_title}</div>
                    <p className="leading-relaxed opacity-90">{text.avg_tooltip}</p>
                    <div className={`absolute bottom-[-6px] w-3 h-3 bg-gray-800 rotate-45 ${lang === 'ar' ? 'left-4' : 'right-4'}`}></div>
                </div>

                <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-green-100 rounded-lg text-green-700">
                        <TrendingDown size={18} />
                    </div>
                </div>
                <div className="flex items-center gap-1 mb-1">
                    <h4 className="font-bold text-gray-700 text-sm">{text.avg_title}</h4>
                    <Info size={14} className="text-gray-400" />
                </div>
                <div className="text-2xl font-black text-green-700">{formatCurrency(averageCost)}</div>
            </div>

            {/* Box 2: Monthly Fee (Full Width) */}
            <div className="col-span-1 md:col-span-2 p-5 bg-gradient-to-r from-secondary/10 to-transparent rounded-xl border-2 border-secondary/30 relative overflow-hidden group">
                 {/* Detailed Tooltip with Breakdown */}
                 <div className="absolute top-2 right-2 z-30">
                     <div className="relative group/icon">
                        <Info size={18} className="text-secondary cursor-help" />
                        <div className={`absolute top-full mt-2 w-72 bg-gray-800 text-white text-xs p-3 rounded shadow-xl opacity-0 group-hover/icon:opacity-100 transition-opacity pointer-events-none ${lang === 'ar' ? 'left-0' : 'right-0'}`}>
                            <div className="font-bold border-b border-gray-600 pb-1 mb-2 text-secondary">{text.breakdown}</div>
                            
                            <div className="flex justify-between mb-1">
                                <span className="text-gray-400">{text.server_fees}:</span>
                                <span>{formatCurrency(serverCost)}</span>
                            </div>
                            <div className="flex justify-between mb-2 border-b border-gray-600 pb-2">
                                <span className="text-gray-400">{text.license_fees}:</span>
                                <span>{formatCurrency(screenSubCost)}</span>
                            </div>
                            
                            <p className="leading-relaxed opacity-90">{text.monthly_tooltip}</p>
                        </div>
                     </div>
                 </div>

                <div className="flex flex-col md:flex-row items-center justify-between relative z-10 gap-4">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-secondary/20 rounded-lg text-yellow-700">
                            <Server size={24} />
                        </div>
                        <div className="text-center md:text-start">
                            <h4 className="font-bold text-gray-800 text-lg">{text.monthly_title}</h4>
                            <span className="text-xs text-gray-600 block">{text.monthly_desc}</span>
                        </div>
                    </div>
                    <div className="text-center md:text-end">
                        <span className="block text-4xl font-black text-primary drop-shadow-sm">{formatCurrency(totalMonthlyCost)}</span>
                        <span className="text-sm text-gray-500 font-bold">{text.per_month}</span>
                    </div>
                </div>
                {/* Decorative BG */}
                <div className={`absolute top-0 w-32 h-full bg-gradient-to-l from-secondary/10 to-transparent pointer-events-none ${lang === 'ar' ? 'right-0' : 'left-0'}`}></div>
            </div>
            
        </div>
            
        {/* Breakdown Note */}
        <div className="mt-4 p-3 rounded-lg bg-gray-50 text-xs text-gray-500 flex gap-2 items-start border border-gray-100">
            <CheckCircle size={14} className="mt-0.5 text-green-500 flex-shrink-0" />
            <p className="leading-relaxed">
                {text.note}
            </p>
        </div>

      </div>
    </div>
  );
};
