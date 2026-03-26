import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Download, Share2, Building2, Quote, 
  FileType, Monitor, Save, FolderOpen, Trash2, Plus, Check,
  Printer, Maximize2, Image as ImageIcon, ZoomIn, ZoomOut, RotateCcw,
  BookOpen, Heart, Smartphone, Square, RectangleVertical, Loader2,
  Type, Palette, Sparkles, Settings, Upload
} from 'lucide-react';
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

interface CardData {
  companyName: string;
  deceasedName: string;
  accentColor: string;
  fontFamily: string;
  headerText: string;
  date: string;
  location: string;
  signature: string;
  textEffect: 'none' | 'shadow' | 'glow' | 'outline' | 'embossed' | 'neon' | '3d' | 'glass';
  textEffectColor: string;
  textEffectIntensity: number;
  textEffectBlur: number;
  textEffectOffsetX: number;
  textEffectOffsetY: number;
  duaText: string;
  closingText: string;
  backgroundImage: string;
  backgroundOpacity: number;
  backgroundEffect: 'none' | 'blur' | 'grayscale' | 'both';
  headerFontSize: number;
  headerFontFamily: string;
  senderFontSize: number;
  senderFontFamily: string;
  deceasedFontSize: number;
  deceasedFontFamily: string;
  duaFontSize: number;
  duaFontFamily: string;
  closingFontSize: number;
  closingFontFamily: string;
  footerFontSize: number;
  footerFontFamily: string;
  showReligiousHeader: boolean;
  basmalaText: string;
  basmalaFontSize: number;
  basmalaFontFamily: string;
  ayahText: string;
  ayahFontSize: number;
  ayahFontFamily: string;
  showOpeningHeader: boolean;
  showDua: boolean;
  showClosing: boolean;
  showDeceased: boolean;
  showSender: boolean;
  showMainTitle: boolean;
  showPrettadam: boolean;
  showDeepCondolences: boolean;
  cardWidth: number;
  cardHeight: number;
  extraCondolenceText: string;
  extraCondolenceFontSize: number;
  extraCondolenceFontFamily: string;
  basmalaColor: string;
  ayahColor: string;
  headerColor: string;
  senderColor: string;
  deceasedColor: string;
  duaColor: string;
  closingColor: string;
  footerColor: string;
  extraCondolenceColor: string;
  basmalaSpacing: number;
  headerSpacing: number;
  senderSpacing: number;
  deceasedSpacing: number;
  duaSpacing: number;
  closingSpacing: number;
  decorations: DecorationInstance[];
}

interface DecorationInstance {
  id: string;
  type: string;
  x: number;
  y: number;
  scale: number;
  opacity: number;
  rotation: number;
  color: string;
}

const DECORATION_LIBRARY = [
  { 
    id: 'dove', 
    name: 'حمامة السلام', 
    svg: (color: string) => (
      <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12c-1.5-1.5-3.5-2-5.5-1.5-.5-1.5-1.5-3-3-4-1.5-1-3.5-1.5-5.5-1.5-.5 0-1 .1-1.5.2.5 1 1 2.5 1 4s-.5 3-1.5 4c-1 1-2.5 1.5-4 1.5-.1 0-.2 0-.3-.1 0 2 1 4 2.5 5.5s3.5 2.5 5.5 2.5c1.5 0 3-.5 4-1.5 1-1 2.5-1.5 4-1.5 1.5 0 3 .5 4.3 1.4" />
        <path d="M12 11c.5 0 1 .5 1 1s-.5 1-1 1-1-.5-1-1 .5-1 1-1z" fill={color} />
      </svg>
    )
  },
  {
    id: 'olive-branch',
    name: 'غصن زيتون',
    svg: (color: string) => (
      <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21c3-3 7-4 11-4s8 1 11 4" />
        <path d="M14 17c0-2.5 1.5-4.5 4-4.5s4 2 4 4.5" />
        <path d="M10 17c0-2 1-3.5 2.5-3.5s2.5 1.5 2.5 3.5" />
        <path d="M6 17c0-1.5.75-2.5 2-2.5s2 1 2 2.5" />
        <path d="M18 12.5c0-1.5.75-2.5 2-2.5s2 1 2 2.5" />
      </svg>
    )
  },
  {
    id: 'floral-motif',
    name: 'زخرفة نباتية',
    svg: (color: string) => (
      <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
        <path d="M12 9c0-2 1-4 3-4s3 2 3 4-1 4-3 4" />
        <path d="M12 15c0 2-1 4-3 4s-3-2-3-4 1-4 3-4" />
        <path d="M15 12c2 0 4 1 4 3s-2 3-4 3-4-1-4-3" />
        <path d="M9 12c-2 0-4-1-4-3s2-3 4-3 4 1 4 3" />
      </svg>
    )
  },
  {
    id: 'crescent',
    name: 'هلال',
    svg: (color: string) => (
      <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    )
  },
  {
    id: 'star-islamic',
    name: 'نجمة إسلامية',
    svg: (color: string) => (
      <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l2.5 6.5h6.5l-5.5 4.5 2.5 6.5-6-4.5-6 4.5 2.5-6.5-5.5-4.5h6.5z" />
        <path d="M12 5l1.5 4h4l-3.5 2.5 1.5 4-3.5-2.5-3.5 2.5 1.5-4-3.5-2.5h4z" />
      </svg>
    )
  }
];

interface Template extends CardData {
  id: string;
  templateName: string;
  createdAt: number;
}

type DownloadFormat = 'png' | 'pdf';
type DownloadResolution = 'standard' | 'high';

const TEXT_EFFECTS = [
  { id: 'none', name: 'بدون تأثير' },
  { id: 'shadow', name: 'ظل خفيف' },
  { id: 'glow', name: 'توهج ناعم' },
  { id: 'outline', name: 'تحديد بارز' },
  { id: 'embossed', name: 'بارز (Embossed)' },
  { id: 'neon', name: 'نيون مشع' },
  { id: '3d', name: 'ثلاثي الأبعاد' },
  { id: 'glass', name: 'تأثير زجاجي' },
];

const BACKGROUND_EFFECTS = [
  { id: 'none', name: 'بدون تأثير' },
  { id: 'blur', name: 'تغبيش (Blur)' },
  { id: 'grayscale', name: 'أبيض وأسود' },
  { id: 'both', name: 'تغبيش + أبيض وأسود' },
];

const ASPECT_RATIOS = [
  { id: '1:1', name: '1:1 (مربع)', width: 1080, height: 1080, icon: Square },
  { id: '4:5', name: '4:5 (بورتريه)', width: 1080, height: 1350, icon: RectangleVertical },
  { id: '9:16', name: '9:16 (ستوري)', width: 1080, height: 1920, icon: Smartphone },
  { id: '16:9', name: '16:9 (لاندسكيب)', width: 1920, height: 1080, icon: Monitor },
];

const COLOR_PALETTES = [
  { name: 'سماوي (افتراضي)', value: '#00b4d8' },
  { name: 'ذهبي ملكي', value: '#d4af37' },
  { name: 'فضي وقور', value: '#a8a9ad' },
  { name: 'أخضر زمردي', value: '#065f46' },
  { name: 'أزرق ملكي', value: '#1e3a8a' },
  { name: 'أرجواني غامق', value: '#581c87' },
];

