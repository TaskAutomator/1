import React, { useState, useEffect } from 'react';
import { CloudOff, Layout, Zap, Sun, Moon, Coffee, Utensils, Clock, Wifi, ArrowRight, ArrowLeft, ArrowDown, RefreshCw, Flame, Star, Tag, Store, Server, Headset, Settings, Share2, AlertTriangle, Usb } from 'lucide-react';

interface FeatureProps {
    lang?: 'ar' | 'en';
}

export const HeroVisual: React.FC<FeatureProps> = ({ lang = 'ar' }) => {
    const [slideIndex, setSlideIndex] = useState(0);

    const t = {
        ar: {
            menu_title: 'مطعم المشويات الأصيل',
            menu_sub: 'طعم يعيش معك',
            items: [
                {name: 'كباب وكفتة', price: '120 ج.م'},
                {name: 'شيش طاووق', price: '95 ج.م'},
                {name: 'طرب ضاني', price: '150 ج.م'},
                {name: 'حواوشي', price: '45 ج.م'},
            ],
            tax: 'الأسعار شاملة الضريبة',
            sand_badge: 'عرض حار',
            sand_title: 'ميجا ساندوتش',
            sand_sub: 'مشوي على الفحم',
            sand_price: '55 ج.م',
            grill_badge: 'جديد',
            grill_title: 'وجبة العائلة',
            grill_desc: 'كيلو مشكل + أرز',
            grill_cta: 'اطلبها الآن',
            grill_price: '350 ج.م',
            update: 'تحديث فوري'
        },
        en: {
            menu_title: 'Authentic Grill House',
            menu_sub: 'Taste that lasts',
            items: [
                {name: 'Kebab & Kofta', price: '120 EGP'},
                {name: 'Shish Tawook', price: '95 EGP'},
                {name: 'Lamb Tarb', price: '150 EGP'},
                {name: 'Hawawshi', price: '45 EGP'},
            ],
            tax: 'Prices include VAT',
            sand_badge: 'HOT OFFER',
            sand_title: 'Mega Sandwich',
            sand_sub: 'Charcoal Grilled',
            sand_price: '55 EGP',
            grill_badge: 'NEW',
            grill_title: 'Family Meal',
            grill_desc: '1KG Mixed + Rice',
            grill_cta: 'Order Now',
            grill_price: '350 EGP',
            update: 'Instant Update'
        }
    };
    const text = t[lang];

    // Cycle through 3 states: 0 (Menu), 1 (Sandwich Offer), 2 (Grills Offer)
    useEffect(() => {
        const interval = setInterval(() => {
            setSlideIndex((prev) => (prev + 1) % 3);
        }, 4000); // Change every 4 seconds
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full max-w-lg mx-auto aspect-video">
            {/* TV Frame */}
            <div className="absolute inset-0 bg-gray-900 rounded-xl border-4 border-gray-800 shadow-2xl overflow-hidden ring-1 ring-gray-700">
                {/* Screen Content Container */}
                <div className="w-full h-full relative bg-gray-900">
                    
                    {/* Slide 0: Standard Menu */}
                    <div className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${slideIndex === 0 ? 'opacity-100' : 'opacity-0'}`}>
                        <div className="w-full h-full bg-[#1a1a1a] flex flex-col p-3 md:p-6 text-white bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
                             <div className="text-center border-b border-yellow-600 pb-2 mb-2 md:mb-4">
                                 <h3 className="text-lg md:text-2xl font-bold text-yellow-500 font-serif">{text.menu_title}</h3>
                                 <p className="text-[10px] md:text-xs text-gray-400">{text.menu_sub}</p>
                             </div>
                             <div className="space-y-2 md:space-y-3 flex-1 overflow-y-auto">
                                 {text.items.map((item, i) => (
                                     <div key={i} className="flex justify-between items-center border-b border-gray-800 pb-1">
                                         <div className="flex items-center gap-2">
                                             <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-yellow-600 rounded-full"></span>
                                             <span className="font-bold text-sm md:text-lg">{item.name}</span>
                                         </div>
                                         <span className="text-yellow-500 font-bold text-sm md:text-xl">{item.price}</span>
                                     </div>
                                 ))}
                             </div>
                             <div className="mt-auto bg-gray-800 p-1 md:p-2 rounded text-center text-[10px] md:text-xs text-gray-400">
                                 {text.tax}
                             </div>
                        </div>
                    </div>

                    {/* Slide 1: Sandwich Offer */}
                    <div className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${slideIndex === 1 ? 'opacity-100' : 'opacity-0'}`}>
                         <div className="w-full h-full relative">
                             <img src="https://images.unsplash.com/photo-1528735602780-2552fd46c7af?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Sandwich" className="w-full h-full object-cover" />
                             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                             
                             <div className={`absolute bottom-0 w-full p-4 md:p-6 text-white ${lang === 'ar' ? 'left-0 text-right' : 'right-0 text-left'}`}>
                                 <div className="inline-block bg-red-600 text-white px-2 py-0.5 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-bold mb-1 md:mb-2 animate-bounce">
                                     <Flame size={12} className="inline mr-1" />
                                     {text.sand_badge}
                                 </div>
                                 <h3 className="text-2xl md:text-4xl font-black mb-1 drop-shadow-lg text-yellow-400">{text.sand_title}</h3>
                                 <p className="text-sm md:text-xl mb-1 md:mb-2 drop-shadow-md">{text.sand_sub}</p>
                                 <div className={`flex items-center gap-2 md:gap-3 ${lang === 'ar' ? 'justify-end' : 'justify-start'}`}>
                                     <span className="text-gray-300 line-through text-sm md:text-lg">85</span>
                                     <span className="text-2xl md:text-4xl font-black text-white bg-red-600 px-2 py-0.5 md:px-4 md:py-1 rounded-lg transform -rotate-2 shadow-xl">{text.sand_price}</span>
                                 </div>
                             </div>
                         </div>
                    </div>

                    {/* Slide 2: Grills Platter Offer */}
                    <div className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${slideIndex === 2 ? 'opacity-100' : 'opacity-0'}`}>
                        <div className="w-full h-full relative">
                             {/* Updated Image URL for reliability */}
                             <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Grills" className="w-full h-full object-cover" />
                             <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent"></div>
                             
                             <div className={`absolute top-0 w-full h-full p-4 md:p-6 flex flex-col justify-center text-white ${lang === 'ar' ? 'right-0 text-right pr-8 md:pr-12' : 'left-0 text-left pl-8 md:pl-12'}`}>
                                 <div className="bg-yellow-500 text-black w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center font-black text-sm md:text-xl mb-2 md:mb-4 rotate-12 shadow-lg animate-pulse">
                                     {text.grill_badge}
                                 </div>
                                 <h3 className="text-2xl md:text-4xl font-black mb-1 md:mb-2 leading-tight">
                                     {lang === 'ar' ? <>وجبة<br/><span className="text-yellow-400">العائلة</span></> : <><span className="text-yellow-400">Family</span><br/>Meal</>}
                                 </h3>
                                 <p className="text-sm md:text-lg opacity-90 max-w-[70%] md:max-w-[60%]">{text.grill_desc}</p>
                                 <div className="mt-2 md:mt-4 bg-white/10 backdrop-blur-md p-2 md:p-3 rounded-lg border border-white/30 inline-block w-fit">
                                     <span className="block text-[10px] md:text-xs text-gray-300 text-center">{text.grill_cta}</span>
                                     <span className="text-xl md:text-3xl font-bold text-yellow-400">{text.grill_price}</span>
                                 </div>
                             </div>
                         </div>
                    </div>

                    {/* Loading/Update Indicator (to show CMS connection) */}
                    <div className={`absolute top-4 bg-black/50 backdrop-blur-sm text-green-400 text-[10px] px-2 py-1 rounded flex items-center gap-1 border border-green-500/30 ${lang === 'ar' ? 'left-4' : 'right-4'}`}>
                        <Wifi size={10} />
                        <span>Online</span>
                    </div>

                </div>
            </div>
            
            {/* TV Stand */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1/3 h-4 bg-gray-800 rounded-b-lg shadow-xl"></div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-2/3 h-1 bg-gray-700/50 blur-sm"></div>
            
            {/* Floating Badge */}
            <div className={`absolute top-10 bg-white p-2 md:p-3 rounded-lg shadow-xl border border-gray-100 hidden md:block animate-[bounce_3s_infinite] ${lang === 'ar' ? '-right-2 md:-right-6' : '-left-2 md:-left-6'}`}>
                 <div className="flex items-center gap-2 text-primary font-bold">
                     <RefreshCw size={16} className="text-secondary md:w-5 md:h-5" />
                     <span className="text-xs md:text-sm">{text.update}</span>
                 </div>
            </div>
        </div>
    );
};

export const RealTimeUpdates: React.FC<FeatureProps> = ({ lang = 'ar' }) => {
    // Generate screens with random delays for the animation to simulate "spreading" update
    const screens = Array.from({ length: 84 }).map((_, i) => ({
        id: i,
        delay: Math.random() * 5, // Random delay between 0 and 5s
        duration: 3 + Math.random() * 2 // Random duration between 3 and 5s
    }));

    const updateText = lang === 'ar' ? 'تحديث جميع الفروع' : 'Update All Branches';
    const activeText = lang === 'ar' ? 'Active' : 'Active';

    return (
        <div className="relative w-full max-w-4xl mx-auto h-[320px] md:h-[450px] bg-gray-50 rounded-none md:rounded-2xl overflow-hidden flex items-center justify-center border-y md:border border-gray-100 shadow-inner">
           {/* Grid of Screens - Adjusted cols for mobile to make items wider */}
           <div className="absolute inset-0 grid grid-cols-8 md:grid-cols-12 gap-0.5 md:gap-2 p-1 md:p-4 perspective-1000">
              {screens.map((screen) => (
                 <div 
                    key={screen.id} 
                    className="relative rounded-[2px] border border-gray-200 overflow-hidden shadow-sm bg-gray-100"
                 >
                     {/* Base State (Gray/Placeholder) */}
                     <div className="absolute inset-0 flex items-center justify-center opacity-30">
                        <div className="w-1/2 h-1/2 border-2 border-gray-400 border-dashed rounded-sm"></div>
                     </div>
                     
                     {/* Updated State (Content) - Overlay with animation */}
                     <div 
                        className="absolute inset-0 bg-orange-50 flex flex-col items-center justify-center animate-[pulse_4s_ease-in-out_infinite]"
                        style={{ 
                            animationDelay: `${screen.delay}s`,
                            animationDuration: `${screen.duration}s`
                        }}
                     >
                         {/* Product Image Placeholder */}
                         <div className="w-2/3 h-1/2 bg-orange-200 rounded-[1px] mb-0.5 relative overflow-hidden">
                             <div className="absolute inset-0 bg-orange-300 transform rotate-45 translate-y-2 translate-x-2"></div>
                         </div>
                         {/* Price Tag */}
                         <div className="bg-primary text-white text-[5px] md:text-[8px] px-1 rounded-[1px] font-bold">
                             20%
                         </div>
                     </div>
                 </div>
              ))}
           </div>
    
           {/* Rays/Burst Effect */}
           <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
               <div className="w-[140%] h-[140%] bg-[radial-gradient(circle,rgba(245,158,11,0.3)_0%,transparent_60%)] animate-pulse"></div>
               {/* Rotating Rays */}
               <div className="absolute w-[180%] h-[180%] animate-[spin_20s_linear_infinite] opacity-30">
                    <svg viewBox="0 0 100 100" className="w-full h-full fill-orange-400">
                        {/* Define multiple ray paths */}
                        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(deg => (
                            <path key={deg} d="M50 50 L48 0 L52 0 Z" transform={`rotate(${deg} 50 50)`} />
                        ))}
                    </svg>
               </div>
           </div>
    
           {/* Laptop (Foreground) */}
           <div className="relative z-20 w-[92%] max-w-[300px] md:max-w-none md:w-[550px] transform transition-transform hover:scale-105 duration-500">
               {/* Laptop Body */}
               <div className="bg-[#1a2b4b] rounded-t-lg md:rounded-t-xl p-1 md:p-2 shadow-2xl border-b-2 md:border-b-4 border-[#0f1a2e] aspect-[16/10] relative mx-auto w-full">
                   {/* Screen Bezel */}
                   <div className="bg-black w-full h-full rounded md:rounded-lg p-1 md:p-1.5 border border-gray-700 relative">
                        {/* Camera */}
                        <div className="absolute top-0.5 left-1/2 -translate-x-1/2 w-0.5 h-0.5 md:w-1 md:h-1 bg-gray-500 rounded-full z-10"></div>
                        
                        {/* LCD Screen */}
                        <div className="bg-white w-full h-full rounded-[2px] overflow-hidden flex flex-col relative group">
                           {/* Dashboard UI */}
                           <div className="flex-1 p-1.5 md:p-2 flex flex-col gap-1 md:gap-2">
                               {/* Header */}
                               <div className="flex justify-between items-center border-b pb-1">
                                   <div className="w-8 md:w-12 h-1.5 md:h-2 bg-gray-200 rounded"></div>
                                   <div className="flex gap-0.5 md:gap-1">
                                       <div className="w-1 h-1 md:w-1.5 md:h-1.5 bg-red-400 rounded-full"></div>
                                       <div className="w-1 h-1 md:w-1.5 md:h-1.5 bg-yellow-400 rounded-full"></div>
                                       <div className="w-1 h-1 md:w-1.5 md:h-1.5 bg-green-400 rounded-full"></div>
                                   </div>
                               </div>
                               
                               {/* Main Content */}
                               <div className="flex gap-1 md:gap-2 flex-1">
                                    {/* Sidebar */}
                                    <div className="w-1/6 bg-gray-50 h-full rounded-[1px]"></div>
                                    {/* Content Area */}
                                    <div className="flex-1 flex flex-col gap-1 md:gap-2">
                                        <div className="flex gap-1 md:gap-2">
                                            <div className="w-1/2 h-8 md:h-10 bg-blue-50 rounded-[1px] border border-blue-100 relative overflow-hidden">
                                                <svg className="absolute bottom-0 left-0 w-full h-full text-blue-400 opacity-50" preserveAspectRatio="none">
                                                    <path d="M0,40 Q20,30 40,35 T80,10 V40 H0 Z" fill="currentColor"/>
                                                </svg>
                                            </div>
                                            <div className="w-1/2 h-8 md:h-10 bg-orange-50 rounded-[1px] border border-orange-100 flex items-center justify-center">
                                                <div className="text-[6px] md:text-[8px] font-bold text-orange-600">{activeText}</div>
                                            </div>
                                        </div>
                                        {/* Button */}
                                        <div className="mt-auto">
                                             <div className="bg-secondary text-primary text-[7px] md:text-[10px] font-bold py-1 md:py-1.5 rounded-[1px] text-center shadow-md animate-pulse">
                                                 {updateText}
                                             </div>
                                        </div>
                                    </div>
                               </div>
                           </div>

                           {/* Reflection/Gloss */}
                           <div className="absolute top-0 right-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none"></div>
                        </div>
                   </div>
               </div>
               {/* Laptop Base */}
               <div className="bg-[#1a2b4b] h-2 md:h-5 w-[120%] -ml-[10%] rounded-b-lg shadow-2xl flex justify-center items-start border-t border-gray-600 relative z-10">
                   <div className="w-12 md:w-20 h-1 md:h-1.5 bg-[#0f1a2e] rounded-b-sm md:rounded-b-md mt-0"></div>
               </div>
           </div>
    
        </div>
      );
};

export const SmartScheduling: React.FC<FeatureProps> = ({ lang = 'ar' }) => {
    const t = {
        ar: { menu: 'قائمة', break: 'الإفطار', offer: 'عروض', special: 'خاصة', dinner: 'العشاء', auto: 'النظام يعرض المحتوى تلقائياً بناءً على الوقت والتاريخ. لا حاجة لتدخل الموظفين.' },
        en: { menu: 'Menu', break: 'Breakfast', offer: 'Special', special: 'Offers', dinner: 'Dinner', auto: 'System displays content automatically based on time and date. No staff intervention needed.' }
    };
    const text = t[lang];

  return (
    <div className="py-12 px-4">
      {/* Container */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-6xl mx-auto"> 
      {/* Note: In LTR, the arrow logic below handles direction, but visual order needs to be handled by flow or flex-reverse if strictly chronological */}
      
        {/* 1. Morning Sun */}
        <div className="flex flex-col items-center group">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-orange-300 to-orange-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white ring-4 ring-orange-100 transform transition-transform group-hover:scale-110 z-10 relative">
                 <Sun className="text-white drop-shadow-md" size={32} />
            </div>
        </div>

        {/* Arrow */}
        <div className="text-secondary/50 flex-shrink-0">
            {lang === 'ar' ? (
                <ArrowLeft size={32} strokeWidth={3} className="hidden md:block" />
            ) : (
                <ArrowRight size={32} strokeWidth={3} className="hidden md:block" />
            )}
            <ArrowDown size={32} strokeWidth={3} className="md:hidden my-2" />
        </div>

        {/* 2. Breakfast Tablet */}
        <div className="relative group transform transition-transform hover:-translate-y-1 duration-300">
            <div className="w-32 h-20 md:w-40 md:h-28 bg-[#1a2b4b] rounded-xl border-[4px] md:border-[6px] border-gray-800 shadow-2xl flex flex-col items-center justify-center relative overflow-hidden">
                 {/* Screen Content */}
                 <div className="w-full h-full bg-[#1a2b4b] flex flex-col items-center justify-center p-2 relative">
                     {/* Background Pattern */}
                     <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
                     
                     <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-orange-500/20 flex items-center justify-center mb-1 md:mb-2">
                        <Coffee size={14} className="text-orange-400" />
                     </div>
                     <span className="text-secondary text-[8px] md:text-xs font-bold block mb-0.5 opacity-80">{text.menu}</span>
                     <span className="text-white font-bold text-sm md:text-lg">{text.break}</span>
                 </div>
                 {/* Glare */}
                 <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-white/5 to-transparent skew-x-12 pointer-events-none"></div>
            </div>
             {/* Stand Base */}
             <div className="w-12 h-2 md:w-16 md:h-3 bg-gray-700 mx-auto rounded-b-lg shadow-md mt-[-2px]"></div>
        </div>

        {/* Arrow */}
        <div className="text-secondary/50 flex-shrink-0">
            {lang === 'ar' ? (
                <ArrowLeft size={32} strokeWidth={3} className="hidden md:block" />
            ) : (
                <ArrowRight size={32} strokeWidth={3} className="hidden md:block" />
            )}
            <ArrowDown size={32} strokeWidth={3} className="md:hidden my-2" />
        </div>

        {/* 3. Clock */}
        <div className="flex flex-col items-center group">
             <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-[#1a2b4b] transform transition-transform group-hover:scale-110 z-10 relative">
                 <Clock className="text-[#1a2b4b]" size={32} strokeWidth={2.5} />
            </div>
        </div>

        {/* Arrow */}
        <div className="text-secondary/50 flex-shrink-0">
            {lang === 'ar' ? (
                <ArrowLeft size={32} strokeWidth={3} className="hidden md:block" />
            ) : (
                <ArrowRight size={32} strokeWidth={3} className="hidden md:block" />
            )}
            <ArrowDown size={32} strokeWidth={3} className="md:hidden my-2" />
        </div>

        {/* 4. Offers Tablet */}
        <div className="relative group transform transition-transform hover:-translate-y-1 duration-300">
            <div className="w-32 h-20 md:w-40 md:h-28 bg-[#1a2b4b] rounded-xl border-[4px] md:border-[6px] border-gray-800 shadow-2xl flex flex-col items-center justify-center relative overflow-hidden">
                 <div className="w-full h-full bg-[#1a2b4b] flex flex-col items-center justify-center p-2 relative">
                     <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-secondary/20 flex items-center justify-center mb-1 md:mb-2">
                        <Zap size={14} className="text-secondary" />
                     </div>
                     <span className="text-secondary text-[8px] md:text-xs font-bold block mb-0.5 opacity-80">{text.offer}</span>
                     <span className="text-white font-bold text-sm md:text-lg">{text.special}</span>
                 </div>
                 <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-white/5 to-transparent skew-x-12 pointer-events-none"></div>
            </div>
             <div className="w-12 h-2 md:w-16 md:h-3 bg-gray-700 mx-auto rounded-b-lg shadow-md mt-[-2px]"></div>
        </div>

        {/* Arrow */}
        <div className="text-secondary/50 flex-shrink-0">
            {lang === 'ar' ? (
                <ArrowLeft size={32} strokeWidth={3} className="hidden md:block" />
            ) : (
                <ArrowRight size={32} strokeWidth={3} className="hidden md:block" />
            )}
            <ArrowDown size={32} strokeWidth={3} className="md:hidden my-2" />
        </div>

        {/* 5. Moon */}
        <div className="flex flex-col items-center group">
             <div className="w-16 h-16 md:w-20 md:h-20 bg-[#1a2b4b] rounded-full flex items-center justify-center shadow-xl border-4 border-secondary transform transition-transform group-hover:scale-110 z-10 relative">
                 <Moon className="text-secondary drop-shadow-md" size={32} fill="#d4af37" />
            </div>
        </div>

        {/* Arrow */}
        <div className="text-secondary/50 flex-shrink-0">
             {lang === 'ar' ? (
                <ArrowLeft size={32} strokeWidth={3} className="hidden md:block" />
            ) : (
                <ArrowRight size={32} strokeWidth={3} className="hidden md:block" />
            )}
             <ArrowDown size={32} strokeWidth={3} className="md:hidden my-2" />
        </div>

        {/* 6. Dinner Tablet */}
        <div className="relative group transform transition-transform hover:-translate-y-1 duration-300">
            <div className="w-32 h-20 md:w-40 md:h-28 bg-[#1a2b4b] rounded-xl border-[4px] md:border-[6px] border-gray-800 shadow-2xl flex flex-col items-center justify-center relative overflow-hidden">
                 <div className="w-full h-full bg-[#1a2b4b] flex flex-col items-center justify-center p-2 relative">
                     <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-blue-500/20 flex items-center justify-center mb-1 md:mb-2">
                        <Utensils size={14} className="text-blue-300" />
                     </div>
                     <span className="text-secondary text-[8px] md:text-xs font-bold block mb-0.5 opacity-80">{text.menu}</span>
                     <span className="text-white font-bold text-sm md:text-lg">{text.dinner}</span>
                 </div>
                 <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-white/5 to-transparent skew-x-12 pointer-events-none"></div>
            </div>
             <div className="w-12 h-2 md:w-16 md:h-3 bg-gray-700 mx-auto rounded-b-lg shadow-md mt-[-2px]"></div>
        </div>

      </div>

      <p className="text-center mt-12 text-gray-600 font-medium text-lg leading-relaxed">{text.auto}</p>
    </div>
  );
};

export const OfflineMode: React.FC<FeatureProps> = ({ lang = 'ar' }) => {
    const t = {
        ar: { badge: 'عرض حصري', title: 'بيتزا سوبريم', apps: 'المقبلات', wedges: 'بطاطس ودجز', wings: 'أجنحة دجاج', caesar: 'سلطة سيزر', rings: 'حلقات بصل', status: 'جاري العرض من الذاكرة', ticker: 'متاح الآن: خدمة التوصيل للمنازل' },
        en: { badge: 'Exclusive', title: 'Supreme Pizza', apps: 'Appetizers', wedges: 'Potato Wedges', wings: 'Chicken Wings', caesar: 'Caesar Salad', rings: 'Onion Rings', status: 'Playing from Cache', ticker: 'Now Available: Home Delivery Service' }
    };
    const text = t[lang];

  return (
    <div className={`flex flex-col items-center justify-center gap-8 md:gap-16 py-12 ${lang === 'ar' ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
      
      {/* 1. The Offline Symbol (Wifi with red bar) */}
      <div className="relative w-40 h-40 flex items-center justify-center">
        {/* Navy Blue Wifi Icon */}
        <Wifi size={160} className="text-[#1a2b4b]" strokeWidth={2.5} />
        
        {/* The 3D Red Bar Crossing it */}
        <div className="absolute w-[120%] h-6 bg-[#d3453a] transform -rotate-45 rounded-sm shadow-xl z-10 flex items-center justify-center border border-[#b03a30]">
             <div className="absolute top-0 left-0 w-full h-[2px] bg-[#e06b62] opacity-50"></div>
             <div className="absolute bottom-[-4px] left-[2px] w-full h-[4px] bg-[#8a251e] rounded-sm -z-10"></div>
        </div>
      </div>

      {/* 2. The Arrow */}
      {/* Desktop Arrow */}
      <div className="hidden md:block text-[#2b3c5e]">
         {lang === 'ar' ? (
             <ArrowRight size={80} strokeWidth={4} className="fill-[#2b3c5e] text-[#2b3c5e]" />
         ) : (
             <ArrowLeft size={80} strokeWidth={4} className="fill-[#2b3c5e] text-[#2b3c5e]" />
         )}
      </div>
      {/* Mobile Arrow (Rotated) */}
      <div className="md:hidden text-[#2b3c5e] transform rotate-90 my-6">
         <ArrowRight size={60} strokeWidth={4} />
      </div>

      {/* 3. The Screen with Cached Content */}
      <div className="relative w-full max-w-lg aspect-video bg-gray-900 rounded-lg border-[6px] border-gray-800 shadow-2xl overflow-hidden flex flex-col transform hover:scale-105 transition-transform duration-500">
         
         {/* CMS Layout Simulation */}
         <div className="flex-1 flex overflow-hidden">
             
             {/* Zone A: Promo Image (Pizza) */}
             <div className={`w-2/3 relative ${lang === 'ar' ? 'border-r' : 'border-l'} border-gray-800`}>
                 <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="Pizza" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                 <div className={`absolute bottom-2 ${lang === 'ar' ? 'right-2 text-right' : 'left-2 text-left'}`}>
                     <span className="bg-red-600 text-white text-[10px] px-2 py-0.5 rounded font-bold mb-1 inline-block">{text.badge}</span>
                     <h4 className="text-white font-black text-lg leading-tight">{text.title}</h4>
                     <p className="text-yellow-400 font-bold text-base">85</p>
                 </div>
             </div>

             {/* Zone B: Menu List */}
             <div className="w-1/3 bg-white p-2 flex flex-col">
                 <div className="flex items-center gap-1 border-b-2 border-primary/20 pb-1 mb-2">
                     <Utensils size={10} className="text-primary" />
                     <span className="text-[10px] font-bold text-primary">{text.apps}</span>
                 </div>
                 <div className="space-y-2">
                     <div className="flex justify-between items-center text-[9px] font-bold text-gray-700">
                         <span>{text.wedges}</span>
                         <span className="bg-gray-100 px-1 rounded text-primary">25</span>
                     </div>
                     <div className="flex justify-between items-center text-[9px] font-bold text-gray-700">
                         <span>{text.wings}</span>
                         <span className="bg-gray-100 px-1 rounded text-primary">45</span>
                     </div>
                     <div className="flex justify-between items-center text-[9px] font-bold text-gray-700">
                         <span>{text.caesar}</span>
                         <span className="bg-gray-100 px-1 rounded text-primary">35</span>
                     </div>
                     <div className="flex justify-between items-center text-[9px] font-bold text-gray-700">
                         <span>{text.rings}</span>
                         <span className="bg-gray-100 px-1 rounded text-primary">20</span>
                     </div>
                 </div>
                 
                 {/* Connection Status Indicator inside the screen UI */}
                 <div className="mt-auto pt-2 border-t border-gray-100">
                    <div className="flex items-center gap-1 justify-center bg-gray-100 rounded py-0.5">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-[7px] text-gray-500 font-bold">{text.status}</span>
                    </div>
                 </div>
             </div>
         </div>

         {/* Zone C: Footer/Ticker */}
         <div className="h-8 bg-primary flex items-center px-3 justify-between">
             <div className="text-[9px] text-white font-medium opacity-90">
                {text.ticker}
             </div>
             <div className="flex gap-1">
                 <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                 <div className="w-1 h-1 bg-white/50 rounded-full"></div>
                 <div className="w-1 h-1 bg-white/50 rounded-full"></div>
             </div>
         </div>

         {/* The Checkmark/Refresh Icon Badge */}
         <div className={`absolute bottom-10 bg-white/95 backdrop-blur-md p-2 rounded-full shadow-lg border border-gray-200 z-20 ${lang === 'ar' ? 'left-4' : 'right-4'}`}>
            <RefreshCw size={24} className="text-[#1a2b4b]" strokeWidth={3} />
         </div>
      </div>

    </div>
  );
};

export const TransformationVisual: React.FC<FeatureProps> = ({ lang = 'ar' }) => {
    const t = {
        ar: { bleed: 'الإدارة اليدوية', items: 'فلاش ميموري، عشوائية، تأخير', save: 'الإدارة الذكية', roi: 'تحكم لحظي، تزامن، احترافية', roi_label: 'العائد على الاستثمار', badge: 'كفاءة 100%' },
        en: { bleed: 'Manual Management', items: 'Flash Drives, Randomness, Delays', save: 'Smart Management', roi: 'Instant Control, Sync, Professionalism', roi_label: 'ROI', badge: '100% Efficiency' }
    };
    const text = t[lang];

    return (
        <div className="relative bg-surface rounded-3xl p-4 md:p-12 shadow-xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8 w-full max-w-5xl mx-auto overflow-hidden">
            
            {/* Left: The "Bleeding" Printer / Manual Chaos */}
            <div className={`flex flex-col items-center relative group w-full md:w-1/3 z-10 ${lang === 'ar' ? '' : 'order-first'}`}>
                <div className="w-full aspect-square bg-gray-200 rounded-2xl flex items-center justify-center relative overflow-hidden shadow-inner border-b-4 border-red-200">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cardboard.png')] opacity-30"></div>
                    
                    {/* Visual for Flash Drive / Manual Chaos */}
                    <div className="relative z-10 bg-gray-700 w-32 h-16 rounded-lg flex items-center justify-center shadow-2xl">
                         <div className="absolute -left-2 w-4 h-8 bg-gray-400 rounded-l-md border-r border-gray-600"></div>
                         <Usb size={32} className="text-white opacity-50" />
                         <div className="absolute -top-6 -right-6 text-red-500 animate-bounce">
                             <AlertTriangle size={24} />
                         </div>
                    </div>

                    {/* Chaos Effect - Scattered Files */}
                    <div className="absolute top-[60%] left-1/2 -translate-x-1/2 w-40 h-32 flex justify-center gap-1 z-0 overflow-hidden">
                        {[1, 2, 3].map((i) => (
                             <div 
                                key={i}
                                className="absolute text-gray-400 animate-[shred-fall_2s_infinite_linear]"
                                style={{ 
                                    animationDelay: `${i * 0.5}s`, 
                                    left: `${Math.random() * 100}%`,
                                    transform: `rotate(${Math.random() * 360}deg)`
                                }}
                             >
                                <Layout size={24} />
                             </div>
                        ))}
                    </div>

                </div>
                <div className="mt-6 text-center">
                    <h3 className="text-xl font-bold text-gray-800">{text.bleed}</h3>
                    <p className="text-red-500 font-medium">{text.items}</p>
                </div>
            </div>

            {/* Arrow */}
            <div className="text-primary hidden md:flex flex-col items-center justify-center transform hover:scale-110 transition-transform duration-500 z-10">
                <div className="relative">
                     {lang === 'ar' ? (
                         <ArrowLeft size={64} strokeWidth={3} className="filter drop-shadow-lg text-primary relative z-10" />
                     ) : (
                         <ArrowRight size={64} strokeWidth={3} className="filter drop-shadow-lg text-primary relative z-10" />
                     )}
                     <div className="absolute inset-0 bg-secondary/20 blur-xl rounded-full"></div>
                </div>
            </div>
            <div className="md:hidden text-primary rotate-90 my-4">
                <ArrowDown size={48} />
            </div>

            {/* Right: The Digital Solution */}
            <div className="flex flex-col items-center w-full md:w-1/3 z-10">
                <div className="w-full aspect-square bg-gradient-to-br from-primary to-blue-900 rounded-2xl p-2 shadow-2xl relative transform hover:-translate-y-2 transition-transform duration-500 group">
                    <div className="bg-gray-900 w-full h-full rounded-xl overflow-hidden relative flex flex-col">
                        
                        {/* Digital Screen Content */}
                        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                        
                        <div className="p-4 flex flex-col h-full relative z-10">
                            {/* Header */}
                            <div className="flex justify-between items-center mb-4">
                                <div className="w-20 h-2 bg-gray-700 rounded"></div>
                                <div className="flex gap-1">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                </div>
                            </div>

                            {/* Detailed Dashboard Snippet - Data Intelligence */}
                            <div className="flex-1 flex flex-col gap-2 pb-2">
                                {/* ROI Line Chart */}
                                <div className="h-[45%] bg-blue-900/30 rounded border border-blue-500/30 relative overflow-hidden p-1">
                                    <div className="text-[8px] text-gray-400 mb-1">ROI Growth</div>
                                    <svg className="w-full h-full absolute bottom-0 left-0" preserveAspectRatio="none">
                                        <polyline points="0,40 20,35 40,38 60,20 80,25 100,5" fill="none" stroke="#3b82f6" strokeWidth="2" />
                                        <polygon points="0,40 20,35 40,38 60,20 80,25 100,5 100,50 0,50" fill="url(#grad1)" opacity="0.3" />
                                        <defs>
                                            <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" style={{stopColor:'rgb(59,130,246)', stopOpacity:1}} />
                                            <stop offset="100%" style={{stopColor:'rgb(59,130,246)', stopOpacity:0}} />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>

                                {/* Bar Charts Row */}
                                <div className="h-[45%] flex gap-2">
                                    <div className="flex-1 bg-gray-800 rounded p-1 flex items-end justify-between gap-0.5 border border-gray-700">
                                         {[40, 70, 50, 90, 60].map((h, i) => (
                                             <div key={i} className="flex-1 bg-secondary/80 rounded-t-[1px]" style={{height: `${h}%`}}></div>
                                         ))}
                                    </div>
                                    <div className="w-1/3 bg-gray-800 rounded p-1 flex flex-col justify-center items-center border border-gray-700">
                                        <div className="text-[8px] text-gray-400">Uptime</div>
                                        <div className="text-[10px] font-bold text-green-400">99.9%</div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* ROI Text */}
                            <div className="mt-auto text-center border-t border-gray-700 pt-1">
                                <span className="text-xs text-gray-400">{text.roi_label}</span>
                            </div>
                        </div>

                    </div>
                    {/* Floating Badge */}
                    <div className={`absolute -top-4 bg-secondary text-primary font-bold px-4 py-1 rounded-full shadow-lg border-2 border-white group-hover:scale-110 transition-transform ${lang === 'ar' ? '-right-4' : '-left-4'}`}>
                        {text.badge}
                    </div>
                </div>
                <div className="mt-6 text-center">
                    <h3 className="text-xl font-bold text-gray-800">{text.save}</h3>
                    <p className="text-green-600 font-medium">{text.roi}</p>
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-50/50 to-transparent pointer-events-none"></div>

        </div>
    );
};

