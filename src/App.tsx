/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  HardDrive, 
  Monitor, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Languages, 
  Send,
  Loader2,
  Info,
  Laptop,
  Settings,
  Image as ImageIcon,
  Upload,
  X,
  Facebook,
  MessageCircle,
  Globe,
  Moon,
  Sun
} from 'lucide-react';
import Markdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const DIPLOMAS = [
  { 
    name: 'Mini Graphic Diploma', 
    nameAr: 'دبلومة المينى جرافيك',
    software: 'Photoshop, Illustrator, InDesign'
  },
  { 
    name: 'General Graphic Diploma', 
    nameAr: 'دبلومة الجينرال جرافيك',
    software: 'Photoshop, Illustrator, InDesign, Premiere Pro, After Effects'
  },
  { 
    name: 'Decor Diploma', 
    nameAr: 'دبلومة الديكور',
    software: 'AutoCAD, 3ds Max, Photoshop'
  },
];

const COURSES = [
  { 
    name: 'AutoCAD Course', 
    nameAr: 'كورس الأوتوكاد',
    software: 'AutoCAD'
  },
  { 
    name: '3Ds Max Course', 
    nameAr: 'كورس ثري دي ماكس',
    software: '3ds Max'
  },
  { 
    name: 'Revit Course', 
    nameAr: 'كورس ريفيت',
    software: 'Revit'
  },
  { 
    name: 'Lumion Course', 
    nameAr: 'كورس لوميون',
    software: 'Lumion'
  },
  { 
    name: 'Photoshop Architectural', 
    nameAr: 'فوتوشوب معماري',
    software: 'Photoshop'
  },
  { 
    name: 'ICDL', 
    nameAr: 'الرخصة الدولية لقيادة الحاسوب (ICDL)',
    software: 'Office Suite'
  },
];

interface AnalysisResult {
  score: number;
  summary: string;
  report: string;
  minSpecs: string;
  recommendedSpecs: string;
}