const DEFAULT_DATA: CardData = {
  companyName: "شركة أبناء محمد حسن جلب",
  deceasedName: "عبده أحمد",
  accentColor: "#00ced1", // Teal/Cyan from the image
  fontFamily: 'font-cairo',
  headerText: "بقلوب مؤمنة بقضاء الله وقدره",
  date: "الأربعاء، 25 مارس 2026",
  location: "مقبرة النجف الأشرف",
  signature: "إدارة الشركة",
  textEffect: 'none',
  textEffectColor: '#000000',
  textEffectIntensity: 2,
  textEffectBlur: 4,
  textEffectOffsetX: 2,
  textEffectOffsetY: 2,
  duaText: "اللهم اغفر له وارحمه، وعافه واعف عنه، وأكرم نزله، ووسع مدخله، واغسله بالماء والثلج والبرد، ونقه من الخطايا كما ينقى الثوب الأبيض من الدنس.",
  closingText: "ولا حول ولا قوة إلا بالله العلي العظيم، وحسبنا الله ونعم الوكيل.",
  backgroundImage: "https://images.unsplash.com/photo-1516541196182-6bdb0516ed27?q=80&w=1974&auto=format&fit=crop",
  backgroundOpacity: 0.8,
  backgroundEffect: 'none',
  headerFontSize: 18,
  headerFontFamily: 'font-cairo',
  senderFontSize: 18,
  senderFontFamily: 'font-cairo',
  deceasedFontSize: 24,
  deceasedFontFamily: 'font-cairo',
  duaFontSize: 14,
  duaFontFamily: 'font-amiri',
  closingFontSize: 9,
  closingFontFamily: 'font-almarai',
  footerFontSize: 9,
  footerFontFamily: 'font-almarai',
  showReligiousHeader: true,
  showOpeningHeader: true,
  showDua: true,
  showClosing: true,
  showDeceased: true,
  showSender: true,
  showMainTitle: true,
  showPrettadam: true,
  showDeepCondolences: true,
  basmalaText: "بسم الله الرحمن الرحيم",
  basmalaFontSize: 21,
  basmalaFontFamily: 'font-amiri',
  ayahText: "يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ ارْجِعِي إِلَى رَبِّكِ رَاضِيَةً مَرْضِيَّةً فَادْخُلِي فِي عِبَادِي وَادْخُلِي جَنَّتِي",
  ayahFontSize: 14,
  ayahFontFamily: 'font-amiri',
  cardWidth: 500,
  cardHeight: 625,
  extraCondolenceText: "",
  extraCondolenceFontSize: 10,
  extraCondolenceFontFamily: 'font-almarai',
  basmalaColor: '#ffffff',
  ayahColor: '#ffffff',
  headerColor: '#ffffff',
  senderColor: '#00ced1',
  deceasedColor: '#ffffff',
  duaColor: '#ffffff',
  closingColor: '#ffffff',
  footerColor: '#ffffff',
  extraCondolenceColor: '#ffffff',
  basmalaSpacing: 16,
  headerSpacing: 16,
  senderSpacing: 24,
  deceasedSpacing: 24,
  duaSpacing: 16,
  closingSpacing: 16,
  decorations: [],
};

const PRESET_BACKGROUNDS = [
  { id: 'none', name: 'بدون خلفية', url: 'none' },
  { id: 'islamic-1', name: 'زخرفة إسلامية 1', url: 'https://www.transparenttextures.com/patterns/islamic-art.png' },
  { id: 'islamic-2', name: 'زخرفة إسلامية 2', url: 'https://www.transparenttextures.com/patterns/arabesque.png' },
  { id: 'islamic-3', name: 'زخرفة مغربية', url: 'https://www.transparenttextures.com/patterns/moroccan-flower.png' },
  { id: 'islamic-4', name: 'بلاط شرقي', url: 'https://www.transparenttextures.com/patterns/oriental-tiles.png' },
  { id: 'islamic-5', name: 'حلقات النجوم', url: 'https://www.transparenttextures.com/patterns/star-ring.png' },
  { id: 'islamic-6', name: 'نقش هندسي', url: 'https://www.transparenttextures.com/patterns/geometry.png' },
  { id: 'islamic-7', name: 'نقش سداسي', url: 'https://www.transparenttextures.com/patterns/hexellence.png' },
  { id: 'islamic-8', name: 'مكعبات متداخلة', url: 'https://www.transparenttextures.com/patterns/cubes.png' },
  { id: 'islamic-9', name: 'نقش إسلامي 3', url: 'https://www.transparenttextures.com/patterns/vintage-speckles.png' },
  { id: 'islamic-10', name: 'نقش إسلامي 4', url: 'https://www.transparenttextures.com/patterns/exclusive-paper.png' },
  { id: 'islamic-11', name: 'نقش إسلامي 5', url: 'https://www.transparenttextures.com/patterns/black-linen.png' },
  { id: 'islamic-12', name: 'نقش إسلامي 6', url: 'https://www.transparenttextures.com/patterns/concrete-wall-2.png' },
  { id: 'paper', name: 'ورق قديم', url: 'https://www.transparenttextures.com/patterns/old-mathematics.png' },
  { id: 'texture', name: 'ملمس قماشي', url: 'https://www.transparenttextures.com/patterns/dark-matter.png' },
  { id: 'woven', name: 'نسيج مغزول', url: 'https://www.transparenttextures.com/patterns/woven.png' },
];

const PRESET_TEMPLATES: (CardData & { id: string, name: string })[] = [
  {
    ...DEFAULT_DATA,
    id: 'template-default-dark',
    name: 'النموذج الافتراضي (داكن)',
    accentColor: '#00ced1',
    backgroundImage: 'https://images.unsplash.com/photo-1516541196182-6bdb0516ed27?q=80&w=1974&auto=format&fit=crop',
    backgroundOpacity: 0.8,
    decorations: []
  },
  {
    ...DEFAULT_DATA,
    id: 'template-classic',
    name: 'كلاسيكي وقور',
    accentColor: '#00b4d8',
    backgroundImage: 'https://www.transparenttextures.com/patterns/islamic-art.png',
    backgroundOpacity: 0.1,
    decorations: [
      { id: 'dec-1', type: 'dove', x: 15, y: 15, scale: 1.2, opacity: 0.4, rotation: -15, color: '#00b4d8' },
      { id: 'dec-2', type: 'olive-branch', x: 85, y: 85, scale: 1.5, opacity: 0.3, rotation: 165, color: '#00b4d8' }
    ]
  },
  {
    ...DEFAULT_DATA,
    id: 'template-royal',
    name: 'ذهبي ملكي',
    accentColor: '#d4af37',
    backgroundImage: 'https://www.transparenttextures.com/patterns/arabesque.png',
    backgroundOpacity: 0.15,
    textEffect: 'embossed',
    decorations: [
      { id: 'dec-3', type: 'star-islamic', x: 50, y: 10, scale: 1, opacity: 0.5, rotation: 0, color: '#d4af37' },
      { id: 'dec-4', type: 'floral-motif', x: 10, y: 90, scale: 1.2, opacity: 0.4, rotation: 45, color: '#d4af37' },
      { id: 'dec-5', type: 'floral-motif', x: 90, y: 90, scale: 1.2, opacity: 0.4, rotation: -45, color: '#d4af37' }
    ]
  },
  {
    ...DEFAULT_DATA,
    id: 'template-minimal',
    name: 'بسيط وهادئ',
    accentColor: '#a8a9ad',
    backgroundImage: 'none',
    textEffect: 'shadow',
    decorations: [
      { id: 'dec-6', type: 'crescent', x: 50, y: 50, scale: 4, opacity: 0.05, rotation: 0, color: '#a8a9ad' }
    ]
  },
  {
    ...DEFAULT_DATA,
    id: 'template-islamic-green',
    name: 'تراثي أخضر',
    accentColor: '#2d6a4f',
    backgroundImage: 'https://www.transparenttextures.com/patterns/star-ring.png',
    backgroundOpacity: 0.12,
    decorations: [
      { id: 'dec-7', type: 'crescent', x: 15, y: 15, scale: 1.5, opacity: 0.4, rotation: 0, color: '#2d6a4f' },
      { id: 'dec-8', type: 'star-islamic', x: 85, y: 15, scale: 1.2, opacity: 0.4, rotation: 0, color: '#2d6a4f' },
      { id: 'dec-9', type: 'floral-motif', x: 50, y: 90, scale: 1.5, opacity: 0.3, rotation: 0, color: '#2d6a4f' }
    ]
  },
  {
    ...DEFAULT_DATA,
    id: 'template-floral-silver',
    name: 'فضي مزخرف',
    accentColor: '#6c757d',
    backgroundImage: 'https://www.transparenttextures.com/patterns/moroccan-flower.png',
    backgroundOpacity: 0.08,
    textEffect: 'embossed',
    decorations: [
      { id: 'dec-10', type: 'floral-motif', x: 10, y: 10, scale: 1, opacity: 0.4, rotation: 0, color: '#6c757d' },
      { id: 'dec-11', type: 'floral-motif', x: 90, y: 10, scale: 1, opacity: 0.4, rotation: 90, color: '#6c757d' },
      { id: 'dec-12', type: 'floral-motif', x: 10, y: 90, scale: 1, opacity: 0.4, rotation: 270, color: '#6c757d' },
      { id: 'dec-13', type: 'floral-motif', x: 90, y: 90, scale: 1, opacity: 0.4, rotation: 180, color: '#6c757d' }
    ]
  },
  {
    ...DEFAULT_DATA,
    id: 'template-earth',
    name: 'ترابي دافئ',
    accentColor: '#8d6e63',
    backgroundImage: 'https://www.transparenttextures.com/patterns/woven.png',
    backgroundOpacity: 0.1,
    decorations: [
      { id: 'dec-14', type: 'olive-branch', x: 20, y: 20, scale: 1.8, opacity: 0.3, rotation: -30, color: '#8d6e63' },
      { id: 'dec-15', type: 'dove', x: 80, y: 20, scale: 1.2, opacity: 0.4, rotation: 15, color: '#8d6e63' }
    ]
  }
];