export const DeploymentSteps: React.FC<FeatureProps> = ({ lang = 'ar' }) => {
    const t = {
        ar: {
            p1_title: 'المرحلة التجريبية', p1_desc: 'تجهيز فرع واحد لاختبار النظام وقياس الأثر.',
            p2_title: 'التوريد والتركيب', p2_desc: 'تجهيز باقي الفروع وربطها بالخادم المركزي.',
            p3_title: 'التدريب والدعم', p3_desc: 'تدريب فريقكم وتوفير دعم فني مستمر.',
            week: '1 أسبوع'
        },
        en: {
            p1_title: 'Pilot Phase', p1_desc: 'Equip one branch to test the system and measure impact.',
            p2_title: 'Rollout', p2_desc: 'Equip remaining branches and connect to central server.',
            p3_title: 'Training & Support', p3_desc: 'Team training and ongoing technical support.',
            week: '1 Week'
        }
    };
    const text = t[lang];

    return (
        <div className={`flex flex-col items-stretch gap-8 relative max-w-6xl mx-auto ${lang === 'ar' ? 'md:flex-row' : 'md:flex-row'}`}>
             {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-24 left-32 right-32 h-2 bg-gray-100 -z-10 rounded-full">
                <div className={`h-full w-full bg-gradient-to-r from-transparent via-blue-200 to-transparent animate-pulse ${lang === 'ar' ? '' : 'flex-row-reverse'}`}></div>
            </div>

            {/* Step 1: Pilot */}
            <div className="flex-1 flex flex-col items-center text-center group">
                <div className="relative w-48 h-48 mb-8 transition-transform duration-500 hover:scale-105">
                     {/* 3D Store Visual */}
                     <div className="absolute inset-0 bg-blue-50 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                     <div className="relative w-full h-full bg-white rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center justify-center p-4 overflow-hidden">
                        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                            <Store size={40} className="text-primary" />
                        </div>
                        {/* 1 Week Badge */}
                        <div className="absolute top-2 right-2 bg-secondary text-primary text-xs font-bold px-2 py-1 rounded-full animate-bounce">
                            {text.week}
                        </div>
                        <div className="w-12 h-1 bg-gray-200 rounded-full mt-2"></div>
                     </div>
                     {/* Number Badge */}
                     <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white font-black border-4 border-white shadow-lg z-10">
                         01
                     </div>
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{text.p1_title}</h3>
                <p className="text-gray-600 text-sm max-w-xs">{text.p1_desc}</p>
            </div>

            {/* Step 2: Rollout */}
            <div className="flex-1 flex flex-col items-center text-center group">
                <div className="relative w-48 h-48 mb-8 transition-transform duration-500 hover:scale-105">
                     <div className="absolute inset-0 bg-secondary/20 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                     <div className="relative w-full h-full bg-white rounded-2xl shadow-xl border border-gray-100 flex items-center justify-center p-4 overflow-hidden">
                        {/* Network Animation */}
                        <div className="relative">
                            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center relative z-10">
                                <Server size={24} className="text-white" />
                            </div>
                            {/* Satellite Nodes */}
                            {[0, 90, 180, 270].map((deg) => (
                                <div key={deg} className="absolute top-1/2 left-1/2 w-20 h-0.5 bg-gray-300 origin-left" style={{ transform: `translateY(-50%) rotate(${deg}deg)` }}>
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-secondary rounded flex items-center justify-center border border-white">
                                        <div className="w-2 h-2 bg-white rounded-full"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                     </div>
                     <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white font-black border-4 border-white shadow-lg z-10">
                         02
                     </div>
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{text.p2_title}</h3>
                <p className="text-gray-600 text-sm max-w-xs">{text.p2_desc}</p>
            </div>

            {/* Step 3: Support */}
            <div className="flex-1 flex flex-col items-center text-center group">
                <div className="relative w-48 h-48 mb-8 transition-transform duration-500 hover:scale-105">
                     <div className="absolute inset-0 bg-green-50 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                     <div className="relative w-full h-full bg-white rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center justify-center p-4 overflow-hidden">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4 relative">
                            <Headset size={40} className="text-green-600 relative z-10" />
                            <div className="absolute -top-1 -right-1">
                                <Settings size={20} className="text-gray-400 animate-spin-slow" />
                            </div>
                        </div>
                     </div>
                     <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white font-black border-4 border-white shadow-lg z-10">
                         03
                     </div>
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{text.p3_title}</h3>
                <p className="text-gray-600 text-sm max-w-xs">{text.p3_desc}</p>
            </div>

        </div>
    );
};