export default function App() {
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [darkMode, setDarkMode] = useState(true);
  const [course, setCourse] = useState('');
  const [software, setSoftware] = useState('');
  const [cpu, setCpu] = useState('');
  const [ram, setRam] = useState('');
  const [gpu, setGpu] = useState('');
  const [images, setImages] = useState<{ data: string; mimeType: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [showFullReport, setShowFullReport] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isRTL = language === 'ar';

  const t = {
    en: {
      title: 'Arcplan Group Device Check',
      subtitle: 'Verify if client hardware meets course requirements',
      courseLabel: 'Course / Software Name',
      coursePlaceholder: 'e.g., AutoCAD 2024, Python for Data Science...',
      cpuLabel: 'Processor (CPU)',
      cpuPlaceholder: 'e.g., Core i7 12th Gen',
      ramLabel: 'Memory (RAM)',
      ramPlaceholder: 'e.g., 16GB DDR4',
      gpuLabel: 'Graphics Card (GPU)',
      gpuPlaceholder: 'e.g., RTX 3060 6GB',
      checkBtn: 'Check Compatibility',
      checking: 'Analyzing specifications...',
      resultTitle: 'Compatibility Report',
      showReport: 'Show Full Report',
      hideReport: 'Hide Full Report',
      scoreLabel: 'Compatibility Score',
      errorTitle: 'Analysis Error',
      minSpecsLabel: 'Minimum Specifications',
      recSpecsLabel: 'Recommended Specifications',
      selectPreset: 'Select a preset',
      diplomasLabel: 'Diplomas',
      coursesLabel: 'Courses',
      selectDiploma: 'Select a Diploma',
      selectCourse: 'Select a Course',
      customCourse: 'Or type a custom course name',
      uploadLabel: 'Upload Device Photos (Specs screens)',
      uploadHint: 'Upload photos of "About this PC" or "System Info"',
      langSwitch: 'العربية',
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode',
      howToTitle: 'How to use this tool',
      step1: 'Select your Diploma or Course from the dropdown menus.',
      step2: 'Input your device specs manually or upload a photo of the specs screen.',
      step3: 'Click "Check Compatibility" to get your AI report.',
      newCheckBtn: 'New Check',
      contactTitle: 'Having problems? Contact us',
      whatsapp: 'WhatsApp',
      facebook: 'Facebook',
      website: 'Website',
      footer: 'Powered by Gemini AI'
    },
    ar: {
      title: 'أركبلان جروب - التحقق من الأجهزة',
      subtitle: 'تحقق مما إذا كانت مواصفات جهاز العميل تلبي متطلبات الدورة',
      courseLabel: 'اسم الدورة / البرنامج',
      coursePlaceholder: 'مثال: أوتوكاد 2024، بايثون لعلم البيانات...',
      cpuLabel: 'المعالج (CPU)',
      cpuPlaceholder: 'مثال: Core i7 الجيل 12',
      ramLabel: 'الذاكرة العشوائية (RAM)',
      ramPlaceholder: 'مثال: 16 جيجا DDR4',
      gpuLabel: 'بطاقة الرسوميات (GPU)',
      gpuPlaceholder: 'مثال: RTX 3060 6GB',
      checkBtn: 'تحقق من التوافق',
      checking: 'جاري تحليل المواصفات...',
      resultTitle: 'تقرير التوافق',
      showReport: 'عرض التقرير الكامل',
      hideReport: 'إخفاء التقرير الكامل',
      scoreLabel: 'درجة التوافق',
      errorTitle: 'خطأ في التحليل',
      minSpecsLabel: 'المواصفات الدنيا',
      recSpecsLabel: 'المواصفات الموصى بها',
      selectPreset: 'اختر من القائمة',
      diplomasLabel: 'الدبلومات',
      coursesLabel: 'الكورسات',
      selectDiploma: 'اختر دبلومة',
      selectCourse: 'اختر كورس',
      customCourse: 'أو اكتب اسم دورة مخصص',
      uploadLabel: 'رفع صور الجهاز (شاشات المواصفات)',
      uploadHint: 'ارفع صور لـ "حول هذا الكمبيوتر" أو "معلومات النظام"',
      langSwitch: 'English',
      darkMode: 'الوضع الليلي',
      lightMode: 'الوضع النهاري',
      howToTitle: 'كيفية استخدام هذه الأداة',
      step1: 'اختر الدبلومة أو الكورس من القوائم المنسدلة.',
      step2: 'أدخل مواصفات جهازك يدوياً أو ارفع صورة لشاشة المواصفات.',
      step3: 'اضغط على "تحقق من التوافق" للحصول على تقرير الذكاء الاصطناعي.',
      newCheckBtn: 'فحص جديد',
      contactTitle: 'تواجه مشكلة؟ تواصل معنا',
      whatsapp: 'واتساب',
      facebook: 'فيسبوك',
      website: 'الموقع الإلكتروني',
      footer: 'مدعوم بواسطة Gemini AI'
    }
  }[language];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setImages(prev => [...prev, { data: base64String, mimeType: file.type }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!course || (!cpu && !ram && !gpu && images.length === 0)) return;

    setLoading(true);
    setResult(null);
    setShowFullReport(false);
    setError(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          course,
          software,
          cpu,
          ram,
          gpu,
          images,
          language,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP ${response.status}`);
      }

      const data: AnalysisResult = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(language === 'en' ? (err?.message || 'Failed to analyze. Please try again.') : (err?.message || 'فشل التحليل. يرجى المحاولة مرة أخرى.'));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setCourse('');
    setSoftware('');
    setCpu('');
    setRam('');
    setGpu('');
    setImages([]);
    setShowFullReport(false);
    setError(null);
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-300",
      darkMode ? "bg-slate-950 text-slate-100 dark" : "bg-[#f5f5f5] text-slate-900",
      isRTL ? "font-['Cairo',_sans-serif]" : "font-sans"
    )} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className={cn(
        "border-b sticky top-0 z-10 transition-colors duration-300",
        darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
      )}>
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-orange-500 p-2 rounded-lg shadow-sm shadow-orange-200">
              <Laptop className="text-white w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-sm sm:text-lg leading-none">{t.title}</h1>
              <p className={cn(
                "hidden sm:block text-[10px] mt-1 transition-colors",
                darkMode ? "text-slate-400" : "text-slate-500"
              )}>{t.subtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={toggleDarkMode}
              className={cn(
                "p-2 rounded-full border transition-all hover:scale-110",
                darkMode ? "border-slate-700 bg-slate-800 text-orange-400" : "border-slate-200 bg-white text-orange-600"
              )}
              title={darkMode ? t.lightMode : t.darkMode}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button 
              onClick={toggleLanguage}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-full border transition-colors text-sm font-medium",
                darkMode ? "border-slate-700 bg-slate-800 hover:bg-slate-700" : "border-slate-200 bg-white hover:bg-slate-50"
              )}
            >
              <Languages className="w-4 h-4" />
              {t.langSwitch}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-5 space-y-6">
          <div className={cn(
            "rounded-2xl shadow-sm border p-6 transition-colors duration-300",
            darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
          )}>
            <form onSubmit={handleCheck} className="space-y-6">
              {/* Course Selection */}
              <div className="space-y-3">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <Settings className="w-4 h-4 text-indigo-500" />
                  {t.courseLabel}
                </label>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className={cn(
                      "text-[10px] font-bold uppercase px-1 transition-colors",
                      darkMode ? "text-slate-500" : "text-slate-400"
                    )}>{t.diplomasLabel}</label>
                    <select 
                      value={DIPLOMAS.find(d => (isRTL ? d.nameAr : d.name) === course)?.name || ''}
                      onChange={(e) => {
                        const selected = DIPLOMAS.find(d => d.name === e.target.value);
                        if (selected) {
                          setCourse(isRTL ? selected.nameAr : selected.name);
                          setSoftware(selected.software);
                        } else {
                          setCourse('');
                          setSoftware('');
                        }
                      }}
                      className={cn(
                        "w-full px-3 py-2 rounded-lg border text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all",
                        darkMode ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"
                      )}
                    >
                      <option value="">{t.selectDiploma}</option>
                      {DIPLOMAS.map((d, idx) => (
                        <option key={idx} value={d.name}>{isRTL ? d.nameAr : d.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className={cn(
                      "text-[10px] font-bold uppercase px-1 transition-colors",
                      darkMode ? "text-slate-500" : "text-slate-400"
                    )}>{t.coursesLabel}</label>
                    <select 
                      value={COURSES.find(c => (isRTL ? c.nameAr : c.name) === course)?.name || ''}
                      onChange={(e) => {
                        const selected = COURSES.find(c => c.name === e.target.value);
                        if (selected) {
                          setCourse(isRTL ? selected.nameAr : selected.name);
                          setSoftware(selected.software);
                        } else {
                          setCourse('');
                          setSoftware('');
                        }
                      }}
                      className={cn(
                        "w-full px-3 py-2 rounded-lg border text-sm focus:ring-2 focus:ring-orange-500/20 outline-none transition-all",
                        darkMode ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"
                      )}
                    >
                      <option value="">{t.selectCourse}</option>
                      {COURSES.map((c, idx) => (
                        <option key={idx} value={c.name}>{isRTL ? c.nameAr : c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    placeholder={t.coursePlaceholder}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-sm",
                      darkMode ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-white border-slate-200 text-slate-900"
                    )}
                    required
                  />
                </div>
              </div>

              {/* Tips Card (Moved above specs) */}
              <div className={cn(
                "rounded-xl p-4 border flex gap-3 transition-colors duration-300",
                darkMode ? "bg-orange-500/10 border-orange-500/20 text-orange-200" : "bg-orange-50 border-orange-100 text-orange-900"
              )}>
                <Info className={cn("w-5 h-5 shrink-0", darkMode ? "text-orange-400" : "text-orange-600")} />
                <div className="text-[11px] leading-relaxed font-medium">
                  {isRTL ? (
                    <p>تأكد من تضمين المعالج (CPU)، الذاكرة العشوائية (RAM)، وبطاقة الرسوميات (GPU) للحصول على أدق النتائج.</p>
                  ) : (
                    <p>Make sure to include CPU, RAM, and GPU details for the most accurate compatibility analysis.</p>
                  )}
                </div>
              </div>

              {/* Specs Input */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className={cn(
                    "text-[10px] font-bold uppercase px-1 flex items-center gap-2 transition-colors",
                    darkMode ? "text-slate-500" : "text-slate-400"
                  )}>
                    <Cpu className="w-3 h-3" />
                    {t.cpuLabel}
                  </label>
                  <input
                    type="text"
                    value={cpu}
                    onChange={(e) => setCpu(e.target.value)}
                    placeholder={t.cpuPlaceholder}
                    className={cn(
                      "w-full px-4 py-2.5 rounded-xl border focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-sm",
                      darkMode ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-white border-slate-200 text-slate-900"
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <label className={cn(
                    "text-[10px] font-bold uppercase px-1 flex items-center gap-2 transition-colors",
                    darkMode ? "text-slate-500" : "text-slate-400"
                  )}>
                    <HardDrive className="w-3 h-3" />
                    {t.ramLabel}
                  </label>
                  <input
                    type="text"
                    value={ram}
                    onChange={(e) => setRam(e.target.value)}
                    placeholder={t.ramPlaceholder}
                    className={cn(
                      "w-full px-4 py-2.5 rounded-xl border focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-sm",
                      darkMode ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-white border-slate-200 text-slate-900"
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <label className={cn(
                    "text-[10px] font-bold uppercase px-1 flex items-center gap-2 transition-colors",
                    darkMode ? "text-slate-500" : "text-slate-400"
                  )}>
                    <Monitor className="w-3 h-3" />
                    {t.gpuLabel}
                  </label>
                  <input
                    type="text"
                    value={gpu}
                    onChange={(e) => setGpu(e.target.value)}
                    placeholder={t.gpuPlaceholder}
                    className={cn(
                      "w-full px-4 py-2.5 rounded-xl border focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all text-sm",
                      darkMode ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-white border-slate-200 text-slate-900"
                    )}
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div className="space-y-3">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-orange-500" />
                  {t.uploadLabel}
                </label>
                
                <div className="grid grid-cols-2 gap-2">
                  {images.map((img, idx) => (
                    <div key={idx} className={cn(
                      "relative aspect-video rounded-lg overflow-hidden border group",
                      darkMode ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-slate-100"
                    )}>
                      <img 
                        src={`data:${img.mimeType};base64,${img.data}`} 
                        alt="Device spec" 
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  
                  <label className={cn(
                    "cursor-pointer aspect-video rounded-lg border-2 border-dashed transition-all flex flex-col items-center justify-center gap-1",
                    darkMode 
                      ? "border-slate-700 hover:border-orange-500/50 hover:bg-orange-500/5 text-slate-500" 
                      : "border-slate-200 hover:border-orange-300 hover:bg-orange-50 text-slate-400"
                  )}>
                    <Upload className="w-5 h-5" />
                    <span className="text-[10px] font-medium">{t.uploadHint}</span>
                    <input 
                      type="file" 
                      multiple 
                      accept="image/*" 
                      onChange={handleImageUpload} 
                      className="hidden" 
                    />
                  </label>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={loading || !course || (!cpu && !ram && !gpu && images.length === 0)}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:text-slate-500 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-indigo-200 dark:shadow-none flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      {t.checking}
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      {t.checkBtn}
                    </>
                  )}
                </button>
                
                <button
                  type="button"
                  onClick={handleReset}
                  className={cn(
                    "px-4 rounded-xl border transition-all flex items-center justify-center gap-2 active:scale-[0.98]",
                    darkMode ? "border-slate-700 bg-slate-800 text-slate-400 hover:text-slate-200" : "border-slate-200 bg-white text-slate-500 hover:text-slate-700"
                  )}
                  title={t.newCheckBtn}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>

          {/* Contact Us Island */}
          <div className={cn(
            "rounded-2xl p-6 shadow-sm border transition-colors duration-300",
            darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
          )}>
            <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-orange-500" />
              {t.contactTitle}
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <a 
                href="https://wa.me/+201002556574" 
                target="_blank" 
                rel="noopener noreferrer"
                className={cn(
                  "flex flex-col items-center justify-center p-3 rounded-xl transition-all gap-2 border group",
                  darkMode 
                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20" 
                    : "bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100"
                )}
              >
                <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-wider">{t.whatsapp}</span>
              </a>
              <a 
                href="https://www.facebook.com/arcplangroup" 
                target="_blank" 
                rel="noopener noreferrer"
                className={cn(
                  "flex flex-col items-center justify-center p-3 rounded-xl transition-all gap-2 border group",
                  darkMode 
                    ? "bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20" 
                    : "bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100"
                )}
              >
                <Facebook className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-wider">{t.facebook}</span>
              </a>
              <a 
                href="https://arcplanonlinecourses.com/contact-us" 
                target="_blank" 
                rel="noopener noreferrer"
                className={cn(
                  "flex flex-col items-center justify-center p-3 rounded-xl transition-all gap-2 border group",
                  darkMode 
                    ? "bg-orange-500/10 text-orange-400 border-orange-500/20 hover:bg-orange-500/20" 
                    : "bg-orange-50 text-orange-700 border-orange-100 hover:bg-orange-100"
                )}
              >
                <Globe className="w-6 h-6 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-wider">{t.website}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Result Section */}
        <div className="lg:col-span-7">
          {!result && !loading && !error && (
            <div className={cn(
              "h-full p-8 rounded-2xl border border-dashed transition-colors duration-300 flex flex-col items-center justify-center",
              darkMode ? "bg-slate-900/50 border-slate-800" : "bg-white border-slate-300"
            )}>
              <div className="max-w-md w-full space-y-8">
                <div className="text-center space-y-2">
                  <div className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4",
                    darkMode ? "bg-slate-800 text-orange-500" : "bg-orange-50 text-orange-600"
                  )}>
                    <Info className="w-8 h-8" />
                  </div>
                  <h3 className={cn("text-xl font-bold", darkMode ? "text-slate-100" : "text-slate-800")}>
                    {t.howToTitle}
                  </h3>
                </div>

                <div className="space-y-4">
                  {[
                    { icon: Settings, text: t.step1, color: "text-indigo-500" },
                    { icon: Cpu, text: t.step2, color: "text-orange-500" },
                    { icon: Send, text: t.step3, color: "text-blue-500" }
                  ].map((step, i) => (
                    <div key={i} className={cn(
                      "flex items-start gap-4 p-4 rounded-xl transition-colors",
                      darkMode ? "bg-slate-800/50" : "bg-slate-50"
                    )}>
                      <div className={cn("p-2 rounded-lg bg-white shadow-sm", darkMode ? "bg-slate-700" : "bg-white")}>
                        <step.icon className={cn("w-4 h-4", step.color)} />
                      </div>
                      <p className={cn("text-sm font-medium leading-relaxed", darkMode ? "text-slate-300" : "text-slate-600")}>
                        {step.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {loading && (
            <div className={cn(
              "h-full flex flex-col items-center justify-center py-20 rounded-2xl border transition-colors duration-300",
              darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
            )}>
              <div className="relative">
                <div className={cn(
                  "w-16 h-16 border-4 rounded-full animate-spin",
                  darkMode ? "border-slate-800 border-t-orange-500" : "border-indigo-100 border-t-indigo-600"
                )}></div>
                <Cpu className={cn(
                  "w-6 h-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse",
                  darkMode ? "text-orange-500" : "text-indigo-600"
                )} />
              </div>
              <p className={cn(
                "mt-6 font-medium animate-pulse",
                darkMode ? "text-slate-400" : "text-slate-600"
              )}>{t.checking}</p>
            </div>
          )}

          {error && (
            <div className={cn(
              "border rounded-2xl p-8 text-center transition-colors duration-300",
              darkMode ? "bg-red-500/10 border-red-500/20" : "bg-red-50 border-red-100"
            )}>
              <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className={cn("font-bold text-lg mb-2", darkMode ? "text-red-400" : "text-red-900")}>{t.errorTitle}</h3>
              <p className={cn("text-sm", darkMode ? "text-red-300/70" : "text-red-700")}>{error}</p>
            </div>
          )}

          {result && (
            <div className={cn(
              "rounded-2xl shadow-sm border overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500 transition-colors duration-300",
              darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
            )}>
              <div className={cn(
                "px-6 py-4 border-b flex items-center justify-between transition-colors",
                darkMode ? "bg-slate-800/50 border-slate-800" : "bg-slate-50 border-slate-200"
              )}>
                <h3 className="font-bold flex items-center gap-2">
                  <CheckCircle2 className={cn(
                    "w-5 h-5",
                    result.score >= 70 ? "text-emerald-500" : 
                    result.score >= 50 ? "text-amber-500" : "text-red-500"
                  )} />
                  {t.resultTitle}
                </h3>
                <div className={cn(
                  "text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded border transition-colors",
                  darkMode ? "text-slate-500 bg-slate-800 border-slate-700" : "text-slate-400 bg-white border-slate-200"
                )}>
                  AI Analysis
                </div>
              </div>
              
              <div className="p-8 space-y-6">
                {/* Summary Card */}
                <div className={cn(
                  "p-6 rounded-2xl border flex items-center gap-4 transition-colors",
                  result.score >= 70 ? (darkMode ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-emerald-50 border-emerald-100 text-emerald-900") : 
                  result.score >= 50 ? (darkMode ? "bg-amber-500/10 border-amber-500/20 text-amber-400" : "bg-amber-50 border-amber-100 text-amber-900") : 
                  (darkMode ? "bg-red-500/10 border-red-500/20 text-red-400" : "bg-red-50 border-red-100 text-red-900")
                )}>
                  <div className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center text-xl font-black border-4 shrink-0 transition-colors",
                    result.score >= 70 ? (darkMode ? "border-emerald-500/30 bg-slate-800" : "border-emerald-200 bg-white") : 
                    result.score >= 50 ? (darkMode ? "border-amber-500/30 bg-slate-800" : "border-amber-200 bg-white") : 
                    (darkMode ? "border-red-500/30 bg-slate-800" : "border-red-200 bg-white")
                  )}>
                    {result.score}%
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest opacity-60 mb-1">{t.scoreLabel}</div>
                    <div className="text-lg font-bold leading-tight">{result.summary}</div>
                  </div>
                </div>

                {/* Specs Comparison */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className={cn(
                    "rounded-xl p-4 border transition-colors",
                    darkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-100"
                  )}>
                    <div className={cn("flex items-center gap-2 mb-3 font-bold text-sm", darkMode ? "text-slate-200" : "text-slate-800")}>
                      <AlertCircle className="w-4 h-4 text-amber-500" />
                      {t.minSpecsLabel}
                    </div>
                    <div className={cn(
                      "text-xs prose prose-sm max-w-none transition-colors",
                      darkMode ? "prose-invert text-slate-400" : "prose-slate text-slate-600"
                    )}>
                      <Markdown>{result.minSpecs}</Markdown>
                    </div>
                  </div>
                  <div className={cn(
                    "rounded-xl p-4 border transition-colors",
                    darkMode ? "bg-indigo-500/5 border-indigo-500/20" : "bg-indigo-50/30 border-indigo-100/50"
                  )}>
                    <div className={cn("flex items-center gap-2 mb-3 font-bold text-sm", darkMode ? "text-indigo-300" : "text-indigo-900")}>
                      <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                      {t.recSpecsLabel}
                    </div>
                    <div className={cn(
                      "text-xs prose prose-sm max-w-none transition-colors",
                      darkMode ? "prose-invert text-slate-400" : "prose-slate text-slate-600"
                    )}>
                      <Markdown>{result.recommendedSpecs}</Markdown>
                    </div>
                  </div>
                </div>

                {/* Full Report Toggle */}
                <div className="space-y-4">
                  <button
                    onClick={() => setShowFullReport(!showFullReport)}
                    className="flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-400 transition-colors"
                  >
                    <Info className="w-4 h-4" />
                    {showFullReport ? t.hideReport : t.showReport}
                  </button>

                  {showFullReport && (
                    <div className={cn(
                      "p-6 rounded-xl border max-w-none transition-colors duration-300",
                      darkMode 
                        ? "bg-slate-800/50 border-slate-800 prose prose-invert prose-strong:text-orange-400" 
                        : "bg-slate-50 border-slate-100 prose prose-slate prose-strong:text-indigo-700",
                      isRTL ? "prose-rtl" : ""
                    )}>
                      <Markdown>{result.report}</Markdown>
                    </div>
                  )}
                </div>
              </div>

              <div className={cn(
                "px-6 py-4 border-t flex justify-between items-center transition-colors",
                darkMode ? "bg-slate-800/50 border-slate-800" : "bg-slate-50 border-slate-200"
              )}>
                <button 
                  onClick={handleReset}
                  className={cn(
                    "text-sm font-medium transition-colors",
                    darkMode ? "text-slate-500 hover:text-orange-400" : "text-slate-500 hover:text-indigo-600"
                  )}
                >
                  {isRTL ? 'بدء فحص جديد' : 'Start New Check'}
                </button>
                <p className="text-[10px] text-slate-500">{t.footer}</p>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className={cn(
        "max-w-5xl mx-auto px-4 py-8 text-center border-t mt-8 transition-colors",
        darkMode ? "border-slate-800" : "border-slate-200"
      )}>
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Arcplan Group - Device Check
        </p>
      </footer>
    </div>
  );
}