export default function App() {
  const [data, setData] = useState<CardData>(DEFAULT_DATA);
  const [format, setFormat] = useState<DownloadFormat>('png');
  const [resolution, setResolution] = useState<DownloadResolution>('standard');
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadStatus, setDownloadStatus] = useState('');
  const [activeTab, setActiveTab] = useState<'info' | 'design' | 'decorations' | 'settings'>('info');
  const [templates, setTemplates] = useState<Template[]>(() => {
    const saved = localStorage.getItem('condolence_templates');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map((t: any) => ({
          ...DEFAULT_DATA,
          ...t,
          fontFamily: t.fontFamily || 'font-cairo'
        }));
      } catch (e) {
        console.error('Failed to parse templates', e);
      }
    }
    return [];
  });
  const [showTemplates, setShowTemplates] = useState(false);
  const [newTemplateName, setNewTemplateName] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [customFonts, setCustomFonts] = useState<{ id: string, name: string, family: string }[]>([]);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [selectedDecorationId, setSelectedDecorationId] = useState<string | null>(null);
  const [previewScale, setPreviewScale] = useState(0.5);

  useEffect(() => {
    const calculateScale = () => {
      const maxH = 550;
      const maxW = 450;
      const scaleH = maxH / data.cardHeight;
      const scaleW = maxW / data.cardWidth;
      setPreviewScale(Math.min(scaleH, scaleW, 1));
    };
    calculateScale();
  }, [data.cardWidth, data.cardHeight]);
  
  const cardRef = useRef<HTMLDivElement>(null);
  const captureRef = useRef<HTMLDivElement>(null);

  // Save templates to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('condolence_templates', JSON.stringify(templates));
  }, [templates]);

  const applyTemplate = (template: CardData) => {
    const { id, name, ...templateData } = template as any;
    setData({ ...templateData });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type, checked } = target;
    const val = (type === 'range' || type === 'number') ? parseFloat(value) : type === 'checkbox' ? checked : value;
    setData(prev => ({ ...prev, [name]: val }));
  };

  const handleFontUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        const fontId = `CustomFont_${Date.now()}`;
        const fontName = file.name.split('.')[0];
        
        // Create @font-face style
        const style = document.createElement('style');
        style.id = fontId;
        style.innerHTML = `
          @font-face {
            font-family: '${fontId}';
            src: url('${base64}');
          }
        `;
        document.head.appendChild(style);
        
        const newFont = { id: fontId, name: fontName, family: fontId };
        setCustomFonts(prev => [...prev, newFont]);
        setData(prev => ({ ...prev, fontFamily: fontId }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeCustomFont = (id: string) => {
    setCustomFonts(prev => prev.filter(f => f.id !== id));
    const style = document.getElementById(id);
    if (style) style.remove();
  };

  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const bgData = event.target?.result as string;
        setData(prev => ({ ...prev, backgroundImage: bgData }));
      };
      reader.readAsDataURL(file);
    }
  };

  const addDecoration = (type: string) => {
    const newDecoration: DecorationInstance = {
      id: `dec_${Date.now()}`,
      type,
      x: 50,
      y: 50,
      scale: 1,
      opacity: 0.5,
      rotation: 0,
      color: data.accentColor
    };
    setData(prev => ({ ...prev, decorations: [...prev.decorations, newDecoration] }));
  };

  const removeDecoration = (id: string) => {
    setData(prev => ({ ...prev, decorations: prev.decorations.filter(d => d.id !== id) }));
  };

  const resetDecorations = () => {
    setData(prev => ({ ...prev, decorations: [] }));
  };

  const Card = ({ 
    cardData, 
    scale = 1, 
    isInteractive = true, 
    innerRef,
    isCapture = false
  }: { 
    cardData: CardData, 
    scale?: number, 
    isInteractive?: boolean, 
    innerRef?: React.RefObject<HTMLDivElement | null>,
    isCapture?: boolean
  }) => {
    return (
      <motion.div 
        layout={!isCapture}
        ref={innerRef}
        onClick={() => isInteractive && setSelectedDecorationId(null)}
        className={`relative bg-black rounded-[40px] overflow-hidden shadow-2xl card-pattern flex flex-col items-center text-white shrink-0 ${isCapture ? '' : 'transition-all duration-300'}`}
        style={{ 
          width: `${cardData.cardWidth * scale}px`,
          height: `${cardData.cardHeight * scale}px`,
          padding: `${32 * scale}px`
        }}
      >
        {/* Decorations */}
        {cardData.decorations.map(dec => {
          const libItem = DECORATION_LIBRARY.find(l => l.id === dec.type);
          if (!libItem) return null;
          const isSelected = selectedDecorationId === dec.id;
          
          return (
            <motion.div
              key={dec.id}
              onMouseDown={(e) => {
                if (!isInteractive) return;
                e.stopPropagation();
                setSelectedDecorationId(dec.id);
                
                const startX = e.clientX;
                const startY = e.clientY;
                const initialX = dec.x;
                const initialY = dec.y;
                
                const handleMouseMove = (moveEvent: MouseEvent) => {
                  const deltaX = ((moveEvent.clientX - startX) / (innerRef?.current?.offsetWidth || 1)) * 100;
                  const deltaY = ((moveEvent.clientY - startY) / (innerRef?.current?.offsetHeight || 1)) * 100;
                  
                  updateDecoration(dec.id, { 
                    x: Math.max(0, Math.min(100, initialX + deltaX)),
                    y: Math.max(0, Math.min(100, initialY + deltaY))
                  });
                };
                
                const handleMouseUp = () => {
                  window.removeEventListener('mousemove', handleMouseMove);
                  window.removeEventListener('mouseup', handleMouseUp);
                };
                
                window.addEventListener('mousemove', handleMouseMove);
                window.addEventListener('mouseup', handleMouseUp);
              }}
              initial={isCapture ? false : { scale: 0, opacity: 0 }}
              animate={{
                scale: dec.scale * scale,
                opacity: dec.opacity,
                y: isSelected && isInteractive ? [0, -4, 0] : 0,
                filter: isSelected && isInteractive
                  ? `drop-shadow(0 0 10px ${dec.color}CC)` 
                  : `drop-shadow(0 0 0px ${dec.color}00)`
              }}
              transition={isCapture ? { duration: 0 } : { 
                y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
                scale: { type: "spring", stiffness: 300, damping: 20 }
              }}
              className={`absolute cursor-move z-10 ${isSelected && isInteractive ? 'ring-2 ring-cyan-500 ring-offset-2 ring-offset-black rounded-full' : ''}`}
              style={{ 
                left: `${dec.x}%`,
                top: `${dec.y}%`,
                rotate: `${dec.rotation}deg`,
                width: `${40 * scale}px`,
                height: `${40 * scale}px`,
                x: '-50%',
                y: '-50%'
              }}
            >
              {libItem.svg(dec.color)}
              
              {/* Rotation Handle */}
              {isSelected && isInteractive && (
                <div 
                  className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-4 bg-cyan-500 rounded-full border-2 border-white cursor-alias flex items-center justify-center shadow-lg"
                  onMouseDown={(e) => {
                    e.stopPropagation();
                    const startY = e.clientY;
                    const startRotation = dec.rotation;
                    
                    const handleMouseMove = (moveEvent: MouseEvent) => {
                      const deltaY = moveEvent.clientY - startY;
                      const newRotation = (startRotation + deltaY) % 360;
                      updateDecoration(dec.id, { rotation: newRotation });
                    };
                    
                    const handleMouseUp = () => {
                      window.removeEventListener('mousemove', handleMouseMove);
                      window.removeEventListener('mouseup', handleMouseUp);
                    };
                    
                    window.addEventListener('mousemove', handleMouseMove);
                    window.addEventListener('mouseup', handleMouseUp);
                  }}
                >
                  <RotateCcw className="w-2 h-2 text-white" />
                </div>
              )}
            </motion.div>
          );
        })}

        {/* Background Image Overlay */}
        {cardData.backgroundImage !== 'none' && (
          <div 
            className="absolute inset-0 z-0 pointer-events-none"
            style={{ 
              backgroundImage: `url(${cardData.backgroundImage})`,
              opacity: cardData.backgroundOpacity,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: cardData.backgroundEffect === 'blur' ? 'blur(8px)' : 
                      cardData.backgroundEffect === 'grayscale' ? 'grayscale(100%)' :
                      cardData.backgroundEffect === 'both' ? 'blur(8px) grayscale(100%)' : 'none'
            }}
          />
        )}

        {/* Dotted Border */}
        <div 
          className="absolute dotted-border pointer-events-none z-10" 
          style={{ 
            inset: `${16 * scale}px`, 
            borderRadius: `${32 * scale}px` 
          }} 
        />

        {/* Content */}
        <div className="z-20 w-full h-full flex flex-col items-center text-center">
          {/* 0. Top Title */}
          {cardData.showMainTitle && (
            <div className="w-full text-center mb-4">
              <h1 className="font-almarai font-bold tracking-[0.2em] uppercase opacity-80" style={{ color: cardData.accentColor, fontSize: `${12 * scale}px` }}>
                تعزية ومواساة
              </h1>
            </div>
          )}

          {/* 1. Religious Header (Top) */}
          {cardData.showReligiousHeader && (
            <div className="text-center z-10 w-full" style={{ marginBottom: cardData.basmalaSpacing * scale }}>
              <h3 className={`opacity-90 ${getFontClass(cardData.basmalaFontFamily)}`} style={{ color: cardData.basmalaColor, fontSize: `${cardData.basmalaFontSize * scale}px`, ...getFontFamilyStyle(cardData.basmalaFontFamily), ...getTextEffectStyle() }}>{cardData.basmalaText}</h3>
              <p className={`italic opacity-60 leading-relaxed max-w-[80%] mx-auto ${getFontClass(cardData.ayahFontFamily)}`} style={{ color: cardData.ayahColor, fontSize: `${cardData.ayahFontSize * scale}px`, ...getFontFamilyStyle(cardData.ayahFontFamily), ...getTextEffectStyle() }}>
                "{cardData.ayahText}"
              </p>
            </div>
          )}

          {/* 2. Opening Header */}
          {cardData.showOpeningHeader && (
            <div className="text-center z-10" style={{ marginBottom: cardData.headerSpacing * scale }}>
              <h3 className={`opacity-90 ${getFontClass(cardData.headerFontFamily)}`} style={{ color: cardData.headerColor, fontSize: `${cardData.headerFontSize * scale}px`, ...getFontFamilyStyle(cardData.headerFontFamily), ...getTextEffectStyle() }}>{cardData.headerText}</h3>
            </div>
          )}
          
          {/* 4. Sender Section */}
          {cardData.showSender && (
            <div className="text-center z-10" style={{ marginBottom: cardData.senderSpacing * scale }}>
              {cardData.showPrettadam && <p className="font-almarai opacity-60 mb-1" style={{ fontSize: `${10 * scale}px`, ...getTextEffectStyle() }}>تتقدم</p>}
              <h4 className={`font-bold ${getFontClass(cardData.senderFontFamily)}`} style={{ color: cardData.senderColor, fontSize: `${cardData.senderFontSize * scale}px`, ...getFontFamilyStyle(cardData.senderFontFamily), ...getTextEffectStyle() }}>{cardData.companyName}</h4>
              <p className="font-almarai opacity-60 mt-1" style={{ fontSize: `${10 * scale}px`, ...getTextEffectStyle() }}>
                {cardData.showDeepCondolences && (
                  <>
                    بأحر التعازي والمواساة <span className={getFontClass(cardData.extraCondolenceFontFamily)} style={{ color: cardData.extraCondolenceColor, fontSize: `${cardData.extraCondolenceFontSize * scale}px`, ...getFontFamilyStyle(cardData.extraCondolenceFontFamily), ...getTextEffectStyle() }}>{cardData.extraCondolenceText}</span> 
                  </>
                )}
                في وفاة المغفور له بإذن الله
              </p>
            </div>
          )}

          {/* 5. Deceased Section (Name) */}
          {cardData.showDeceased && (
            <div className="w-full flex flex-col items-center z-10" style={{ marginBottom: cardData.deceasedSpacing * scale }}>
              {/* Name */}
              <div className="bg-white/5 rounded-2xl py-3 px-8 border border-white/10 backdrop-blur-sm text-center">
                <h2 className={`font-bold tracking-wide ${getFontClass(cardData.deceasedFontFamily)}`} style={{ color: cardData.deceasedColor, fontSize: `${cardData.deceasedFontSize * scale}px`, ...getFontFamilyStyle(cardData.deceasedFontFamily), ...getTextEffectStyle() }}>{cardData.deceasedName}</h2>
              </div>
            </div>
          )}

          {/* 6. Message & Dua */}
          <div className="flex-1 w-full text-center z-10 flex flex-col">
            {cardData.showDua && cardData.duaText && (
              <p className={`italic opacity-90 px-8 leading-relaxed border-t border-white/5 pt-3 ${getFontClass(cardData.duaFontFamily)}`} style={{ color: cardData.duaColor, fontSize: `${cardData.duaFontSize * scale}px`, marginBottom: cardData.duaSpacing * scale, ...getFontFamilyStyle(cardData.duaFontFamily), ...getTextEffectStyle() }}>
                {cardData.duaText}
              </p>
            )}

            {cardData.showClosing && cardData.closingText && (
              <p className={`opacity-50 italic ${getFontClass(cardData.closingFontFamily)}`} style={{ color: cardData.closingColor, fontSize: `${cardData.closingFontSize * scale}px`, marginBottom: cardData.closingSpacing * scale, ...getFontFamilyStyle(cardData.closingFontFamily), ...getTextEffectStyle() }}>
                {cardData.closingText}
              </p>
            )}
          </div>

          {/* 7. Footer Section */}
          <div className="w-full mt-4 pt-4 border-t border-white/10 z-10 flex justify-between items-end">
            <div className="flex flex-col gap-2 opacity-60 font-almarai text-right" style={{ fontSize: `${9 * scale}px` }}>
              <div className="flex items-center gap-1">
                <Monitor className="w-3 h-3" />
                <span>{cardData.date}</span>
              </div>
              <div className="flex items-center gap-1">
                <Building2 className="w-3 h-3" />
                <span>{cardData.location}</span>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <div className="text-right">
                <p className="opacity-50 mb-0.5" style={{ fontSize: `${8 * scale}px`, ...getTextEffectStyle() }}>التوقيع</p>
                <p className={`font-bold ${getFontClass(cardData.footerFontFamily)}`} style={{ color: cardData.footerColor, fontSize: `${cardData.footerFontSize * scale}px`, ...getFontFamilyStyle(cardData.footerFontFamily), ...getTextEffectStyle() }}>{cardData.signature}</p>
              </div>
            </div>
          </div>

          {/* Logo (Bottom Corner) */}
          <div className="absolute bottom-4 left-4 opacity-20 z-0">
            <div 
              className="rounded-xl flex items-center justify-center font-bold"
              style={{ 
                backgroundColor: cardData.accentColor,
                width: `${40 * scale}px`,
                height: `${40 * scale}px`,
                fontSize: `${12 * scale}px`
              }}
            >
              JR
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  const updateDecoration = (id: string, updates: Partial<DecorationInstance>) => {
    setData(prev => ({
      ...prev,
      decorations: prev.decorations.map(d => d.id === id ? { ...d, ...updates } : d)
    }));
  };

  const saveTemplate = () => {
    if (!newTemplateName.trim()) return;
    
    const newTemplate: Template = {
      ...data,
      id: crypto.randomUUID(),
      templateName: newTemplateName,
      createdAt: Date.now(),
    };
    
    setTemplates(prev => [newTemplate, ...prev]);
    setNewTemplateName('');
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const loadTemplate = (template: Template) => {
    const { id, templateName, createdAt, ...cardData } = template;
    setData(cardData);
    setShowTemplates(false);
  };

  const deleteTemplate = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTemplates(prev => prev.filter(t => t.id !== id));
  };

  const handleDownload = async () => {
    if (!captureRef.current) return;
    setIsDownloading(true);
    setDownloadProgress(10);
    setDownloadStatus('جاري تحضير التصميم...');

    try {
      await new Promise(r => setTimeout(r, 400));
      setDownloadProgress(30);
      setDownloadStatus('جاري التقاط الصورة بدقة عالية...');
      
      const pixelRatio = resolution === 'high' ? 3 : 2;
      const dataUrl = await toPng(captureRef.current, {
        pixelRatio,
        cacheBust: true,
      });

      setDownloadProgress(70);
      setDownloadStatus('جاري معالجة الملف النهائي...');
      await new Promise(r => setTimeout(r, 300));

      if (format === 'png') {
        setDownloadStatus('جاري الحفظ...');
        const link = document.createElement('a');
        link.download = `condolence-card-${data.deceasedName}.png`;
        link.href = dataUrl;
        link.click();
      } else if (format === 'pdf') {
        setDownloadStatus('جاري إنشاء ملف PDF...');
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'px',
          format: [data.cardWidth * pixelRatio, data.cardHeight * pixelRatio]
        });
        
        pdf.addImage(dataUrl, 'PNG', 0, 0, data.cardWidth * pixelRatio, data.cardHeight * pixelRatio);
        pdf.save(`condolence-card-${data.deceasedName}.pdf`);
      }
      
      setDownloadProgress(100);
      setDownloadStatus('تم التحميل بنجاح!');
      await new Promise(r => setTimeout(r, 500));
    } catch (err) {
      console.error('Download failed:', err);
      setDownloadStatus('فشل التحميل، يرجى المحاولة مرة أخرى');
      await new Promise(r => setTimeout(r, 2000));
    } finally {
      setIsDownloading(false);
      setDownloadProgress(0);
      setDownloadStatus('');
    }
  };

  const handleShare = async () => {
    if (!captureRef.current) return;
    setIsDownloading(true);
    setDownloadProgress(20);
    setDownloadStatus('جاري تحضير الصورة للمشاركة...');
    
    try {
      const pixelRatio = 2;
      const dataUrl = await toPng(captureRef.current, {
        pixelRatio,
        cacheBust: true,
      });

      setDownloadProgress(50);
      setDownloadStatus('جاري معالجة البيانات...');

      // Convert dataUrl to Blob
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], `condolence-card-${data.deceasedName}.png`, { type: 'image/png' });

      setDownloadProgress(80);
      setDownloadStatus('فتح نافذة المشاركة...');

      // Try Web Share API first
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'بطاقة تعزية',
          text: `تعزية ومواساة في وفاة المغفور له بإذن الله ${data.deceasedName}`,
        });
      } 
      // Fallback 1: Try to copy image to clipboard
      else if (navigator.clipboard && navigator.clipboard.write) {
        try {
          await navigator.clipboard.write([
            new ClipboardItem({
              [blob.type]: blob
            })
          ]);
          alert('تم نسخ الصورة إلى الحافظة. يمكنك الآن لصقها في أي تطبيق.');
        } catch (clipboardErr) {
          console.error('Clipboard copy failed:', clipboardErr);
          // Fallback 2: Just download
          const link = document.createElement('a');
          link.download = `condolence-card-${data.deceasedName}.png`;
          link.href = dataUrl;
          link.click();
          alert('تم تحميل الصورة للمشاركة. يمكنك الآن إرسالها عبر تطبيقات التواصل.');
        }
      }
      // Fallback 2: Just download
      else {
        const link = document.createElement('a');
        link.download = `condolence-card-${data.deceasedName}.png`;
        link.href = dataUrl;
        link.click();
        alert('تم تحميل الصورة للمشاركة. يمكنك الآن إرسالها عبر تطبيقات التواصل.');
      }
      
      setDownloadProgress(100);
      setDownloadStatus('تمت العملية بنجاح!');
      await new Promise(r => setTimeout(r, 500));
    } catch (err: any) {
      // Handle user cancellation gracefully
      const isCanceled = err.name === 'AbortError' || 
                         err.name === 'NotAllowedError' || 
                         err.message?.toLowerCase().includes('cancel') ||
                         err.message?.toLowerCase().includes('abort');
      
      if (isCanceled) {
        console.log('Share operation was canceled or not allowed:', err);
        return;
      }
      
      console.error('Share failed:', err);
      setDownloadStatus('فشلت عملية المشاركة');
      await new Promise(r => setTimeout(r, 2000));
    } finally {
      setIsDownloading(false);
      setDownloadProgress(0);
      setDownloadStatus('');
    }
  };

  const handlePrint = () => {
    if (!captureRef.current) return;
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    toPng(captureRef.current, { pixelRatio: 2 }).then((dataUrl) => {
      printWindow.document.write(`
        <html>
          <head>
            <title>طباعة بطاقة التعزية</title>
            <style>
              body { margin: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #fff; }
              img { max-width: 100%; height: auto; }
              @media print {
                body { margin: 0; }
                img { width: 100%; height: auto; }
              }
            </style>
          </head>
          <body>
            <img src="${dataUrl}" onload="window.print(); window.close();" />
          </body>
        </html>
      `);
      printWindow.document.close();
    });
  };

  const getFontFamilyStyle = (fontFamily?: string) => {
    const family = fontFamily || data.fontFamily;
    if (family.startsWith('CustomFont_')) {
      return { fontFamily: `'${family}', sans-serif` };
    }
    return {};
  };

  const getFontClass = (fontFamily?: string) => {
    const family = fontFamily || data.fontFamily;
    if (family.startsWith('CustomFont_')) return '';
    return family;
  };

  const VisibilityToggle = ({ label, checked, onChange }: { label: string, checked: boolean, onChange: (val: boolean) => void }) => (
    <label className="flex items-center justify-between p-3 bg-zinc-50 rounded-xl border border-zinc-100 cursor-pointer hover:bg-zinc-100 transition-colors">
      <span className="text-xs font-medium text-zinc-700">{label}</span>
      <div 
        onClick={(e) => {
          e.preventDefault();
          onChange(!checked);
        }}
        className={`w-10 h-5 rounded-full transition-colors relative ${checked ? 'bg-cyan-500' : 'bg-zinc-300'}`}
      >
        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${checked ? 'right-1' : 'right-6'}`} />
      </div>
    </label>
  );

  const FontControls = ({ section, label, showSpacing = false }: { section: string, label: string, showSpacing?: boolean }) => {
    const sizeKey = `${section}FontSize` as keyof CardData;
    const familyKey = `${section}FontFamily` as keyof CardData;
    const colorKey = `${section}Color` as keyof CardData;
    const spacingKey = `${section}Spacing` as keyof CardData;

    return (
      <div className="flex flex-col gap-2 mt-1 bg-zinc-50 p-2 rounded-md border border-zinc-100">
        <div className="flex gap-2 items-center">
          <div className="flex-1">
            <label className="block text-[9px] text-zinc-400 mb-0.5">الخط</label>
            <select 
              name={familyKey}
              value={data[familyKey] as string}
              onChange={handleInputChange}
              className="w-full px-1 py-0.5 text-[10px] rounded border border-zinc-200 bg-white"
            >
              {customFonts.map(font => (
                <option key={font.id} value={font.family}>{font.name} (مخصص)</option>
              ))}
              <option value="font-cairo">Cairo (عادي)</option>
              <option value="font-amiri">Amiri (كلاسيكي)</option>
              <option value="font-almarai">Almarai (عصري)</option>
              <option value="font-reem">Reem Kufi (كوفي)</option>
              <option value="font-ruqaa">Aref Ruqaa (رقعة)</option>
              <option value="font-changa">Changa (هندسي)</option>
              <option value="font-lalezar">Lalezar (عريض)</option>
              <option value="font-scheherazade">Scheherazade (نسخ)</option>
              <option value="font-harmattan">Harmattan (بسيط)</option>
              <option value="font-lateef">Lateef (رقيق)</option>
              <option value="font-lemonada">Lemonada (زخرفي)</option>
              <option value="font-tajawal">Tajawal (نظيف)</option>
            </select>
          </div>
          <div className="w-16">
            <label className="block text-[9px] text-zinc-400 mb-0.5">الحجم</label>
            <input 
              type="number" 
              name={sizeKey}
              value={data[sizeKey] as number}
              onChange={handleInputChange}
              className="w-full px-1 py-0.5 text-[10px] rounded border border-zinc-200 bg-white"
            />
          </div>
        </div>
        
        {showSpacing && (
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center">
              <label className="text-[9px] text-zinc-400">المسافة السفلية</label>
              <span className="text-[9px] text-zinc-500">{data[spacingKey] as number}px</span>
            </div>
            <input 
              type="range" 
              name={spacingKey}
              min="0" 
              max="100" 
              value={data[spacingKey] as number}
              onChange={handleInputChange}
              className="w-full h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
          </div>
        )}

        <div className="flex items-center justify-between">
          <label className="text-[9px] text-zinc-400">اللون</label>
          <div className="flex items-center gap-2">
            <input 
              type="text" 
              name={colorKey}
              value={data[colorKey] as string}
              onChange={handleInputChange}
              className="text-[9px] w-16 px-1 py-0.5 rounded border border-zinc-200 bg-white uppercase"
            />
            <input 
              type="color" 
              name={colorKey}
              value={data[colorKey] as string}
              onChange={handleInputChange}
              className="w-5 h-5 rounded cursor-pointer border-none p-0"
            />
          </div>
        </div>
      </div>
    );
  };

  const getTextEffectStyle = () => {
    const { textEffect, textEffectColor, textEffectIntensity, textEffectBlur, textEffectOffsetX, textEffectOffsetY, accentColor } = data;
    const color = textEffectColor || '#000000';
    const intensity = textEffectIntensity || 2;
    const blur = textEffectBlur || 4;
    const ox = textEffectOffsetX || 2;
    const oy = textEffectOffsetY || 2;

    switch (textEffect) {
      case 'shadow':
        return { textShadow: `${ox}px ${oy}px ${blur}px ${color}` };
      case 'glow':
        return { textShadow: `0 0 ${blur}px ${color}, 0 0 ${blur/2}px ${color}` };
      case 'outline':
        return { 
          textShadow: `
            -${intensity}px -${intensity}px 0 ${color}, 
             0px -${intensity}px 0 ${color},
             ${intensity}px -${intensity}px 0 ${color}, 
             -${intensity}px 0px 0 ${color},
             ${intensity}px 0px 0 ${color},
            -${intensity}px ${intensity}px 0 ${color}, 
             0px ${intensity}px 0 ${color},
             ${intensity}px ${intensity}px 0 ${color}` 
        };
      case 'embossed':
        return { 
          textShadow: `-${intensity/2}px -${intensity/2}px ${intensity/2}px rgba(255,255,255,0.5), ${intensity/2}px ${intensity/2}px ${intensity/2}px rgba(0,0,0,0.5)` 
        };
      case 'neon':
        const neonColor = color === '#000000' ? accentColor : color;
        return {
          textShadow: `0 0 ${intensity/2}px #fff, 0 0 ${intensity}px ${neonColor}, 0 0 ${intensity*2}px ${neonColor}, 0 0 ${intensity*3}px ${neonColor}`
        };
      case '3d':
        let shadow = '';
        for (let i = 1; i <= intensity; i++) {
          shadow += `${i}px ${i}px 0 ${color}${i === Math.floor(intensity) ? '' : ', '}`;
        }
        return { textShadow: shadow };
      case 'glass':
        return {
          color: 'rgba(255, 255, 255, 0.9)',
          textShadow: `0 0 ${blur}px rgba(255, 255, 255, 0.5)`,
          backdropFilter: `blur(${blur/2}px)`
        };
      default:
        return {};
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 items-start justify-center" dir="rtl">
      {isDownloading && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-white"
        >
          <div className="w-full max-w-md bg-zinc-900 rounded-3xl p-8 border border-white/10 shadow-2xl flex flex-col items-center text-center">
            <div className="relative w-20 h-20 mb-6">
              <Loader2 className="w-20 h-20 text-cyan-500 animate-spin opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold font-mono">{downloadProgress}%</span>
              </div>
            </div>
            
            <h3 className="text-xl font-bold mb-2 font-almarai">{downloadStatus}</h3>
            <p className="text-zinc-400 text-sm mb-8 font-almarai">يرجى الانتظار قليلاً، نقوم بمعالجة طلبك بأعلى جودة...</p>
            
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${downloadProgress}%` }}
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
              />
            </div>
          </div>
        </motion.div>
      )}
      
      {/* Settings Panel */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full lg:w-96 bg-white rounded-2xl shadow-xl p-6 border border-zinc-200 sticky top-12"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2 text-zinc-800">
            <Building2 className="w-6 h-6 text-cyan-600" />
            تخصيص البطاقة
          </h2>
          <button 
            onClick={() => setShowTemplates(!showTemplates)}
            className={`p-2 rounded-lg transition-colors ${showTemplates ? 'bg-cyan-100 text-cyan-700' : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'}`}
            title="القوالب المحفوظة"
          >
            <FolderOpen className="w-5 h-5" />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {showTemplates ? (
            <motion.div
              key="templates"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 min-h-[400px]"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-zinc-500">القوالب المحفوظة ({templates.length})</span>
                <button onClick={() => setShowTemplates(false)} className="text-xs text-cyan-600 hover:underline">العودة للتعديل</button>
              </div>
              
              {templates.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-zinc-400">
                  <FolderOpen className="w-12 h-12 mb-2 opacity-20" />
                  <p className="text-sm">لا توجد قوالب محفوظة بعد</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
                  {templates.map(template => (
                    <div 
                      key={template.id}
                      onClick={() => loadTemplate(template)}
                      className="group flex items-center justify-between p-3 bg-zinc-50 border border-zinc-200 rounded-xl cursor-pointer hover:border-cyan-300 hover:bg-cyan-50 transition-all"
                    >
                      <div className="flex flex-col">
                        <span className="font-bold text-zinc-800">{template.templateName}</span>
                        <span className="text-[10px] text-zinc-400">{new Date(template.createdAt).toLocaleDateString('ar-EG')}</span>
                      </div>
                      <button 
                        onClick={(e) => deleteTemplate(template.id, e)}
                        className="p-2 text-zinc-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="editor"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Tab Bar */}
              <div className="flex items-center gap-1 p-1 bg-zinc-100 rounded-xl mb-2">
                {[
                  { id: 'info', name: 'المحتوى', icon: Type },
                  { id: 'design', name: 'التصميم', icon: Palette },
                  { id: 'decorations', name: 'الزخارف', icon: Sparkles },
                  { id: 'settings', name: 'الإعدادات', icon: Settings },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-lg transition-all ${activeTab === tab.id ? 'bg-white shadow-sm text-cyan-600' : 'text-zinc-500 hover:text-zinc-700'}`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span className="text-[10px] font-bold">{tab.name}</span>
                  </button>
                ))}
              </div>

              <div className="min-h-[400px]">
                {activeTab === 'info' && (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-bold text-zinc-700 mb-1">نص الافتتاحية</label>
                      <input
                        type="text"
                        name="headerText"
                        value={data.headerText}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-cyan-500 outline-none transition-all text-sm"
                      />
                      <FontControls section="header" label="الافتتاحية" showSpacing={true} />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-700 mb-1">اسم الجهة المعزية</label>
                      <input
                        type="text"
                        name="companyName"
                        value={data.companyName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-cyan-500 outline-none transition-all text-sm"
                      />
                      <FontControls section="sender" label="المرسل" showSpacing={true} />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-700 mb-1">اسم المتوفى</label>
                      <input
                        type="text"
                        name="deceasedName"
                        value={data.deceasedName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-cyan-500 outline-none transition-all text-sm"
                      />
                      <FontControls section="deceased" label="اسم الفقيد" showSpacing={true} />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-700 mb-1">نص إضافي بعد "والمواساة"</label>
                      <input
                        type="text"
                        name="extraCondolenceText"
                        value={data.extraCondolenceText}
                        onChange={handleInputChange}
                        placeholder="مثال: لأسرة الفقيد"
                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-cyan-500 outline-none transition-all text-sm"
                      />
                      <FontControls section="extraCondolence" label="النص الإضافي" />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-700 mb-1">الدعاء</label>
                      <textarea
                        name="duaText"
                        value={data.duaText}
                        onChange={handleInputChange}
                        rows={2}
                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-cyan-500 outline-none transition-all resize-none text-sm"
                      />
                      <FontControls section="dua" label="الدعاء" showSpacing={true} />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-700 mb-1">الخاتمة</label>
                      <input
                        type="text"
                        name="closingText"
                        value={data.closingText}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-cyan-500 outline-none transition-all text-sm"
                      />
                      <FontControls section="closing" label="الخاتمة" showSpacing={true} />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-zinc-700 mb-1">التاريخ</label>
                        <input
                          type="text"
                          name="date"
                          value={data.date}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-cyan-500 outline-none transition-all text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-zinc-700 mb-1">المكان</label>
                        <input
                          type="text"
                          name="location"
                          value={data.location}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-cyan-500 outline-none transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-zinc-700 mb-1">التوقيع</label>
                      <input
                        type="text"
                        name="signature"
                        value={data.signature}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-cyan-500 outline-none transition-all text-sm"
                      />
                    </div>
                  </motion.div>
                )}

                {activeTab === 'design' && (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <div className="space-y-3">
                      <label className="block text-xs font-bold text-zinc-700">أبعاد التصميم</label>
                      <div className="grid grid-cols-2 gap-2">
                        {ASPECT_RATIOS.map(ratio => (
                          <button
                            key={ratio.id}
                            onClick={() => setData(prev => ({ ...prev, cardWidth: ratio.width, cardHeight: ratio.height }))}
                            className={`flex items-center gap-2 p-2 rounded-xl border transition-all ${data.cardWidth === ratio.width && data.cardHeight === ratio.height ? 'border-cyan-500 bg-cyan-50 text-cyan-700' : 'border-zinc-200 hover:border-zinc-300 text-zinc-600'}`}
                          >
                            <ratio.icon className="w-3 h-3" />
                            <span className="text-[10px] font-bold">{ratio.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="block text-xs font-bold text-zinc-700">الألوان والخطوط</label>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] text-zinc-500 mb-1">الخط الرئيسي</label>
                          <select 
                            name="fontFamily"
                            value={data.fontFamily}
                            onChange={handleInputChange}
                            className="w-full px-2 py-1.5 rounded-lg border border-zinc-300 outline-none text-xs"
                          >
                            {customFonts.map(font => (
                              <option key={font.id} value={font.family}>{font.name}</option>
                            ))}
                            <option value="font-cairo">Cairo</option>
                            <option value="font-amiri">Amiri</option>
                            <option value="font-almarai">Almarai</option>
                            <option value="font-reem">Reem Kufi</option>
                            <option value="font-ruqaa">Ruqaa</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] text-zinc-500 mb-1">تأثير النص</label>
                          <select 
                            name="textEffect"
                            value={data.textEffect}
                            onChange={handleInputChange}
                            className="w-full px-2 py-1.5 rounded-lg border border-zinc-300 outline-none text-xs"
                          >
                            {TEXT_EFFECTS.map(effect => (
                              <option key={effect.id} value={effect.id}>{effect.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <AnimatePresence>
                        {data.textEffect !== 'none' && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="space-y-3 overflow-hidden"
                          >
                            <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-200 space-y-3">
                              <div className="flex items-center justify-between">
                                <label className="text-[10px] font-bold text-zinc-600">إعدادات التأثير</label>
                                <div className="flex items-center gap-2">
                                  <input 
                                    type="color" 
                                    name="textEffectColor"
                                    value={data.textEffectColor}
                                    onChange={handleInputChange}
                                    className="w-4 h-4 rounded cursor-pointer border-none p-0"
                                  />
                                  <span className="text-[9px] text-zinc-400 uppercase">{data.textEffectColor}</span>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-3">
                                {(data.textEffect === 'outline' || data.textEffect === 'embossed' || data.textEffect === 'neon' || data.textEffect === '3d') && (
                                  <div>
                                    <label className="block text-[9px] text-zinc-400 mb-1">الشدة ({data.textEffectIntensity})</label>
                                    <input 
                                      type="range" 
                                      name="textEffectIntensity"
                                      min="1" 
                                      max="20" 
                                      value={data.textEffectIntensity}
                                      onChange={handleInputChange}
                                      className="w-full h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                                    />
                                  </div>
                                )}
                                {(data.textEffect === 'shadow' || data.textEffect === 'glow' || data.textEffect === 'glass') && (
                                  <div>
                                    <label className="block text-[9px] text-zinc-400 mb-1">التغبيش ({data.textEffectBlur})</label>
                                    <input 
                                      type="range" 
                                      name="textEffectBlur"
                                      min="0" 
                                      max="30" 
                                      value={data.textEffectBlur}
                                      onChange={handleInputChange}
                                      className="w-full h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                                    />
                                  </div>
                                )}
                                {data.textEffect === 'shadow' && (
                                  <>
                                    <div>
                                      <label className="block text-[9px] text-zinc-400 mb-1">الإزاحة X ({data.textEffectOffsetX})</label>
                                      <input 
                                        type="range" 
                                        name="textEffectOffsetX"
                                        min="-20" 
                                        max="20" 
                                        value={data.textEffectOffsetX}
                                        onChange={handleInputChange}
                                        className="w-full h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-[9px] text-zinc-400 mb-1">الإزاحة Y ({data.textEffectOffsetY})</label>
                                      <input 
                                        type="range" 
                                        name="textEffectOffsetY"
                                        min="-20" 
                                        max="20" 
                                        value={data.textEffectOffsetY}
                                        onChange={handleInputChange}
                                        className="w-full h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                                      />
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="flex items-center gap-3 p-2 rounded-lg border border-zinc-200">
                        <div className="flex-1">
                          <label className="block text-[10px] text-zinc-500 mb-1">اللون الأساسي</label>
                          <input
                            type="text"
                            value={data.accentColor}
                            onChange={(e) => setData(prev => ({ ...prev, accentColor: e.target.value }))}
                            className="w-full text-xs outline-none"
                          />
                        </div>
                        <input
                          type="color"
                          value={data.accentColor}
                          onChange={(e) => setData(prev => ({ ...prev, accentColor: e.target.value }))}
                          className="w-8 h-8 rounded-md cursor-pointer border-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="block text-xs font-bold text-zinc-700">الخلفية</label>
                        <button 
                          onClick={() => setData(prev => ({ ...prev, backgroundImage: 'none' }))}
                          className="text-[10px] text-zinc-400 hover:text-cyan-600"
                        >
                          إعادة تعيين
                        </button>
                      </div>
                      <div className="grid grid-cols-5 gap-2">
                        {PRESET_BACKGROUNDS.slice(0, 5).map(bg => (
                          <button
                            key={bg.id}
                            onClick={() => setData(prev => ({ ...prev, backgroundImage: bg.url }))}
                            className={`aspect-square rounded-md border-2 overflow-hidden ${data.backgroundImage === bg.url ? 'border-cyan-500' : 'border-zinc-200'}`}
                          >
                            <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${bg.url})` }} />
                          </button>
                        ))}
                        <label className="aspect-square rounded-md border-2 border-dashed border-zinc-300 flex flex-col items-center justify-center cursor-pointer hover:border-cyan-500 hover:bg-cyan-50 transition-all">
                          <Upload className="w-4 h-4 text-zinc-400" />
                          <span className="text-[8px] text-zinc-500 mt-1">رفع صورة</span>
                          <input type="file" accept="image/*" className="hidden" onChange={handleBackgroundUpload} />
                        </label>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] text-zinc-500 mb-1">الشفافية</label>
                          <input type="range" min="0" max="1" step="0.1" value={data.backgroundOpacity} onChange={(e) => setData(prev => ({ ...prev, backgroundOpacity: parseFloat(e.target.value) }))} className="w-full" />
                        </div>
                        <div>
                          <label className="block text-[10px] text-zinc-500 mb-1">التأثير</label>
                          <select value={data.backgroundEffect} onChange={(e) => setData(prev => ({ ...prev, backgroundEffect: e.target.value as any }))} className="w-full px-2 py-1 rounded border text-[10px]">
                            {BACKGROUND_EFFECTS.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="block text-xs font-bold text-zinc-700">إعدادات التصدير</label>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex bg-zinc-100 p-1 rounded-lg">
                          {['png', 'pdf'].map(f => (
                            <button key={f} onClick={() => setFormat(f as any)} className={`flex-1 py-1 text-[10px] rounded ${format === f ? 'bg-white shadow-sm' : ''}`}>{f.toUpperCase()}</button>
                          ))}
                        </div>
                        <div className="flex bg-zinc-100 p-1 rounded-lg">
                          {[
                            { id: 'standard', name: 'عادية' },
                            { id: 'high', name: 'عالية' }
                          ].map(r => (
                            <button key={r.id} onClick={() => setResolution(r.id as any)} className={`flex-1 py-1 text-[10px] rounded ${resolution === r.id ? 'bg-white shadow-sm' : ''}`}>{r.name}</button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'decorations' && (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="block text-xs font-bold text-zinc-700">مكتبة الزخارف</label>
                        <button onClick={resetDecorations} className="text-[10px] text-red-500">حذف الكل</button>
                      </div>
                      <div className="grid grid-cols-5 gap-2">
                        {DECORATION_LIBRARY.map(dec => (
                          <button
                            key={dec.id}
                            onClick={() => addDecoration(dec.id)}
                            className="aspect-square rounded-lg border border-zinc-200 hover:border-cyan-500 p-2 flex items-center justify-center"
                          >
                            <div className="w-full h-full text-zinc-400">{dec.svg('currentColor')}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                      {data.decorations.map(dec => (
                        <div key={dec.id} className="p-3 bg-zinc-50 rounded-xl border border-zinc-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-zinc-600">{DECORATION_LIBRARY.find(l => l.id === dec.type)?.name}</span>
                            <button onClick={() => removeDecoration(dec.id)} className="text-red-500"><Trash2 className="w-3 h-3" /></button>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input type="range" min="0" max="100" value={dec.x} onChange={(e) => updateDecoration(dec.id, { x: parseInt(e.target.value) })} className="w-full" />
                            <input type="range" min="0" max="100" value={dec.y} onChange={(e) => updateDecoration(dec.id, { y: parseInt(e.target.value) })} className="w-full" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'settings' && (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <div className="space-y-3">
                      <label className="block text-xs font-bold text-zinc-700">إدارة الخطوط</label>
                      <div className="space-y-2">
                        <label className="flex items-center justify-center gap-2 w-full p-2 rounded-lg border-2 border-dashed border-zinc-300 cursor-pointer hover:border-cyan-500 hover:bg-cyan-50 transition-all">
                          <Upload className="w-4 h-4 text-zinc-400" />
                          <span className="text-xs text-zinc-600">رفع خط مخصص (TTF/OTF)</span>
                          <input type="file" accept=".ttf,.otf" className="hidden" onChange={handleFontUpload} />
                        </label>
                        
                        {customFonts.length > 0 && (
                          <div className="grid grid-cols-1 gap-2">
                            {customFonts.map(font => (
                              <div key={font.id} className="flex items-center justify-between p-2 bg-zinc-50 rounded-lg border border-zinc-200">
                                <span className="text-xs font-medium" style={{ fontFamily: font.family }}>{font.name}</span>
                                <button 
                                  onClick={() => setCustomFonts(prev => prev.filter(f => f.id !== font.id))}
                                  className="p-1 text-red-500 hover:bg-red-50 rounded"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="block text-xs font-bold text-zinc-700">القوالب الجاهزة</label>
                      <div className="grid grid-cols-2 gap-2">
                        {PRESET_TEMPLATES.map(template => (
                          <button
                            key={template.id}
                            onClick={() => applyTemplate(template)}
                            className="group relative aspect-video rounded-lg overflow-hidden border border-zinc-200 hover:border-cyan-500 transition-all"
                          >
                            <div 
                              className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                              style={{ backgroundImage: `url(${template.backgroundImage})` }}
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <span className="text-[10px] text-white font-bold">{template.name}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-zinc-100">
                      <label className="block text-xs font-bold text-zinc-700">إظهار/إخفاء العناصر</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { key: 'showReligiousHeader', label: 'البسملة والآية' },
                          { key: 'showOpeningHeader', label: 'المقدمة' },
                          { key: 'showSender', label: 'جهة التعزية' },
                          { key: 'showDeceased', label: 'اسم المتوفى' },
                          { key: 'showDua', label: 'الدعاء' },
                          { key: 'showClosing', label: 'الخاتمة' },
                        ].map(item => (
                          <label key={item.key} className="flex items-center justify-between p-2 bg-zinc-50 rounded-lg cursor-pointer hover:bg-zinc-100">
                            <span className="text-[10px] text-zinc-700">{item.label}</span>
                            <input 
                              type="checkbox" 
                              checked={data[item.key as keyof CardData] as boolean}
                              onChange={() => setData(prev => ({ ...prev, [item.key]: !prev[item.key as keyof CardData] }))}
                              className="w-3 h-3 accent-cyan-600"
                            />
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-zinc-100">
                      <label className="block text-xs font-bold text-zinc-700">حفظ كقالب جديد</label>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder="اسم القالب..."
                          value={newTemplateName}
                          onChange={(e) => setNewTemplateName(e.target.value)}
                          className="flex-1 px-3 py-2 text-xs rounded-lg border border-zinc-300 outline-none"
                        />
                        <button 
                          onClick={saveTemplate}
                          disabled={!newTemplateName.trim()}
                          className="px-3 py-2 bg-cyan-600 text-white rounded-lg text-xs font-bold disabled:opacity-50"
                        >
                          حفظ
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-zinc-100">
                      <label className="block text-xs font-bold text-zinc-700">النماذج الجاهزة</label>
                      <div className="grid grid-cols-2 gap-2">
                        {PRESET_TEMPLATES.map(template => (
                          <button
                            key={template.id}
                            onClick={() => setData(template)}
                            className="p-2 border border-zinc-200 rounded-lg text-[10px] hover:border-cyan-500 hover:bg-cyan-50 transition-all"
                          >
                            {template.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 pt-6 border-t border-zinc-100 flex flex-wrap gap-3">
          <button 
            onClick={handleDownload}
            disabled={isDownloading}
            className={`flex-1 flex items-center justify-center gap-2 bg-zinc-900 text-white py-2.5 rounded-xl font-semibold hover:bg-zinc-800 transition-colors shadow-lg shadow-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <Download className="w-4 h-4" />
            <span>تحميل</span>
          </button>
          <button 
            onClick={handlePrint}
            disabled={isDownloading}
            className="flex-1 flex items-center justify-center gap-2 bg-zinc-100 text-zinc-800 py-2.5 rounded-xl font-semibold hover:bg-zinc-200 transition-colors border border-zinc-200 disabled:opacity-50"
          >
            <Printer className="w-4 h-4" />
            <span>طباعة</span>
          </button>
          <button 
            onClick={handleShare}
            disabled={isDownloading}
            className="p-2.5 bg-zinc-100 text-zinc-600 rounded-xl hover:bg-zinc-200 transition-colors disabled:opacity-50"
            title="مشاركة"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </motion.div>

      {/* Preview Area */}
      <div className="flex-1 flex flex-col items-center">
        <div className="mb-4 w-full flex justify-between items-center px-4">
          <div className="text-zinc-400 text-sm flex items-center gap-2">
            <Quote className="w-4 h-4" />
            معاينة التصميم النهائي
          </div>
          <button 
            onClick={() => setIsFullScreen(true)}
            className="flex items-center gap-2 text-xs font-bold text-cyan-600 hover:text-cyan-700 bg-cyan-50 px-3 py-1.5 rounded-full transition-colors"
          >
            <Maximize2 className="w-3 h-3" />
            عرض كامل
          </button>
        </div>
        
        <div className="w-full h-[650px] bg-zinc-50 rounded-[40px] border border-zinc-200 overflow-hidden relative group shadow-inner">
          <TransformWrapper
            initialScale={1}
            centerOnInit={true}
            minScale={0.2}
            maxScale={4}
          >
            <TransformComponent 
              wrapperClassName="!w-full !h-full cursor-grab active:cursor-grabbing" 
              contentClassName="!w-full !h-full flex items-center justify-center p-12"
            >
              <Card 
                cardData={data} 
                scale={previewScale} 
                innerRef={cardRef} 
                isInteractive={true} 
              />
            </TransformComponent>
          </TransformWrapper>
        </div>
      </div>

      {/* Full Screen Modal */}
      {/* Hidden Capture Card */}
      <div className="fixed -left-[9999px] -top-[9999px]">
        <Card cardData={data} innerRef={captureRef} isCapture={true} isInteractive={false} />
      </div>

      <AnimatePresence>
        {isFullScreen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-zinc-900/95 backdrop-blur-md flex flex-col items-center justify-center p-4 overflow-y-auto"
          >
            <div className="absolute top-8 right-8 flex gap-4">
              <button 
                onClick={handleShare}
                disabled={isDownloading}
                className="p-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-colors disabled:opacity-50"
                title="مشاركة"
              >
                <Share2 className="w-6 h-6" />
              </button>
              <button 
                onClick={handleDownload}
                disabled={isDownloading}
                className="p-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-colors disabled:opacity-50"
                title="تحميل"
              >
                <Download className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setIsFullScreen(false)}
                className="p-3 bg-white/10 text-white rounded-full hover:bg-white/20 transition-colors"
                title="إغلاق"
              >
                <Plus className="w-6 h-6 rotate-45" />
              </button>
            </div>
            
            <div className="mt-20 flex items-center justify-center">
              <Card cardData={data} isInteractive={false} scale={0.7} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
