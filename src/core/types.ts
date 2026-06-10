// Legacy types — most functionality moved to PresentationEngine.tsx
// Kept for any remaining imports

export type ThemeName = 'dark' | 'light' | 'cyber' | 'academic' | 'ocean' | 'sunset' | 'rose' | 'forest' | 'midnight' | 'mono';

export interface ThemeConfig {
  name: ThemeName;
  label: string;
  color: string;
}

export const THEMES: ThemeConfig[] = [
  { name: 'dark', label: 'داكن', color: '#6366f1' },
  { name: 'light', label: 'فاتح', color: '#2563eb' },
  { name: 'cyber', label: 'سايبر', color: '#00ff88' },
  { name: 'academic', label: 'أكاديمي', color: '#f59e0b' },
  { name: 'ocean', label: 'محيط', color: '#0ea5e9' },
  { name: 'sunset', label: 'غروب', color: '#f97316' },
  { name: 'rose', label: 'وردي', color: '#f43f5e' },
  { name: 'forest', label: 'غابة', color: '#10b981' },
  { name: 'midnight', label: 'منتصف الليل', color: '#7c3aed' },
  { name: 'mono', label: 'أحادي', color: '#a1a1aa' },
];

export interface SectionInfo {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  slideRange: [number, number];
  presenterCount: number;
}

export interface SlideData {
  id: string;
  index: number;
  sectionId: string;
  presenterName: string;
  title: string;
  subtitle?: string;
  type: 'cover' | 'content' | 'section-transition' | 'interactive' | 'conclusion';
  transition: 'fade' | 'slide-right' | 'slide-left' | 'slide-up' | 'zoom' | 'flip';
}

export const SECTIONS: SectionInfo[] = [
  { id: 'introduction', title: 'المقدمة', subtitle: 'تعريف المشروع وأهدافه', icon: 'Presentation', slideRange: [0, 5], presenterCount: 5 },
  { id: 'mechanical', title: 'الأجزاء الميكانيكية', subtitle: 'الهيكل والمحاور والمغزل', icon: 'Cog', slideRange: [6, 16], presenterCount: 5 },
  { id: 'electronics', title: 'الأجزاء الإلكترونية', subtitle: 'لوحة التحكم والقدرة', icon: 'Cpu', slideRange: [17, 21], presenterCount: 2 },
  { id: 'design', title: 'التصميم', subtitle: 'TinkerCAD و KiCad', icon: 'PenTool', slideRange: [22, 28], presenterCount: 3 },
  { id: 'preparation', title: 'التجهيز', subtitle: 'من Gerber إلى G-Code', icon: 'FileCode', slideRange: [29, 39], presenterCount: 5 },
  { id: 'operation', title: 'التشغيل', subtitle: 'تشغيل الماكينة وضبطها', icon: 'Play', slideRange: [40, 50], presenterCount: 5 },
  { id: 'troubleshooting', title: 'الأعطال', subtitle: 'التشخيص والحلول', icon: 'AlertTriangle', slideRange: [51, 61], presenterCount: 5 },
  { id: 'conclusion', title: 'الخاتمة', subtitle: 'خطة التطوير المستقبلي', icon: 'Trophy', slideRange: [62, 65], presenterCount: 1 },
];
