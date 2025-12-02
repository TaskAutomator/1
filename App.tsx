import React, { useState, useEffect } from 'react';
import { Menu, X, Check, Printer, Clock, AlertTriangle, Play, Smartphone, Globe, Shield, Coins, Users, Rocket, Headset, ArrowRight, ArrowLeft, Coffee, DollarSign, Calendar, Megaphone, Monitor, EyeOff, Ban, MonitorPlay, FileText, TrendingUp, Phone, Facebook, RefreshCw, Sun, Moon, Utensils, Wifi, Zap, User, Building, Send, Languages, MessageSquare, LayoutDashboard, BarChart3, Map, Image as ImageIcon, List, Layers, Radio, Settings, Usb } from 'lucide-react';
import { Calculator } from './components/Calculator';
import { SmartScheduling, OfflineMode, RealTimeUpdates, HeroVisual, TransformationVisual, DeploymentSteps } from './components/Features';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [isPricingVisible, setIsPricingVisible] = useState(false);
  
  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    branches: '',
    screens: '',
    notes: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    setLang(prev => prev === 'ar' ? 'en' : 'ar');
    setIsMenuOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (href === '#pricing') {
        handlePricingClick(e);
    }
    setIsMenuOpen(false);
  };

  const handlePricingClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (isPricingVisible) {
        document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
        return;
    }

    const password = window.prompt(lang === 'ar' ? "أدخل كلمة المرور لعرض الأسعار" : "Enter password to view pricing");
    
    if (password === 'P@ssw0rd!!1') {
        setIsPricingVisible(true);
        // Add a small delay to ensure the section renders before scrolling
        setTimeout(() => {
            document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    } else {
        window.alert(lang === 'ar' ? "كلمة المرور غير صحيحة" : "Incorrect password");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    // Phone Validation: Minimum 8 digits
    if (formData.phone.length < 8) {
        setValidationError(lang === 'ar' ? 'رقم الهاتف يجب أن يتكون من 8 أرقام على الأقل' : 'Phone number must be at least 8 digits');
        return;
    }

    setFormStatus('loading');

    try {
        const response = await fetch('https://helaln8n.gleeze.com/webhook/cms', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        });

        if (response.ok) {
            setFormStatus('success');
            setFormData({ name: '', phone: '', branches: '', screens: '', notes: '' });
            // Reset status after 3 seconds
            setTimeout(() => setFormStatus('idle'), 3000);
        } else {
            setFormStatus('error');
            setTimeout(() => setFormStatus('idle'), 3000);
        }
    } catch (error) {
        console.error('Error submitting form:', error);
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 3000);
    }
  };

  const t = {
    ar: {
      nav: { home: 'الرئيسية', problems: 'المشاكل', solutions: 'الحلول', features: 'المميزات', pricing: 'التكلفة', process: 'خطوات العمل', contact: 'اتصل بنا' },
      hero: {
        title1: 'امتلك السيطرة الكاملة على',
        title2: 'شبكة شاشاتك.. من مكان واحد.',
        desc: 'منظومة Screen Master هي الحل البرمجي المتكامل لإدارة المحتوى الرقمي. تحكم في جميع شاشات فروعك، وحدّث الأسعار والعروض لحظياً، وحوّل شاشات العرض التقليدية إلى قنوات اتصال ذكية.',
        b1_title: 'إدارة مركزية 100%', b1_desc: 'تحكم في كل الشاشات من لوحة تحكم واحدة.',
        b2_title: 'توافق تام مع شاشاتك', b2_desc: 'يعمل بكفاءة تامة على انظمة Windows & Android',
        b3_title: 'تحديث لحظي للمحتوى', b3_desc: 'تغيير الأسعار والعروض في ثوانٍ.',
        cta_primary: 'اطلب عرض تجريبي مجاني',
        cta_secondary: 'احسب التكلفة'
      },
      problems: {
        title: 'هل تعاني من فوضى الإدارة اليدوية؟',
        p1_title: 'الإرهاق التشغيلي', p1_desc: 'الاعتماد على التحديث اليدوي (Flash Memory) يستهلك وقتاً ومجهوداً كبيراً من فريق العمل.',
        p2_title: 'غياب التزامن', p2_desc: 'صعوبة توحيد توقيت العروض والأسعار عبر الفروع، مما يسبب تضارباً في المعلومات.',
        p3_title: 'انعدام الرقابة', p3_desc: 'غياب الأدوات لمراقبة حالة الشاشات والتأكد من عرض المحتوى الصحيح.'
      },
      strategy: {
        title: 'منظومة Screen Master: استراتيجية السيطرة على المحتوى',
        desc: 'الخدمه ليس مجرد مشغل عرض (Media Player)، بل هو منصة اتصال مركزية (Central Communication Platform). يهدف لإزالة التدخل اليدوي بالكامل، ويمنح الإدارة سيطرة فورية على محتوى جميع الشاشات ومراقبة حالة الفروع على الخريطة، مما يضمن ثبات التكلفة وسرعة الاستجابة وتأمين عرض الأسعار في كل نقطة بيع (Point of Sale).'
      },
      solutions: {
        title: 'الحل: منظومة Screen Master للإدارة المركزية',
        subtitle: 'الجسر الذي ينقلك من الفوضى إلى السيطرة الكاملة.',
        old: 'الماضي المكلف', cloud: 'سحابي', remote: 'تحكم عن بعد'
      },
      features: {
        f1_title: 'أطلق حملاتك في 100 فرع بنفس سرعة إطلاقها في فرع واحد.',
        f1_sub: '(Real-time Updates) التحديث الفوري',
        f1_desc: 'غيّر الأسعار، أضف أصنافاً جديدة، أو أطلق عروضاً خاصة في كافة الفروع في نفس اللحظة وبضغطة زر واحدة.',
        f2_title: 'نظامك يعمل بذكاء.. حتى لا تضطر أنت لذلك.',
        f2_sub: 'Smart Scheduling',
        f2_desc: 'الجدولة الذكية للمحتوى.',
        f3_title: 'حتى عندما ينقطع الإنترنت، لا يتوقف عرضك أبداً.',
        f3_sub: 'Offline Mode',
        f3_desc: 'تقنية التخزين المؤقت تضمن استمرارية عمل الشاشات وعرض المحتوى المحفوظ دون توقف.',
        f4_title: 'شاشة واحدة. رسائل متعددة. تأثير مضاعف.',
        f4_sub: 'Multi-Zone Layouts',
        f4_desc: 'استغل كل بكسل في شاشتك.',
        f4_l1: 'اعرض فيديو ترويجي لجذب الانتباه',
        f4_l2: 'قائمة أسعار محدثة (Menu)',
        f4_l3: 'شريط أخبار أو رسائل متحركة (Ticker)',
        f4_promo_new: 'جديد!',
        f4_promo_title: 'برجر ديلوكس',
        f4_promo_sub: 'طعم لا يقاوم',
        f4_ticker: 'عرض اليوم: خصم ٢٠٪ على جميع المشروبات الساخنة! ... عرض اليوم: خصم ٢٠٪ على جميع المشروبات الساخنة!'
      },
      comparison: {
        title: 'لماذا يختارنا الأذكياء؟ كفاءة أعلى بتكلفة أقل.',
        bad_title: 'تكاليف خفية (الوضع التقليدي)',
        bad_1: 'أجهزة باهظة الثمن ومعقدة', bad_2: 'رسوم شهرية غامضة للبرامج', bad_3: 'مخاطر أمنية وصيانة مستمرة', bad_4: 'تكاليف طباعة لا تنتهي',
        good_title: 'استثمار ذكي (معنا)',
        good_badge: 'خيارك الأفضل',
        good_1: 'منصة برمجية متطورة تمنحك أدوات المحترفين (جدولة، تقسيم شاشات، تقارير).', good_2: 'حول شاشاتك الحالية لأصول ذكية تعمل كمنظومة متناغمة.', good_3: 'استقرار وأمان بياناتك عبر سيرفر خاص وتشغيل مستمر (Offline Mode).', good_4: 'وفر تكاليف التشغيل اليدوي وأخطاء الموظفين.'
      },
      trans: {
        title: 'وداعاً للطرق التقليدية في إدارة الشاشات.',
        subtitle: 'استبدل التحديث اليدوي المرهق بنظام مركزي ذكي يوفر الوقت ويضمن دقة العرض.'
      },
      pricing: {
        title: 'استثمر بذكاء',
        desc: 'أدخل عدد شاشاتك لتعرف التكلفة المتوقعة فوراً'
      },
      process: {
        title: 'الانطلاق معنا.. أسرع وأسهل مما تتوقع.'
      },
      contact: {
        title: 'جاهز لتطوير فروعك؟',
        subtitle: 'أدخل بياناتك وسنتواصل معك فوراً لترتيب عرض تجريبي.',
        name: 'الاسم', name_ph: 'اسمك الكامل',
        phone: 'رقم الهاتف', phone_ph: '01xxxxxxxxx',
        branches: 'عدد الفروع', branches_ph: 'مثلاً: 5',
        screens: 'عدد الشاشات', screens_ph: 'مثلاً: 10',
        notes: 'ملاحظات إضافية', notes_ph: 'أي تفاصيل أخرى تود إضافتها...',
        btn: 'تواصل معنا الآن',
        sending: 'جاري الإرسال...',
        success: 'تم الإرسال بنجاح!',
        error: 'حدث خطأ، حاول مرة أخرى'
      },
      footer: {
        call: 'اتصل بنا',
        follow: 'تابعنا على فيسبوك',
        rights: '© 2026 Jetex Solutions. All rights reserved.'
      }
    },
    en: {
      nav: { home: 'Home', problems: 'Problems', solutions: 'Solutions', features: 'Features', pricing: 'Pricing', process: 'Process', contact: 'Contact' },
      hero: {
        title1: 'Take Full Control of',
        title2: 'Your Screen Network.. From One Place.',
        desc: 'Screen Master System is the integrated software solution for digital content management. Control all your branch screens, update prices and offers instantly, and transform traditional displays into smart communication channels.',
        b1_title: '100% Central Control', b1_desc: 'Control all screens from one dashboard.',
        b2_title: 'Full Compatibility', b2_desc: 'Works efficiently on Windows & Android systems.',
        b3_title: 'Instant Content Updates', b3_desc: 'Change prices and offers in seconds.',
        cta_primary: 'Request Free Demo',
        cta_secondary: 'Calculate Cost'
      },
      problems: {
        title: 'Are you suffering from manual management chaos?',
        p1_title: 'Operational Exhaustion', p1_desc: 'Relying on manual updates (Flash Memory) consumes huge time and effort from the team.',
        p2_title: 'Lack of Sync', p2_desc: 'Difficulty in unifying offer timing and prices across branches, causing conflicting information.',
        p3_title: 'Lack of Monitoring', p3_desc: 'Absence of tools to monitor screen status and ensure correct content display.'
      },
      strategy: {
        title: 'Screen Master System: Content Control Strategy',
        desc: 'The service is not just a Media Player, but a Central Communication Platform. It aims to eliminate manual intervention entirely, giving management immediate control over content and live map-based monitoring of all screens, ensuring cost stability, rapid response, and secure pricing display at every Point of Sale.'
      },
      solutions: {
        title: 'The Solution: Screen Master Central Management',
        subtitle: 'The bridge taking you from chaos to complete control.',
        old: 'Costly Past', cloud: 'Cloud Based', remote: 'Remote Control'
      },
      features: {
        f1_title: 'Launch campaigns in 100 branches as fast as 1.',
        f1_sub: 'Real-time Updates',
        f1_desc: 'Change prices, add new items, or launch special offers across all branches instantly with a single click.',
        f2_title: 'Your system works smartly.. so you don\'t have to.',
        f2_sub: 'Smart Scheduling',
        f2_desc: 'Intelligent content scheduling.',
        f3_title: 'Even when the internet fails, your display never stops.',
        f3_sub: 'Offline Mode',
        f3_desc: 'Caching technology ensures continuous screen operation and content display without interruption.',
        f4_title: 'One Screen. Multiple Messages. Double Impact.',
        f4_sub: 'Multi-Zone Layouts',
        f4_desc: 'Utilize every pixel of your screen.',
        f4_l1: 'Show promotional video to grab attention',
        f4_l2: 'Live updated price list (Menu)',
        f4_l3: 'News bar or scrolling messages (Ticker)',
        f4_promo_new: 'NEW!',
        f4_promo_title: 'Deluxe Burger',
        f4_promo_sub: 'Irresistible Taste',
        f4_ticker: 'Today\'s Offer: 20% OFF all hot drinks! ... Today\'s Offer: 20% OFF all hot drinks!'
      },
      comparison: {
        title: 'Why smart businesses choose us? Higher efficiency, lower cost.',
        bad_title: 'Hidden Costs (Traditional)',
        bad_1: 'Expensive, complex hardware', bad_2: 'Vague monthly software fees', bad_3: 'Security risks & constant maintenance', bad_4: 'Endless printing costs',
        good_title: 'Smart Investment (With Us)',
        good_badge: 'Best Choice',
        good_1: 'Advanced software platform giving you professional tools (scheduling, split screens, reports).', good_2: 'Transform existing screens into smart assets working as a harmonized system.', good_3: 'Data stability and security via private server and continuous operation (Offline Mode).', good_4: 'Save manual operation costs and employee errors.'
      },
      trans: {
        title: 'Say goodbye to traditional screen management.',
        subtitle: 'Replace exhausting manual updates with a smart central system that saves time and ensures display accuracy.'
      },
      pricing: {
        title: 'Invest Smartly',
        desc: 'Enter your screen count to see the estimated cost instantly'
      },
      process: {
        title: 'Starting with us.. Faster & Easier than you expect.'
      },
      contact: {
        title: 'Ready to upgrade your branches?',
        subtitle: 'Enter your details and we will contact you immediately to arrange a demo.',
        name: 'Name', name_ph: 'Full Name',
        phone: 'Phone Number', phone_ph: '01xxxxxxxxx',
        branches: 'No. of Branches', branches_ph: 'e.g., 5',
        screens: 'No. of Screens', screens_ph: 'e.g., 10',
        notes: 'Additional Notes', notes_ph: 'Any other details...',
        btn: 'Contact Us Now',
        sending: 'Sending...',
        success: 'Sent Successfully!',
        error: 'Error, try again.'
      },
      footer: {
        call: 'Call Us',
        follow: 'Follow on Facebook',
        rights: '© 2026 Jetex Solutions. All rights reserved.'
      }
    }
  };

  const text = t[lang];
  // Helper for applying Arabic-Desktop specific line spacing
  const descSpacing = lang === 'ar' ? 'lg:leading-[3rem]' : 'leading-relaxed';

  const navLinks = [
    { name: text.nav.home, href: '#hero' },
    { name: text.nav.problems, href: '#problems' },
    { name: text.nav.solutions, href: '#solutions' },
    { name: text.nav.features, href: '#features' },
    { name: text.nav.pricing, href: '#pricing' },
    { name: text.nav.process, href: '#process' },
    { name: text.nav.contact, href: '#contact' },
  ];

  return (
    <div className={`min-h-screen bg-surface font-sans text-gray-800 ${lang === 'ar' ? 'font-cairo' : 'font-sans'}`}>
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center max-w-7xl">
          {/* Logo Section - Updated Branding */}
          <div className="flex flex-col items-start leading-none cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
             <span className="text-2xl md:text-3xl font-black text-primary tracking-tight">Screen Master</span>
             <span className="text-[10px] md:text-xs font-bold text-secondary tracking-widest uppercase">JETEX SOLUTIONS</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-semibold text-gray-700 hover:text-secondary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button onClick={toggleLang} className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full text-sm font-bold transition-colors">
                <Globe size={16} />
                {lang === 'ar' ? 'English' : 'عربي'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-4 md:hidden">
              <button onClick={toggleLang} className="text-primary font-bold text-sm">
                 {lang === 'ar' ? 'EN' : 'عربي'}
              </button>
              <button className="text-primary" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t p-4 absolute w-full shadow-lg">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="block py-3 text-lg font-medium text-gray-800 border-b border-gray-100 last:border-0"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section (Page 1) */}
      <section id="hero" className="pt-32 pb-20 px-4 bg-gradient-to-b from-surface to-white overflow-hidden relative scroll-mt-28">
        <div className="container mx-auto relative z-10 max-w-7xl">
          
          <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
             {/* Text Content */}
             <div className="lg:w-1/2 text-center lg:text-center">
                <h1 className="text-3xl md:text-5xl lg:text-4xl font-bold text-primary mb-6 leading-snug lg:leading-relaxed lg:max-w-3xl lg:mx-auto">
                  {text.hero.title1} <br className="hidden md:block"/>
                  <span className="text-secondary">{text.hero.title2}</span>
                </h1>
                
                <p className="text-lg md:text-xl text-gray-600 mb-8 font-light leading-relaxed">
                  {text.hero.desc}
                </p>

                {/* Mobile-Only Visual Position */}
                <div className="block lg:hidden w-full mb-10">
                   <HeroVisual lang={lang} />
                </div>

                {/* Bullet Points */}
                <div className="space-y-4 mb-10 max-w-lg mx-auto bg-white/50 p-6 rounded-2xl border border-gray-100 shadow-sm lg:mx-auto">
                   <div className="flex items-start gap-3">
                       <div className="mt-1 bg-green-100 p-1 rounded-full">
                           <LayoutDashboard size={20} className="text-green-600" />
                       </div>
                       <div className="text-start">
                           <span className="block font-bold text-gray-800 text-lg">{text.hero.b1_title}</span>
                           <span className="text-gray-600 text-sm">{text.hero.b1_desc}</span>
                       </div>
                   </div>
                   <div className="flex items-start gap-3">
                       <div className="mt-1 bg-blue-100 p-1 rounded-full">
                           <svg viewBox="0 0 88 88" className="w-5 h-5 fill-blue-600" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 12.402l35.687-4.86.016 34.423-35.67.203L0 12.402zm35.67 33.529l.028 34.453L.028 75.48.028 46.132l35.642-.201zM87.314 5.348l-48.05 6.576.046 33.91 48.069-.26V5.348zm-48.02 44.508l48.035-.29.006 40.23-48.066-6.68v-33.26z"/>
                           </svg>
                       </div>
                       <div className="text-start">
                           <span className="block font-bold text-gray-800 text-lg">{text.hero.b2_title}</span>
                           <span className="text-gray-600 text-sm">{text.hero.b2_desc}</span>
                       </div>
                   </div>
                   <div className="flex items-start gap-3">
                       <div className="mt-1 bg-orange-100 p-1 rounded-full">
                           <Zap size={20} className="text-orange-600" />
                       </div>
                       <div className="text-start">
                           <span className="block font-bold text-gray-800 text-lg">{text.hero.b3_title}</span>
                           <span className="text-gray-600 text-sm">{text.hero.b3_desc}</span>
                       </div>
                   </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                   <a href="#contact" className="bg-secondary text-primary font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:bg-yellow-500 transition-transform transform hover:-translate-y-1">
                    {text.hero.cta_primary}
                   </a>
                   <button onClick={handlePricingClick} className="bg-white text-primary border-2 border-primary/10 font-bold py-4 px-8 rounded-full text-lg hover:bg-gray-50 transition-colors">
                     {text.hero.cta_secondary}
                   </button>
                </div>
             </div>

             {/* Visual Content (Desktop Only - Hidden on Mobile) - Replaced with Static Dashboard Image */}
             <div className="hidden lg:block lg:w-1/2 w-full flex justify-center items-center">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 group max-w-lg">
                    <img 
                        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                        alt="Screen Master Dashboard Analysis" 
                        className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                </div>
             </div>
          </div>

        </div>
      </section>

      {/* Problem Section (Page 2) */}
      <section id="problems" className="py-24 bg-[#a7a59e]/10 scroll-mt-28">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-3xl md:text-5xl lg:text-4xl font-bold text-center text-[#585754] mb-20 leading-normal lg:leading-relaxed">
            {text.problems.title}
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-gray-300">
            
            {/* Problem 1: Operational Exhaustion (USB Icon) */}
            <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
               <div className="relative w-40 h-40 mb-8 flex items-center justify-center bg-gray-200 rounded-full shadow-inner">
                  <Usb size={80} className="text-gray-500 drop-shadow-md" strokeWidth={1.5} />
                  <div className="absolute top-2 right-4 text-red-500 animate-pulse">
                      <AlertTriangle size={32} />
                  </div>
               </div>
               <h3 className="text-2xl font-black text-[#1a1a18] mb-4">{text.problems.p1_title}</h3>
               <p className={`text-gray-600 font-medium max-w-xs mx-auto ${descSpacing}`}>
                 {text.problems.p1_desc}
               </p>
            </div>

            {/* Problem 2 */}
            <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
               <div className="relative w-40 h-40 mb-8 group">
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-28 bg-[#3d3d3b] rounded-lg shadow-2xl transform -rotate-6 border-l-4 border-b-4 border-black/20 flex flex-col">
                      <div className="h-6 bg-[#d4af37] rounded-t-lg w-full flex justify-evenly items-center">
                          <div className="w-2 h-4 bg-gray-800 rounded-full -mt-2"></div>
                          <div className="w-2 h-4 bg-gray-800 rounded-full -mt-2"></div>
                          <div className="w-2 h-4 bg-gray-800 rounded-full -mt-2"></div>
                          <div className="w-2 h-4 bg-gray-800 rounded-full -mt-2"></div>
                      </div>
                      <div className="flex-1 bg-[#e5e5e0] m-2 rounded shadow-inner relative overflow-hidden">
                           <div className="absolute bottom-0 right-0 w-8 h-8 bg-gray-300 transform rotate-45 translate-x-4 translate-y-4"></div>
                      </div>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#d4af37] p-3 rounded-full shadow-lg border-2 border-white transform rotate-12">
                      <RefreshCw className="text-[#3d3d3b]" size={32} />
                  </div>
               </div>
               <h3 className="text-2xl font-black text-[#1a1a18] mb-4">{text.problems.p2_title}</h3>
               <p className={`text-gray-600 font-medium max-w-xs mx-auto ${descSpacing}`}>
                 {text.problems.p2_desc}
               </p>
            </div>

            {/* Problem 3 */}
            <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
               <div className="relative w-40 h-40 mb-8 group">
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-36 h-24 bg-[#4a4a48] rounded-md border-4 border-[#6b6b68] shadow-2xl flex items-center justify-center">
                       <div className="w-full h-full bg-[#2a2a28] flex items-center justify-center relative overflow-hidden">
                           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                           <div className="relative">
                               <EyeOff size={48} className="text-[#d4af37]" strokeWidth={1.5} />
                               <div className="absolute inset-0 bg-[#d4af37] w-0.5 h-16 left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 transform rotate-45"></div>
                           </div>
                       </div>
                  </div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-4 bg-[#6b6b68] rounded-b-md"></div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-[#3d3d3b] rounded-full shadow-lg"></div>
               </div>
               <h3 className="text-2xl font-black text-[#1a1a18] mb-4">{text.problems.p3_title}</h3>
               <p className={`text-gray-600 font-medium max-w-xs mx-auto ${descSpacing}`}>
                 {text.problems.p3_desc}
               </p>
            </div>

          </div>
        </div>
      </section>

      {/* NEW SECTION: Strategy / Control Panel Visualization */}
      <section className="py-24 bg-[#1a2b4b] text-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(#d4af37 1px, transparent 1px), linear-gradient(90deg, #d4af37 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="absolute -right-64 -top-64 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10 max-w-7xl">
          
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              
              {/* Text Content (Right on Desktop due to RTL) */}
              <div className="w-full lg:w-1/2 text-center lg:text-right order-1 lg:order-1">
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white leading-normal lg:leading-relaxed">
                      {text.strategy.title}
                  </h2>
                  <div className={`w-24 h-1 bg-secondary mb-8 rounded-full ${lang === 'ar' ? 'lg:mr-0 mr-auto ml-auto' : 'lg:ml-0 ml-auto mr-auto'}`}></div>
                  <p className={`text-gray-300 text-lg md:text-xl font-light ${descSpacing}`}>
                      {text.strategy.desc}
                  </p>
              </div>

              {/* Central Control Panel Visual (Left on Desktop) */}
              <div className="w-full lg:w-1/2 order-2 lg:order-2">
                  <div className="w-full relative transform transition-transform hover:scale-[1.01] duration-700">
                      {/* Laptop/Screen Frame */}
                      <div className="relative bg-gray-900 rounded-xl border border-gray-700 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden">
                          {/* Window Controls */}
                          <div className="bg-gray-800 px-4 py-2 flex items-center gap-2 border-b border-gray-700">
                              <div className="w-3 h-3 rounded-full bg-red-500"></div>
                              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                              <div className="w-3 h-3 rounded-full bg-green-500"></div>
                              <div className="mx-auto text-xs text-gray-500 font-mono">Screen Master v3.0</div>
                          </div>
                          
                          {/* Dashboard UI */}
                          <div className="flex h-[350px] md:h-[450px]">
                              {/* Sidebar */}
                              <div className="w-12 md:w-20 lg:w-48 bg-gray-900 border-r border-gray-800 flex flex-col py-4">
                                  <div className="px-2 md:px-4 mb-8 flex items-center justify-center md:justify-start gap-2 text-secondary">
                                      <LayoutDashboard className="w-6 h-6 md:w-8 md:h-8" />
                                      <span className="font-bold text-lg hidden lg:block tracking-widest">Master</span>
                                  </div>
                                  <div className="space-y-1 px-1 md:px-2">
                                      <div className="flex items-center justify-center lg:justify-start gap-3 px-2 py-3 bg-blue-600/20 text-blue-400 rounded-lg border-r-2 border-blue-500 cursor-pointer">
                                          <LayoutDashboard size={20} />
                                          <span className="hidden lg:block font-medium">Dashboard</span>
                                      </div>
                                      <div className="flex items-center justify-center lg:justify-start gap-3 px-2 py-3 text-gray-400 hover:bg-gray-800 rounded-lg cursor-pointer transition-colors">
                                          <ImageIcon size={20} />
                                          <span className="hidden lg:block font-medium">Media</span>
                                      </div>
                                      <div className="flex items-center justify-center lg:justify-start gap-3 px-2 py-3 text-gray-400 hover:bg-gray-800 rounded-lg cursor-pointer transition-colors">
                                          <List size={20} />
                                          <span className="hidden lg:block font-medium">Playlists</span>
                                      </div>
                                      <div className="flex items-center justify-center lg:justify-start gap-3 px-2 py-3 text-gray-400 hover:bg-gray-800 rounded-lg cursor-pointer transition-colors">
                                          <Monitor size={20} />
                                          <span className="hidden lg:block font-medium">Screens</span>
                                      </div>
                                  </div>
                              </div>
                              
                              {/* Main Content */}
                              <div className="flex-1 bg-[#0f172a] p-2 md:p-6 overflow-y-auto">
                                  {/* Header Stats */}
                                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 mb-4 md:mb-8">
                                      <div className="bg-gray-800/50 p-2 md:p-4 rounded-xl border border-gray-700">
                                          <div className="text-gray-400 text-[10px] md:text-xs mb-1">Active Screens</div>
                                          <div className="text-lg md:text-2xl font-bold text-white flex items-center gap-2">
                                              124 <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                          </div>
                                      </div>
                                      <div className="bg-gray-800/50 p-2 md:p-4 rounded-xl border border-gray-700">
                                          <div className="text-gray-400 text-[10px] md:text-xs mb-1">Total Branches</div>
                                          <div className="text-lg md:text-2xl font-bold text-white">42</div>
                                      </div>
                                      <div className="bg-gray-800/50 p-2 md:p-4 rounded-xl border border-gray-700 hidden sm:block">
                                          <div className="text-gray-400 text-[10px] md:text-xs mb-1">Storage</div>
                                          <div className="text-lg md:text-2xl font-bold text-blue-400">45%</div>
                                      </div>
                                      <div className="bg-gray-800/50 p-2 md:p-4 rounded-xl border border-gray-700 hidden sm:block">
                                          <div className="text-gray-400 text-[10px] md:text-xs mb-1">Status</div>
                                          <div className="text-sm md:text-lg font-bold text-green-400">OK</div>
                                      </div>
                                  </div>

                                  {/* Content Grid */}
                                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full">
                                      {/* Network Map Widget (UPDATED) */}
                                      <div className="col-span-1 md:col-span-2 bg-gray-800/50 rounded-xl border border-gray-700 p-2 md:p-4 flex flex-col relative overflow-hidden group">
                                          <div className="flex justify-between items-center mb-2 md:mb-4">
                                              <h4 className="font-semibold text-gray-200 text-xs md:text-base flex items-center gap-2">
                                                  <Map size={16} className="text-blue-400" /> Live Network
                                              </h4>
                                          </div>
                                          <div className="flex-1 bg-[#1e293b] rounded-lg relative opacity-90 overflow-hidden min-h-[200px] border border-gray-700/50">
                                              {/* Background Texture */}
                                              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-20"></div>
                                              
                                              {/* Alexandria (Top Left) */}
                                              <div className="absolute top-[15%] left-[15%] group/pin">
                                                 <div className="relative">
                                                     <div className="w-2 h-2 md:w-3 md:h-3 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)] animate-ping absolute"></div>
                                                     <div className="w-2 h-2 md:w-3 md:h-3 bg-blue-500 rounded-full relative z-10"></div>
                                                     {/* Label */}
                                                     <div className="absolute left-4 top-0 bg-gray-900/90 backdrop-blur border border-gray-600 rounded px-2 py-1 min-w-[80px] z-20">
                                                         <div className="text-[10px] text-white font-bold mb-0.5">{lang === 'ar' ? 'الإسكندرية' : 'Alexandria'}</div>
                                                         <div className="flex gap-2 text-[8px]">
                                                             <span className="text-green-400 flex items-center gap-1"><div className="w-1 h-1 bg-green-400 rounded-full"></div> 18</span>
                                                             <span className="text-red-400 flex items-center gap-1"><div className="w-1 h-1 bg-red-400 rounded-full"></div> 0</span>
                                                         </div>
                                                     </div>
                                                 </div>
                                              </div>

                                              {/* 6th October (Center Left) */}
                                              <div className="absolute top-[40%] left-[30%] group/pin">
                                                 <div className="relative">
                                                     <div className="w-2 h-2 md:w-3 md:h-3 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)] animate-ping absolute delay-700"></div>
                                                     <div className="w-2 h-2 md:w-3 md:h-3 bg-blue-500 rounded-full relative z-10"></div>
                                                     <div className="absolute left-4 top-0 bg-gray-900/90 backdrop-blur border border-gray-600 rounded px-2 py-1 min-w-[80px] z-20">
                                                         <div className="text-[10px] text-white font-bold mb-0.5">{lang === 'ar' ? '6 أكتوبر' : '6th October'}</div>
                                                         <div className="flex gap-2 text-[8px]">
                                                             <span className="text-green-400 flex items-center gap-1"><div className="w-1 h-1 bg-green-400 rounded-full"></div> 12</span>
                                                             <span className="text-red-400 flex items-center gap-1"><div className="w-1 h-1 bg-red-400 rounded-full"></div> 0</span>
                                                         </div>
                                                     </div>
                                                 </div>
                                              </div>

                                              {/* Cairo (Center Right) */}
                                              <div className="absolute top-[45%] left-[55%] group/pin">
                                                 <div className="relative">
                                                     <div className="w-2 h-2 md:w-3 md:h-3 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.8)] animate-ping absolute delay-300"></div>
                                                     <div className="w-2 h-2 md:w-3 md:h-3 bg-green-500 rounded-full relative z-10"></div>
                                                     <div className="absolute left-4 top-0 bg-gray-900/90 backdrop-blur border border-gray-600 rounded px-2 py-1 min-w-[80px] z-20">
                                                         <div className="text-[10px] text-white font-bold mb-0.5">{lang === 'ar' ? 'القاهرة' : 'Cairo'}</div>
                                                         <div className="flex gap-2 text-[8px]">
                                                             <span className="text-green-400 flex items-center gap-1"><div className="w-1 h-1 bg-green-400 rounded-full"></div> 45</span>
                                                             <span className="text-red-400 flex items-center gap-1"><div className="w-1 h-1 bg-red-400 rounded-full"></div> 1</span>
                                                         </div>
                                                     </div>
                                                 </div>
                                              </div>
                                              
                                              {/* Giza (Below Cairo) */}
                                              <div className="absolute top-[55%] left-[48%] group/pin">
                                                 <div className="relative">
                                                     <div className="w-2 h-2 md:w-3 md:h-3 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)] animate-ping absolute delay-500"></div>
                                                     <div className="w-2 h-2 md:w-3 md:h-3 bg-blue-500 rounded-full relative z-10"></div>
                                                     <div className="absolute right-4 top-0 bg-gray-900/90 backdrop-blur border border-gray-600 rounded px-2 py-1 min-w-[80px] z-20">
                                                         <div className="text-[10px] text-white font-bold mb-0.5">{lang === 'ar' ? 'الجيزة' : 'Giza'}</div>
                                                         <div className="flex gap-2 text-[8px]">
                                                             <span className="text-green-400 flex items-center gap-1"><div className="w-1 h-1 bg-green-400 rounded-full"></div> 22</span>
                                                             <span className="text-red-400 flex items-center gap-1"><div className="w-1 h-1 bg-red-400 rounded-full"></div> 0</span>
                                                         </div>
                                                     </div>
                                                 </div>
                                              </div>

                                              {/* Connecting Lines */}
                                              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                                                  {/* Lines connecting to Cairo */}
                                                  <line x1="15%" y1="15%" x2="55%" y2="45%" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="2,2" />
                                                  <line x1="30%" y1="40%" x2="55%" y2="45%" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="2,2" />
                                                  <line x1="48%" y1="55%" x2="55%" y2="45%" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="2,2" />
                                              </svg>
                                          </div>
                                      </div>

                                      {/* Preview Widget */}
                                      <div className="bg-gray-800/50 rounded-xl border border-gray-700 p-2 md:p-4 flex flex-col">
                                          <h4 className="font-semibold text-gray-200 text-xs md:text-base flex items-center gap-2 mb-2 md:mb-4">
                                              <Radio size={16} className="text-red-400" /> Preview
                                          </h4>
                                          <div className="flex-1 bg-black rounded-lg border-2 border-gray-700 overflow-hidden relative min-h-[100px]">
                                              <div className="absolute top-2 right-2 px-1 md:px-2 py-0.5 bg-red-600 text-[6px] md:text-[8px] font-bold text-white rounded animate-pulse">LIVE</div>
                                              <div className="w-full h-full flex flex-col">
                                                  <div className="h-2/3 bg-gray-800 flex items-center justify-center">
                                                      <ImageIcon size={24} className="text-gray-600" />
                                                  </div>
                                                  <div className="h-1/3 bg-blue-900/20 p-1 md:p-2">
                                                      <div className="w-2/3 h-1.5 bg-gray-700 rounded mb-1"></div>
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                      {/* Performance Analytics (Charts) */}
                                      <div className="col-span-1 md:col-span-3 bg-gray-800/50 rounded-xl border border-gray-700 p-2 md:p-4 flex flex-col">
                                          <div className="flex justify-between items-center mb-2 md:mb-4">
                                              <h4 className="font-semibold text-gray-200 text-xs md:text-base flex items-center gap-2">
                                                  <BarChart3 size={16} className="text-secondary" /> Performance Analytics
                                              </h4>
                                              <div className="flex gap-2">
                                                  <div className="text-[10px] text-gray-400">Day</div>
                                                  <div className="text-[10px] text-white font-bold border-b border-secondary">Week</div>
                                                  <div className="text-[10px] text-gray-400">Month</div>
                                              </div>
                                          </div>
                                          <div className="flex-1 grid grid-cols-2 gap-4">
                                              {/* Sales Trend (Line Chart Simulation) */}
                                              <div className="bg-[#1e293b] rounded-lg p-2 flex flex-col justify-end relative overflow-hidden">
                                                  <div className="absolute top-2 left-2 text-[10px] text-gray-400">Sales Trend</div>
                                                  <div className="absolute top-2 right-2 text-[10px] text-green-400 font-bold">+24%</div>
                                                  <div className="w-full h-16 flex items-end justify-between px-1 gap-1">
                                                      <div className="w-1/6 bg-blue-500/20 h-[30%] rounded-t-sm relative group">
                                                         <div className="absolute bottom-0 w-full h-[3px] bg-blue-500"></div>
                                                      </div>
                                                      <div className="w-1/6 bg-blue-500/20 h-[50%] rounded-t-sm relative group">
                                                         <div className="absolute bottom-0 w-full h-[3px] bg-blue-500"></div>
                                                      </div>
                                                      <div className="w-1/6 bg-blue-500/20 h-[40%] rounded-t-sm relative group">
                                                         <div className="absolute bottom-0 w-full h-[3px] bg-blue-500"></div>
                                                      </div>
                                                      <div className="w-1/6 bg-blue-500/20 h-[70%] rounded-t-sm relative group">
                                                         <div className="absolute bottom-0 w-full h-[3px] bg-blue-500"></div>
                                                      </div>
                                                      <div className="w-1/6 bg-blue-500/20 h-[60%] rounded-t-sm relative group">
                                                         <div className="absolute bottom-0 w-full h-[3px] bg-blue-500"></div>
                                                      </div>
                                                       <div className="w-1/6 bg-blue-500/20 h-[85%] rounded-t-sm relative group">
                                                         <div className="absolute bottom-0 w-full h-[3px] bg-blue-500 animate-pulse"></div>
                                                      </div>
                                                  </div>
                                                   {/* Polyline SVG overlay */}
                                                  <svg className="absolute inset-0 w-full h-full pointer-events-none p-2" preserveAspectRatio="none">
                                                       <polyline points="0,50 20,40 40,45 60,30 80,35 100,20" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
                                                  </svg>
                                              </div>
                                              
                                              {/* Screen Uptime (Bar Chart) */}
                                              <div className="bg-[#1e293b] rounded-lg p-2 flex flex-col justify-end relative">
                                                   <div className="absolute top-2 left-2 text-[10px] text-gray-400">Screen Uptime</div>
                                                   <div className="absolute top-2 right-2 text-[10px] text-secondary font-bold">99.9%</div>
                                                   <div className="flex items-end justify-between gap-1 h-16 px-1">
                                                       {[80, 60, 90, 70, 85, 95, 100].map((h, i) => (
                                                           <div key={i} className="flex-1 bg-gray-700 rounded-t-sm h-full relative overflow-hidden">
                                                               <div 
                                                                   className="absolute bottom-0 w-full bg-secondary transition-all duration-1000"
                                                                   style={{ height: `${h}%` }}
                                                               ></div>
                                                           </div>
                                                       ))}
                                                   </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>
                      
                      {/* Decorative Glow */}
                      <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur-2xl opacity-20 -z-10"></div>
                  </div>
              </div>
          </div>
          
        </div>
      </section>

      {/* Solution Section (Page 3) */}
      <section id="solutions" className="py-20 bg-primary text-white relative overflow-hidden scroll-mt-28">
        <div className="container mx-auto px-4 text-center relative z-10 max-w-7xl">
          <h2 className="text-3xl md:text-5xl lg:text-4xl font-bold mb-8 leading-normal lg:leading-relaxed">
            {text.solutions.title}
          </h2>
          <p className={`text-xl text-blue-100 mb-12 max-w-3xl mx-auto ${descSpacing}`}>
            {text.solutions.subtitle}
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-20 mt-16">
            <div className="text-center opacity-50">
                <Printer size={64} className="mx-auto mb-4" />
                <p>{text.solutions.old}</p>
            </div>
            
            <div className="flex-1 h-2 bg-gradient-to-l from-secondary to-transparent rounded-full relative max-w-md hidden md:block">
                <div className={`absolute -top-3 w-8 h-8 bg-secondary rounded-full animate-ping ${lang === 'ar' ? 'right-0' : 'left-0'}`}></div>
            </div>
            
            <div className="flex gap-4 md:gap-8">
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
                    <Globe size={40} className="text-secondary mb-2 mx-auto" />
                    <span className="text-sm">{text.solutions.cloud}</span>
                </div>
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
                    <Smartphone size={40} className="text-secondary mb-2 mx-auto" />
                    <span className="text-sm">{text.solutions.remote}</span>
                </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full fill-current text-secondary">
                <path d="M0 100 C 20 0 50 0 100 100 Z" />
            </svg>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 scroll-mt-28">
        <div className="container mx-auto px-4 max-w-7xl">
          
          {/* Feature 1: Real-time Updates */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-32">
            <div className={`md:w-1/2 order-2 w-[calc(100%+2rem)] -mx-4 md:mx-0 md:w-auto ${lang === 'ar' ? 'md:order-2' : 'md:order-1'}`}>
                <RealTimeUpdates lang={lang} />
            </div>
            <div className={`md:w-1/2 order-1 md:text-center ${lang === 'ar' ? 'md:order-1' : 'md:order-2'}`}>
              <span className="text-secondary font-bold tracking-wider text-xl mb-4 block">{text.features.f1_sub}</span>
              <h3 className="text-3xl md:text-4xl font-black text-primary mb-6 leading-tight">{text.features.f1_title}</h3>
              <p className={`text-gray-600 text-lg ${descSpacing}`}>
                {text.features.f1_desc}
              </p>
            </div>
          </div>

          {/* Feature 2: Smart Scheduling */}
          <div className="mb-32">
            <div className="text-center mb-12">
               <span className="text-secondary font-bold tracking-wider text-xl mb-4 block">{text.features.f2_sub}</span>
               <h3 className="text-3xl font-bold text-primary mb-4">{text.features.f2_title}</h3>
               <p className={`text-gray-600 ${descSpacing}`}>{text.features.f2_desc}</p>
            </div>
            <SmartScheduling lang={lang} />
          </div>

          {/* Feature 3: Offline Mode */}
          <div className="bg-primary/5 rounded-3xl p-8 md:p-16 mb-32">
             <div className="text-center mb-8">
               <span className="text-secondary font-bold tracking-wider text-xl mb-4 block">{text.features.f3_sub}</span>
               <h3 className="text-3xl font-bold text-primary mb-4">{text.features.f3_title}</h3>
               <p className={`text-gray-600 ${descSpacing}`}>{text.features.f3_desc}</p>
             </div>
             <OfflineMode lang={lang} />
          </div>

          {/* Feature 4: Multi-Zone */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-12">
             <div className="md:w-1/2 md:text-center">
               <span className="text-secondary font-bold tracking-wider text-xl mb-4 block">{text.features.f4_sub}</span>
               <h3 className="text-3xl font-bold text-primary mb-6">{text.features.f4_title}</h3>
               <p className={`text-gray-600 text-lg mb-6 ${descSpacing}`}>
                 {text.features.f4_desc}
               </p>
               <ul className="space-y-4 inline-block text-start">
                 <li className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold flex-shrink-0">1</div>
                   <span>{text.features.f4_l1}</span>
                 </li>
                 <li className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold flex-shrink-0">2</div>
                   <span>{text.features.f4_l2}</span>
                 </li>
                 <li className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold flex-shrink-0">3</div>
                   <span>{text.features.f4_l3}</span>
                 </li>
               </ul>
             </div>
             <div className="md:w-1/2 w-full">
                <div className="bg-black border-4 md:border-8 border-gray-800 rounded-xl overflow-hidden shadow-2xl aspect-video flex flex-col relative transform hover:scale-105 transition-transform duration-500">
                  <div className="flex flex-1 overflow-hidden">
                     <div className={`w-2/3 relative ${lang === 'ar' ? '' : 'order-last'}`}>
                        <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Burger" className="w-full h-full object-cover" />
                        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-2 md:p-6 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                            <span className="text-secondary font-bold text-xs md:text-xl mb-0.5 md:mb-1">{text.features.f4_promo_new}</span>
                            <h4 className="text-white text-lg md:text-4xl font-black mb-0.5 md:mb-2 leading-tight">{text.features.f4_promo_title}</h4>
                            <p className="text-gray-200 text-xs md:text-lg">{text.features.f4_promo_sub}</p>
                        </div>
                     </div>
                     <div className={`w-1/3 bg-white p-1 md:p-4 flex flex-col ${lang === 'ar' ? 'border-r-2 md:border-r-4' : 'border-l-2 md:border-l-4'} border-secondary/20`}>
                        <div className="text-center border-b md:border-b-2 border-secondary pb-1 md:pb-2 mb-1 md:mb-4">
                            <Coffee className="mx-auto text-primary mb-0.5 md:mb-1 w-4 h-4 md:w-6 md:h-6" />
                        </div>
                        <div className="space-y-1 md:space-y-4 text-[8px] md:text-sm font-bold text-gray-800 flex-1 overflow-y-auto">
                            <div className="flex justify-between items-center">
                                <span>{lang === 'ar' ? 'قهوة' : 'Coffee'}</span>
                                <span className="text-primary">15</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span>{lang === 'ar' ? 'لاتيه' : 'Latte'}</span>
                                <span className="text-primary">18</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span>{lang === 'ar' ? 'كابتشينو' : 'Cappuccino'}</span>
                                <span className="text-primary">18</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span>{lang === 'ar' ? 'شاي' : 'Tea'}</span>
                                <span className="text-primary">12</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span>{lang === 'ar' ? 'موهيتو' : 'Mojito'}</span>
                                <span className="text-primary">22</span>
                            </div>
                        </div>
                     </div>
                  </div>
                  <div className="bg-secondary text-primary py-1 md:py-2 px-2 md:px-4 font-bold whitespace-nowrap overflow-hidden relative text-[10px] md:text-base">
                     <div className="animate-marquee inline-block">
                        {text.features.f4_ticker}
                     </div>
                  </div>
                </div>
             </div>
          </div>

        </div>
      </section>

      {/* Comparison Section (Page 8) */}
      <section className="pt-20 pb-10 bg-gray-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 lg:leading-relaxed">{text.comparison.title}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Hidden Costs */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border-2 border-transparent hover:border-red-100 transition-colors">
              <div className="flex items-center gap-4 mb-6">
                 <div className="p-3 bg-red-100 rounded-full text-red-600">
                    <AlertTriangle size={24} />
                 </div>
                 <h3 className="text-2xl font-bold text-gray-800">{text.comparison.bad_title}</h3>
              </div>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-center gap-2">
                    <X size={20} className="text-red-500" />
                    {text.comparison.bad_1}
                </li>
                <li className="flex items-center gap-2">
                    <X size={20} className="text-red-500" />
                    {text.comparison.bad_2}
                </li>
                <li className="flex items-center gap-2">
                    <X size={20} className="text-red-500" />
                    {text.comparison.bad_3}
                </li>
                 <li className="flex items-center gap-2">
                    <X size={20} className="text-red-500" />
                    {text.comparison.bad_4}
                </li>
              </ul>
            </div>

            {/* Smart Investment */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-secondary relative overflow-hidden">
               <div className={`absolute top-0 bg-secondary text-white px-4 py-1 rounded-b-lg font-bold text-sm ${lang === 'ar' ? 'left-0 rounded-br-lg' : 'right-0 rounded-bl-lg'}`}>
                  {text.comparison.good_badge}
               </div>
              <div className="flex items-center gap-4 mb-6">
                 <div className="p-3 bg-blue-100 rounded-full text-primary">
                    <Coins size={24} />
                 </div>
                 <h3 className="text-2xl font-bold text-primary">{text.comparison.good_title}</h3>
              </div>
              <ul className="space-y-4 text-gray-700 font-medium">
                <li className="flex items-center gap-2">
                    <Check size={20} className="text-green-500" />
                    {text.comparison.good_1}
                </li>
                <li className="flex items-center gap-2">
                    <Check size={20} className="text-green-500" />
                    {text.comparison.good_2}
                </li>
                <li className="flex items-center gap-2">
                    <Check size={20} className="text-green-500" />
                    {text.comparison.good_3}
                </li>
                 <li className="flex items-center gap-2">
                    <Check size={20} className="text-green-500" />
                    {text.comparison.good_4}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Transformation Section */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl lg:text-4xl font-black text-primary mb-6 leading-normal lg:leading-relaxed">{text.trans.title}</h2>
                    <p className={`text-xl text-gray-600 ${descSpacing}`}>{text.trans.subtitle}</p>
                </div>
                <TransformationVisual lang={lang} />
            </div>
        </div>
      </section>

      {/* Pricing Calculator */}
      {isPricingVisible && (
        <section id="pricing" className="py-20 bg-gradient-to-br from-primary to-blue-900 text-white scroll-mt-28">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="mb-12 text-center text-white">
               <h2 className="text-3xl md:text-5xl lg:text-4xl font-bold mb-4 lg:leading-relaxed">{text.pricing.title}</h2>
               <p className="text-blue-200">{text.pricing.desc}</p>
            </div>
            <Calculator lang={lang} />
          </div>
        </section>
      )}

      {/* Process */}
      <section id="process" className="py-20 scroll-mt-28">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-16 lg:leading-relaxed">
            {text.process.title}
          </h2>
          <DeploymentSteps lang={lang} />
        </div>
      </section>

      {/* CTA / Contact Form */}
      <section id="contact" className="py-24 bg-gray-900 relative overflow-hidden scroll-mt-28">
        <div className="absolute inset-0 z-0 opacity-10">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 max-w-7xl">
          <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"></div>

            <div className="text-center mb-10">
                <h2 className="text-3xl md:text-5xl lg:text-4xl font-black text-white mb-4 lg:leading-relaxed">
                  {text.contact.title}
                </h2>
                <p className="text-gray-300">{text.contact.subtitle}</p>
            </div>
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className={`text-gray-300 text-sm font-bold block ${lang === 'ar' ? 'text-right' : 'text-left'}`}>{text.contact.name}</label>
                  <div className="relative">
                    <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className={`w-full bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors ${lang === 'ar' ? 'text-right pl-10' : 'text-left pr-10'}`} 
                        placeholder={text.contact.name_ph}
                        required 
                    />
                    <User className={`absolute top-3.5 text-gray-500 ${lang === 'ar' ? 'left-3' : 'right-3'}`} size={20} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className={`text-gray-300 text-sm font-bold block ${lang === 'ar' ? 'text-right' : 'text-left'}`}>{text.contact.phone}</label>
                  <div className="relative">
                    <input 
                        type="tel" 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className={`w-full bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors ${lang === 'ar' ? 'text-right pl-10' : 'text-left pr-10'}`} 
                        placeholder={text.contact.phone_ph}
                        required 
                    />
                    <Phone className={`absolute top-3.5 text-gray-500 ${lang === 'ar' ? 'left-3' : 'right-3'}`} size={20} />
                  </div>
                   {validationError && (
                      <p className={`text-red-400 text-xs mt-1 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>{validationError}</p>
                   )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className={`text-gray-300 text-sm font-bold block ${lang === 'ar' ? 'text-right' : 'text-left'}`}>{text.contact.branches}</label>
                  <div className="relative">
                    <input 
                        type="number" 
                        value={formData.branches}
                        onChange={(e) => setFormData({...formData, branches: e.target.value})}
                        className={`w-full bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors ${lang === 'ar' ? 'text-right pl-10' : 'text-left pr-10'}`} 
                        placeholder={text.contact.branches_ph}
                        required 
                    />
                    <Building className={`absolute top-3.5 text-gray-500 ${lang === 'ar' ? 'left-3' : 'right-3'}`} size={20} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className={`text-gray-300 text-sm font-bold block ${lang === 'ar' ? 'text-right' : 'text-left'}`}>{text.contact.screens}</label>
                  <div className="relative">
                    <input 
                        type="number" 
                        value={formData.screens}
                        onChange={(e) => setFormData({...formData, screens: e.target.value})}
                        className={`w-full bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors ${lang === 'ar' ? 'text-right pl-10' : 'text-left pr-10'}`} 
                        placeholder={text.contact.screens_ph}
                        required 
                    />
                    <Monitor className={`absolute top-3.5 text-gray-500 ${lang === 'ar' ? 'left-3' : 'right-3'}`} size={20} />
                  </div>
                </div>
              </div>

              {/* Notes Field */}
              <div className="space-y-2">
                  <label className={`text-gray-300 text-sm font-bold block ${lang === 'ar' ? 'text-right' : 'text-left'}`}>{text.contact.notes}</label>
                  <div className="relative">
                    <textarea 
                        value={formData.notes}
                        onChange={(e) => setFormData({...formData, notes: e.target.value})}
                        className={`w-full bg-gray-800/50 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-secondary transition-colors min-h-[100px] resize-y ${lang === 'ar' ? 'text-right pl-10' : 'text-left pr-10'}`} 
                        placeholder={text.contact.notes_ph}
                    />
                    <MessageSquare className={`absolute top-3.5 text-gray-500 ${lang === 'ar' ? 'left-3' : 'right-3'}`} size={20} />
                  </div>
              </div>

              <button 
                type="submit" 
                disabled={formStatus === 'loading' || formStatus === 'success'}
                className={`w-full font-bold text-xl py-4 rounded-xl shadow-lg transition-all transform hover:-translate-y-1 mt-4 flex items-center justify-center gap-2 group ${
                    formStatus === 'success' ? 'bg-green-500 text-white cursor-default' : 
                    formStatus === 'error' ? 'bg-red-500 text-white' : 
                    'bg-secondary hover:bg-yellow-500 text-primary'
                }`}
              >
                {formStatus === 'loading' ? (
                    <>
                        <RefreshCw size={20} className="animate-spin" />
                        {text.contact.sending}
                    </>
                ) : formStatus === 'success' ? (
                    <>
                        <Check size={20} />
                        {text.contact.success}
                    </>
                ) : formStatus === 'error' ? (
                    <>
                        <AlertTriangle size={20} />
                        {text.contact.error}
                    </>
                ) : (
                    <>
                        {text.contact.btn}
                        <Send size={20} className={`transform transition-transform ${lang === 'ar' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1 rotate-180'}`} />
                    </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1a2e] text-white py-20 relative overflow-hidden border-t border-gray-800">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#d4af37 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-secondary to-transparent shadow-[0_0_20px_rgba(212,175,55,0.5)]"></div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center justify-center text-center max-w-7xl">
            
            <div className="mb-12 relative group select-none cursor-default">
                <div className="absolute -inset-10 bg-blue-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-2 relative">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-200 to-white animate-gradient-x">JETEX</span>
                </h2>
                <h3 className="text-2xl md:text-4xl font-bold text-secondary tracking-[0.2em] relative top-[-10px]">
                    SOLUTIONS
                </h3>
                
                <div className="w-24 h-1 bg-secondary mx-auto mt-4 rounded-full relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-white/50 transform -translate-x-full animate-[shimmer_2s_infinite]"></div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 mb-16">
                
                <a href="tel:01032248322" className="flex items-center gap-4 group p-4 rounded-xl hover:bg-white/5 transition-all border border-transparent hover:border-white/10">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-900/50 group-hover:scale-110 transition-transform">
                        <Phone size={24} />
                    </div>
                    <div className={`${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                         <div className="text-gray-400 text-xs uppercase tracking-wider font-bold mb-1">{text.footer.call}</div>
                         <div dir="ltr" className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">010 3224 8322</div>
                    </div>
                </a>

                <a href="https://www.facebook.com/JetexSolution" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group p-4 rounded-xl hover:bg-white/5 transition-all border border-transparent hover:border-white/10">
                    <div className="w-12 h-12 bg-[#1877F2] rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-900/50 group-hover:scale-110 transition-transform">
                        <Facebook size={24} />
                    </div>
                    <div className={`${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                         <div className="text-gray-400 text-xs uppercase tracking-wider font-bold mb-1">{text.footer.follow}</div>
                         <div className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">Jetex Solutions</div>
                    </div>
                </a>

            </div>

            <div className="text-gray-500 text-sm font-medium border-t border-gray-800 pt-8 w-full max-w-2xl">
                 {text.footer.rights}
            </div>

        </div>
      </footer>

    </div>
  );
};

export default App;