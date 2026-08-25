import { useState, useMemo } from 'react'

// ─── Types ───────────────────────────────────────────────────────────────────

type Screen = 'home' | 'courses' | 'progress' | 'stats' | 'profile'

interface Course {
  id: string
  title: string
  category: string
  modules: number
  duration: string
  hours: number
  rating: number
  reviews: number
  progress: number
  isEnrolled: boolean
  gradient: string
  popular?: boolean
  featured?: boolean
  expiryDays?: number
}

// ─── Initial Mock Data ────────────────────────────────────────────────────────

const INITIAL_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Quản trị Chiến lược trong Doanh nghiệp Hiện đại',
    category: 'Chuyên môn',
    modules: 7,
    duration: '2 giờ 30 phút',
    hours: 2.5,
    rating: 4.9,
    reviews: 312,
    progress: 65,
    isEnrolled: true,
    gradient: 'linear-gradient(135deg, #1D4ED8, #0052CC)',
  },
  {
    id: 'c2',
    title: 'Kỹ năng Quản lý Đội nhóm Hiệu quả',
    category: 'Kỹ năng mềm',
    modules: 6,
    duration: '4 giờ 15 phút',
    hours: 4.25,
    rating: 4.8,
    reviews: 243,
    progress: 0,
    isEnrolled: false,
    popular: true,
    gradient: 'linear-gradient(135deg, #1E40AF, #0052CC, #2563EB)',
  },
  {
    id: 'c3',
    title: 'Ra Quyết định Dựa trên Dữ liệu',
    category: 'Chuyên môn',
    modules: 5,
    duration: '3 giờ 45 phút',
    hours: 3.75,
    rating: 4.7,
    reviews: 189,
    progress: 0,
    isEnrolled: false,
    gradient: 'linear-gradient(135deg, #065F46, #059669)',
  },
  {
    id: 'c4',
    title: 'Cơ bản về An toàn Thông tin Doanh nghiệp',
    category: 'An toàn',
    modules: 8,
    duration: '5 giờ 30 phút',
    hours: 5.5,
    rating: 4.9,
    reviews: 512,
    progress: 0,
    isEnrolled: false,
    featured: true,
    gradient: 'linear-gradient(140deg, #0F172A 0%, #1E3A8A 50%, #0052CC 100%)',
  },
  {
    id: 'c5',
    title: 'Thực hành Lập trình An toàn với Java',
    category: 'Chuyên môn',
    modules: 9,
    duration: '6 giờ 00 phút',
    hours: 6.0,
    rating: 4.6,
    reviews: 142,
    progress: 35,
    isEnrolled: true,
    gradient: 'linear-gradient(135deg, #065F46, #059669)',
  },
  {
    id: 'c6',
    title: 'Giao tiếp & Thuyết trình Cấp Điều hành',
    category: 'Kỹ năng mềm',
    modules: 4,
    duration: '3 giờ 10 phút',
    hours: 3.1,
    rating: 4.9,
    reviews: 98,
    progress: 72,
    isEnrolled: true,
    expiryDays: 3,
    gradient: 'linear-gradient(135deg, #B91C1C, #EF4444)',
  },
  {
    id: 'c7',
    title: 'An toàn Lao động & Tuân thủ Quy trình',
    category: 'An toàn',
    modules: 3,
    duration: '1 giờ 45 phút',
    hours: 1.75,
    rating: 4.5,
    reviews: 420,
    progress: 100,
    isEnrolled: true,
    gradient: 'linear-gradient(135deg, #D97706, #F59E0B)',
  },
]

// ─── SVG Icons ────────────────────────────────────────────────────────────────

const GradCapIcon = ({ size = 22, color = '#0052CC' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" />
    <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
  </svg>
)

const BellIcon = ({ color = '#0A192F' }: { color?: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 01-3.46 0" />
  </svg>
)

const SearchIcon = ({ color = '#94A3B8', size = 18 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
)

const MailIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)

const LockIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0110 0v4" />
  </svg>
)

const EyeIcon = ({ open }: { open: boolean }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {open ? (
      <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>
    ) : (
      <><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" /><line x1="1" y1="1" x2="23" y2="23" /></>
    )}
  </svg>
)

const MicrosoftLogo = () => (
  <svg width="18" height="18" viewBox="0 0 21 21">
    <rect x="1" y="1" width="9" height="9" fill="#F25022" />
    <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
    <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
    <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
  </svg>
)

const HomeIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#0052CC' : '#64748B'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
)

const CoursesIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#0052CC' : '#64748B'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
  </svg>
)

const ProgressNavIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#0052CC' : '#64748B'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
)

const StatsIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#0052CC' : '#64748B'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.21 15.89A10 10 0 118 2.83" />
    <path d="M22 12A10 10 0 0012 2v10z" />
  </svg>
)

const ProfileIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#0052CC' : '#64748B'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const GearIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0A192F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
  </svg>
)

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0052CC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
)

const BadgeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0052CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
  </svg>
)

const StarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFC107" stroke="#FFC107" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
)

const PlayIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="1">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
)

const ClockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)

// ─── Shared Components ────────────────────────────────────────────────────────

const StatusBar = () => (
  <div style={{ height: 44, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingLeft: 28, paddingRight: 24, position: 'relative' }}>
    <span style={{ fontSize: 15, fontWeight: 600, color: '#0A192F', letterSpacing: -0.3 }}>9:41</span>
    <div style={{ width: 120, height: 34, background: '#0A192F', borderRadius: 20, position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: 6 }} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <svg width="17" height="12" viewBox="0 0 17 12" fill="#0A192F"><rect x="0" y="7" width="3" height="5" rx="0.5" /><rect x="4.5" y="4.5" width="3" height="7.5" rx="0.5" /><rect x="9" y="2" width="3" height="10" rx="0.5" /><rect x="13.5" y="0" width="3" height="12" rx="0.5" /></svg>
      <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="#0A192F" strokeWidth="1.5" strokeLinecap="round"><path d="M1 4a9.5 9.5 0 0114 0" /><path d="M3.5 6.5a6 6 0 019 0" /><path d="M6 9a2.5 2.5 0 014 0" /><circle cx="8" cy="11" r="0.8" fill="#0A192F" stroke="none" /></svg>
      <svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="#0A192F" strokeOpacity="0.35" /><rect x="2" y="2" width="16" height="8" rx="2" fill="#0A192F" /><path d="M23 4v4a2 2 0 000-4z" fill="#0A192F" fillOpacity="0.4" /></svg>
    </div>
  </div>
)

const BottomNav = ({ active, onNavigate }: { active: Screen; onNavigate: (s: Screen) => void }) => {
  const tabs: { id: Screen; label: string; Icon: React.FC<{ active: boolean }> }[] = [
    { id: 'home', label: 'Trang chủ', Icon: HomeIcon },
    { id: 'courses', label: 'Khóa học', Icon: CoursesIcon },
    { id: 'progress', label: 'Tiến độ', Icon: ProgressNavIcon },
    { id: 'stats', label: 'Thống kê', Icon: StatsIcon },
    { id: 'profile', label: 'Cá nhân', Icon: ProfileIcon },
  ]
  return (
    <div style={{ height: 72, flexShrink: 0, background: '#FFFFFF', borderTop: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', paddingBottom: 4 }}>
      {tabs.map(({ id, label, Icon }) => {
        const isActive = active === id
        return (
          <button key={id} onClick={() => onNavigate(id)} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3, background: 'none', border: 'none', cursor: 'pointer', padding: 0, paddingTop: 10 }}>
            <Icon active={isActive} />
            <span style={{ fontSize: 10, fontWeight: isActive ? 600 : 400, color: isActive ? '#0052CC' : '#64748B', letterSpacing: 0.1 }}>{label}</span>
          </button>
        )
      })}
    </div>
  )
}

const Avatar = ({ size = 38 }: { size?: number }) => (
  <div style={{ width: size, height: size, borderRadius: '50%', background: 'linear-gradient(135deg, #0052CC, #3B82F6)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <span style={{ color: 'white', fontSize: size * 0.34, fontWeight: 700 }}>AJ</span>
  </div>
)

const ProgressBar = ({ pct }: { pct: number }) => (
  <div style={{ height: 6, borderRadius: 99, background: '#E2E8F0', overflow: 'hidden' }}>
    <div style={{ width: `${pct}%`, height: '100%', borderRadius: 99, background: pct === 100 ? '#10B981' : '#0052CC', transition: 'width 0.3s ease' }} />
  </div>
)

const BrandMark = ({ size = 16 }: { size?: number }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
    <div style={{ width: size * 2, height: size * 2, borderRadius: size * 0.56, background: 'linear-gradient(135deg, #EBF3FF, #DBEAFE)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <GradCapIcon size={size} />
    </div>
    <span style={{ fontSize: size + 2, fontWeight: 700, color: '#0A192F', letterSpacing: -0.5 }}>EduElevate</span>
  </div>
)

// ─── Header Notification Popup Component ─────────────────────────────────────

const NotificationMenu = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null
  return (
    <div style={{ position: 'absolute', top: 50, right: 20, width: 270, background: '#FFFFFF', borderRadius: 12, border: '1.5px solid #E2E8F0', boxShadow: '0 10px 25px rgba(0,0,0,0.15)', zIndex: 100, padding: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, borderBottom: '1px solid #F1F5F9', pb: 6 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#0A192F' }}>Thông báo</span>
        <button onClick={onClose} style={{ border: 'none', background: 'none', fontSize: 12, color: '#64748B', cursor: 'pointer' }}>✕</button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 11, color: '#334155', background: '#F8FAFC', padding: 8, borderRadius: 8 }}>
          ⏰ <strong>Nhắc nhở:</strong> Khóa học Quản trị Chiến lược sắp hết hạn sau 3 ngày.
        </div>
        <div style={{ fontSize: 11, color: '#334155', background: '#F8FAFC', padding: 8, borderRadius: 8 }}>
          🎉 <strong>Hoàn thành:</strong> Bạn đã hoàn thành khóa An toàn Lao động & nhận huy hiệu mới!
        </div>
      </div>
    </div>
  )
}

// ─── Screen 1: Login ──────────────────────────────────────────────────────────

const LoginScreen = ({ onLogin }: { onLogin: (email: string) => void }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [emailFocused, setEmailFocused] = useState(false)
  const [passFocused, setPassFocused] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onLogin(email || 'alex.johnson@company.com')
  }

  return (
    <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', display: 'flex', flexDirection: 'column' }}>
      <div style={{ paddingTop: 36, paddingBottom: 28, paddingLeft: 24, paddingRight: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 68, height: 68, borderRadius: 20, background: 'linear-gradient(145deg, #EBF3FF, #DBEAFE)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(0,82,204,0.14)', marginBottom: 2 }}>
          <GradCapIcon size={30} />
        </div>
        <div style={{ fontSize: 26, fontWeight: 800, color: '#0A192F', letterSpacing: -0.6, lineHeight: 1 }}>EduElevate</div>
        <div style={{ fontSize: 13, fontWeight: 400, color: '#64748B' }}>Hệ thống Đào tạo Nội bộ Doanh nghiệp</div>
      </div>

      <form onSubmit={handleSubmit} style={{ flex: 1, paddingLeft: 24, paddingRight: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label style={{ fontSize: 11, fontWeight: 700, color: '#64748B', letterSpacing: 0.8, textTransform: 'uppercase' }}>Email Nhân viên</label>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
              <MailIcon />
            </div>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              placeholder="alex.johnson@company.com"
              style={{ height: 48, width: '100%', borderRadius: 12, border: `1.5px solid ${emailFocused ? '#0052CC' : '#E2E8F0'}`, paddingLeft: 42, paddingRight: 14, fontSize: 14, color: '#0A192F', background: emailFocused ? '#F8FBFF' : '#FAFAFA', outline: 'none', fontFamily: 'inherit', transition: 'all 0.15s' }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <label style={{ fontSize: 11, fontWeight: 700, color: '#64748B', letterSpacing: 0.8, textTransform: 'uppercase' }}>Mật khẩu</label>
            <button type="button" style={{ fontSize: 12, fontWeight: 600, color: '#0052CC', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Quên mật khẩu?</button>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
              <LockIcon />
            </div>
            <input
              type={showPw ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              onFocus={() => setPassFocused(true)}
              onBlur={() => setPassFocused(false)}
              placeholder="••••••••"
              style={{ height: 48, width: '100%', borderRadius: 12, border: `1.5px solid ${passFocused ? '#0052CC' : '#E2E8F0'}`, paddingLeft: 42, paddingRight: 46, fontSize: 14, color: '#0A192F', background: passFocused ? '#F8FBFF' : '#FAFAFA', outline: 'none', fontFamily: 'inherit', transition: 'all 0.15s' }}
            />
            <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center' }}>
              <EyeIcon open={showPw} />
            </button>
          </div>
        </div>

        <button
          type="submit"
          style={{ height: 48, borderRadius: 12, background: '#0052CC', color: '#FFFFFF', fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer', fontFamily: 'inherit', letterSpacing: -0.2, boxShadow: '0 4px 14px rgba(0,82,204,0.30)', marginTop: 4 }}
        >
          Đăng nhập →
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
          <span style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8', letterSpacing: 0.6, whiteSpace: 'nowrap' }}>HOẶC ĐĂNG NHẬP BẰNG SSO</span>
          <div style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
        </div>

        <button
          type="button"
          onClick={() => onLogin('alex.johnson@company.com')}
          style={{ height: 48, borderRadius: 12, background: '#FFFFFF', border: '1.5px solid #E2E8F0', color: '#0A192F', fontSize: 14, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}
        >
          <MicrosoftLogo />
          Đăng nhập bằng Microsoft
        </button>
      </form>

      <div style={{ padding: '20px 24px 28px', display: 'flex', justifyContent: 'center' }}>
        <p style={{ fontSize: 12, color: '#94A3B8', margin: 0, textAlign: 'center' }}>
          Cần hỗ trợ? <span style={{ color: '#0052CC', fontWeight: 600, cursor: 'pointer' }}>Liên hệ IT Support</span>
        </p>
      </div>
    </div>
  )
}

// ─── Screen 2: Home ───────────────────────────────────────────────────────────

const HomeScreen = ({
  courses,
  onEnroll,
  onResume,
  onNavigate,
  userEmail,
}: {
  courses: Course[]
  onEnroll: (id: string) => void
  onResume: (id: string) => void
  onNavigate: (s: Screen) => void
  userEmail: string
}) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeChip, setActiveChip] = useState('Tất cả')
  const [showNotifs, setShowNotifs] = useState(false)

  const chips = ['Tất cả', 'Kỹ năng mềm', 'Chuyên môn', 'An toàn']

  const filteredCourses = useMemo(() => {
    return courses.filter(c => {
      const matchesCategory = activeChip === 'Tất cả' || c.category === activeChip
      const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [courses, activeChip, searchQuery])

  const inProgressCourse = courses.find(c => c.isEnrolled && c.progress < 100) || courses[0]

  return (
    <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <NotificationMenu isOpen={showNotifs} onClose={() => setShowNotifs(false)} />

      {/* Header */}
      <div style={{ padding: '12px 24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar size={38} />
          <div>
            <div style={{ fontSize: 12, color: '#64748B', fontWeight: 400 }}>Xin chào,</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#0A192F', letterSpacing: -0.3 }}>
              {userEmail.split('.')[0] || 'Alex'}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => setShowNotifs(!showNotifs)}>
            <BellIcon />
            <div style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8, borderRadius: '50%', background: '#EF4444', border: '1.5px solid white' }} />
          </div>
          <BrandMark size={14} />
        </div>
      </div>

      {/* Search Input */}
      <div style={{ padding: '14px 24px 0' }}>
        <div style={{ height: 48, borderRadius: 12, border: '1.5px solid #E2E8F0', background: '#F8FAFC', display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 14, paddingRight: 14 }}>
          <SearchIcon />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Tìm khóa học, chủ đề, kỹ năng..."
            style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: 14, color: '#0A192F' }}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} style={{ border: 'none', background: 'none', color: '#94A3B8', cursor: 'pointer', fontSize: 14 }}>✕</button>
          )}
        </div>
      </div>

      {/* Chips */}
      <div style={{ paddingTop: 14, paddingLeft: 24, display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none', paddingRight: 24 }}>
        {chips.map(chip => {
          const sel = activeChip === chip
          return (
            <button key={chip} onClick={() => setActiveChip(chip)} style={{ flexShrink: 0, height: 34, paddingLeft: 16, paddingRight: 16, borderRadius: 99, border: sel ? 'none' : '1.5px solid #E2E8F0', background: sel ? '#0052CC' : '#FFFFFF', color: sel ? '#FFFFFF' : '#64748B', fontSize: 13, fontWeight: sel ? 600 : 500, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}>
              {chip}
            </button>
          )
        })}
      </div>

      {/* Continue Learning Widget */}
      {inProgressCourse && (
        <div style={{ padding: '18px 24px 0' }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#0A192F', marginBottom: 12, letterSpacing: -0.3 }}>Tiếp tục học</div>
          <div style={{ borderRadius: 16, border: '1.5px solid #E2E8F0', background: '#FFFFFF', padding: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ width: 52, height: 52, borderRadius: 12, background: inProgressCourse.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <GradCapIcon size={22} color="white" />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#0A192F', lineHeight: 1.3, marginBottom: 4 }}>{inProgressCourse.title}</div>
                <div style={{ fontSize: 11, color: '#64748B', marginBottom: 10 }}>{inProgressCourse.category} · {inProgressCourse.duration}</div>
                <ProgressBar pct={inProgressCourse.progress} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#0052CC' }}>Đã hoàn thành {inProgressCourse.progress}%</span>
                  <button onClick={() => onResume(inProgressCourse.id)} style={{ height: 30, paddingLeft: 14, paddingRight: 14, borderRadius: 8, background: '#0052CC', border: 'none', color: 'white', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 5 }}>
                    <PlayIcon /> {inProgressCourse.progress === 100 ? 'Xem lại' : 'Học tiếp (+15%)'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recommended Courses Section */}
      <div style={{ padding: '18px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#0A192F', letterSpacing: -0.3 }}>Đề xuất cho bạn</div>
          <span style={{ fontSize: 12, fontWeight: 500, color: '#0052CC', cursor: 'pointer' }} onClick={() => onNavigate('courses')}>Xem tất cả</span>
        </div>

        {filteredCourses.length === 0 ? (
          <div style={{ padding: 20, textAlign: 'center', color: '#64748B', fontSize: 13 }}>Không tìm thấy khóa học nào phù hợp.</div>
        ) : (
          filteredCourses.slice(0, 3).map(course => (
            <div key={course.id} style={{ borderRadius: 16, border: '1.5px solid #E2E8F0', background: '#FFFFFF', padding: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.05)', marginBottom: 12 }}>
              <div style={{ height: 90, borderRadius: 10, background: course.gradient, marginBottom: 12, display: 'flex', alignItems: 'flex-end', padding: 12, position: 'relative', overflow: 'hidden' }}>
                {course.popular && (
                  <div style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(255,255,255,0.22)', borderRadius: 6, padding: '3px 8px' }}>
                    <span style={{ fontSize: 10, fontWeight: 700, color: 'white' }}>PHỔ BIẾN</span>
                  </div>
                )}
                <span style={{ fontSize: 13, fontWeight: 700, color: 'white', lineHeight: 1.3 }}>{course.title}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>{course.modules} chương · {course.duration}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 3 }}>
                    <StarIcon />
                    <span style={{ fontSize: 11, fontWeight: 600, color: '#0A192F' }}>{course.rating}</span>
                    <span style={{ fontSize: 11, color: '#94A3B8' }}>({course.reviews} đánh giá)</span>
                  </div>
                </div>

                {course.isEnrolled ? (
                  <button onClick={() => onResume(course.id)} style={{ height: 34, paddingLeft: 14, paddingRight: 14, borderRadius: 10, background: '#F1F5F9', border: 'none', color: '#0052CC', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                    {course.progress}% Học tiếp
                  </button>
                ) : (
                  <button onClick={() => onEnroll(course.id)} style={{ height: 34, paddingLeft: 16, paddingRight: 16, borderRadius: 10, background: '#EBF3FF', border: 'none', color: '#0052CC', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                    Đăng ký
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div style={{ height: 16 }} />
    </div>
  )
}

// ─── Screen 3: Courses Catalog ────────────────────────────────────────────────

const CoursesScreen = ({
  courses,
  onEnroll,
  onResume,
}: {
  courses: Course[]
  onEnroll: (id: string) => void
  onResume: (id: string) => void
}) => {
  const [activeChip, setActiveChip] = useState('Tất cả')
  const [searchQuery, setSearchQuery] = useState('')

  const chips = ['Tất cả', 'Kỹ năng mềm', 'Chuyên môn', 'An toàn']

  const featuredCourse = courses.find(c => c.featured) || courses[3]

  const filtered = useMemo(() => {
    return courses.filter(c => {
      const matchesCat = activeChip === 'Tất cả' || c.category === activeChip
      const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCat && matchesSearch
    })
  }, [courses, activeChip, searchQuery])

  const myCourses = courses.filter(c => c.isEnrolled)

  return (
    <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '12px 24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar size={36} />
          <BrandMark size={14} />
        </div>
      </div>

      {/* Search Input */}
      <div style={{ padding: '12px 24px 0' }}>
        <div style={{ height: 42, borderRadius: 10, border: '1.5px solid #E2E8F0', background: '#F8FAFC', display: 'flex', alignItems: 'center', gap: 8, paddingLeft: 12, paddingRight: 12 }}>
          <SearchIcon size={16} />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Tìm trong danh mục..."
            style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: 13, color: '#0A192F' }}
          />
        </div>
      </div>

      {/* Category Chips */}
      <div style={{ paddingTop: 12, paddingLeft: 24, display: 'flex', gap: 8, overflowX: 'auto', scrollbarWidth: 'none', paddingRight: 24 }}>
        {chips.map(chip => {
          const sel = activeChip === chip
          return (
            <button key={chip} onClick={() => setActiveChip(chip)} style={{ flexShrink: 0, height: 32, paddingLeft: 14, paddingRight: 14, borderRadius: 99, border: sel ? 'none' : '1.5px solid #E2E8F0', background: sel ? '#0052CC' : '#FFFFFF', color: sel ? '#FFFFFF' : '#64748B', fontSize: 12, fontWeight: sel ? 600 : 500, cursor: 'pointer' }}>
              {chip}
            </button>
          )
        })}
      </div>

      {/* Featured Banner */}
      {featuredCourse && (
        <div style={{ padding: '16px 24px 0' }}>
          <div style={{ borderRadius: 16, overflow: 'hidden', background: featuredCourse.gradient, padding: 20, position: 'relative' }}>
            <div style={{ background: 'rgba(255,255,255,0.18)', borderRadius: 6, padding: '3px 10px', display: 'inline-flex', marginBottom: 8 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: 'white', letterSpacing: 0.6 }}>NỔI BẬT</span>
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'white', lineHeight: 1.2, marginBottom: 6, maxWidth: 220 }}>{featuredCourse.title}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginBottom: 14 }}>{featuredCourse.modules} chương · {featuredCourse.duration}</div>
            {featuredCourse.isEnrolled ? (
              <button onClick={() => onResume(featuredCourse.id)} style={{ height: 36, paddingLeft: 18, paddingRight: 18, borderRadius: 8, background: '#FFFFFF', border: 'none', color: '#0052CC', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                Tiếp tục học →
              </button>
            ) : (
              <button onClick={() => onEnroll(featuredCourse.id)} style={{ height: 36, paddingLeft: 18, paddingRight: 18, borderRadius: 8, background: '#0052CC', border: 'none', color: 'white', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                Bắt đầu ngay →
              </button>
            )}
          </div>
        </div>
      )}

      {/* My Active Enrolled Courses */}
      {myCourses.length > 0 && (
        <div style={{ padding: '18px 24px 0' }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#0A192F', marginBottom: 10 }}>Khóa học của tôi ({myCourses.length})</div>
          {myCourses.map(course => (
            <div key={course.id} style={{ borderRadius: 14, border: '1.5px solid #E2E8F0', background: '#FFFFFF', padding: 12, marginBottom: 10 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: course.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 11, flexShrink: 0 }}>
                  {course.progress}%
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#0A192F', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{course.title}</div>
                  <div style={{ marginTop: 6 }}><ProgressBar pct={course.progress} /></div>
                </div>
                <button onClick={() => onResume(course.id)} style={{ height: 30, paddingLeft: 10, paddingRight: 10, borderRadius: 6, background: '#0052CC', border: 'none', color: 'white', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                  +15%
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Catalog List */}
      <div style={{ padding: '18px 24px 0' }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: '#0A192F', marginBottom: 10 }}>Tất cả khóa học ({filtered.length})</div>
        {filtered.map(course => (
          <div key={course.id} style={{ borderRadius: 12, border: '1px solid #E2E8F0', background: '#FFFFFF', padding: 12, marginBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#0A192F' }}>{course.title}</div>
              <div style={{ fontSize: 11, color: '#64748B', marginTop: 2 }}>{course.category} · {course.duration}</div>
            </div>
            {course.isEnrolled ? (
              <span style={{ fontSize: 11, fontWeight: 600, color: '#10B981', background: '#ECFDF5', padding: '4px 8px', borderRadius: 6 }}>Đã tham gia</span>
            ) : (
              <button onClick={() => onEnroll(course.id)} style={{ height: 30, paddingLeft: 12, paddingRight: 12, borderRadius: 8, background: '#EBF3FF', border: 'none', color: '#0052CC', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                Đăng ký
              </button>
            )}
          </div>
        ))}
      </div>

      <div style={{ height: 16 }} />
    </div>
  )
}

// ─── Screen 4: Progress ───────────────────────────────────────────────────────

const ProgressScreen = ({ courses, onResume }: { courses: Course[]; onResume: (id: string) => void }) => {
  const completedCount = courses.filter(c => c.progress === 100).length
  const totalHoursCompleted = courses
    .filter(c => c.isEnrolled)
    .reduce((acc, c) => acc + (c.hours * c.progress) / 100, 0)
    .toFixed(1)

  const enrolled = courses.filter(c => c.isEnrolled)

  return (
    <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '12px 24px 0' }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: '#0A192F', letterSpacing: -0.5 }}>Tiến độ Học tập</div>
        <div style={{ fontSize: 13, color: '#64748B', marginTop: 2 }}>Theo dõi hành trình phát triển bản thân.</div>
      </div>

      {/* Hero Stat Card */}
      <div style={{ padding: '14px 24px 0' }}>
        <div style={{ borderRadius: 20, background: '#0052CC', padding: '22px 22px 18px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.65)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>Tổng Thời gian Học</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, marginBottom: 12 }}>
            <div style={{ fontSize: 38, fontWeight: 800, color: 'white', letterSpacing: -1.5, lineHeight: 1 }}>{totalHoursCompleted} giờ</div>
            <div style={{ marginBottom: 4, background: '#10B981', borderRadius: 99, padding: '3px 8px', display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: 'white' }}>+12% tháng này</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'white' }}>{completedCount}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)' }}>Đã xong</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'white' }}>{enrolled.length}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)' }}>Đang học</div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div style={{ padding: '14px 24px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={{ borderRadius: 16, border: '1.5px solid #E2E8F0', background: '#FFFFFF', padding: 16 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: '#EBF3FF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
            <CheckCircleIcon />
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#0A192F' }}>{completedCount}</div>
          <div style={{ fontSize: 11, color: '#64748B', marginTop: 2 }}>Khóa hoàn thành</div>
        </div>
        <div style={{ borderRadius: 16, border: '1.5px solid #E2E8F0', background: '#FFFFFF', padding: 16 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: '#EBF3FF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
            <BadgeIcon />
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#0A192F' }}>{completedCount + 2}</div>
          <div style={{ fontSize: 11, color: '#64748B', marginTop: 2 }}>Chứng chỉ đạt được</div>
        </div>
      </div>

      {/* Active Courses */}
      <div style={{ padding: '18px 24px 0' }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: '#0A192F', marginBottom: 12 }}>Các khóa học đang học</div>
        {enrolled.map(course => (
          <div key={course.id} style={{ borderRadius: 14, border: '1.5px solid #E2E8F0', background: '#FFFFFF', padding: 14, marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8, gap: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#0A192F', lineHeight: 1.3 }}>{course.title}</div>
              {course.expiryDays && (
                <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 4, background: '#FEF2F2', borderRadius: 6, padding: '3px 8px' }}>
                  <ClockIcon />
                  <span style={{ fontSize: 10, fontWeight: 600, color: '#EF4444' }}>Còn {course.expiryDays} ngày</span>
                </div>
              )}
            </div>
            <ProgressBar pct={course.progress} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: '#64748B' }}>Hoàn thành {course.progress}%</span>
              <button onClick={() => onResume(course.id)} style={{ fontSize: 11, fontWeight: 600, color: '#0052CC', background: 'none', border: 'none', cursor: 'pointer' }}>
                Học thêm +15% →
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 16 }} />
    </div>
  )
}

// ─── Screen 5: Analytics ──────────────────────────────────────────────────────

const StatsScreen = ({ courses }: { courses: Course[] }) => {
  const [activeTab, setActiveTab] = useState<'Cá nhân' | 'Phòng ban' | 'Công ty'>('Cá nhân')

  const totalHours = useMemo(() => {
    return courses.reduce((acc, c) => acc + (c.isEnrolled ? c.hours : 0), 0).toFixed(0)
  }, [courses])

  const chartData = useMemo(() => {
    if (activeTab === 'Cá nhân') {
      return [
        { day: 'T2', h: 2.5 },
        { day: 'T3', h: 1.0 },
        { day: 'T4', h: 3.5 },
        { day: 'T5', h: 2.0 },
        { day: 'T6', h: 4.0 },
        { day: 'T7', h: 1.5 },
        { day: 'CN', h: 0.5 },
      ]
    } else if (activeTab === 'Phòng ban') {
      return [
        { day: 'T2', h: 12 },
        { day: 'T3', h: 18 },
        { day: 'T4', h: 25 },
        { day: 'T5', h: 22 },
        { day: 'T6', h: 30 },
        { day: 'T7', h: 8 },
        { day: 'CN', h: 4 },
      ]
    } else {
      return [
        { day: 'T2', h: 120 },
        { day: 'T3', h: 140 },
        { day: 'T4', h: 210 },
        { day: 'T5', h: 180 },
        { day: 'T6', h: 260 },
        { day: 'T7', h: 90 },
        { day: 'CN', h: 45 },
      ]
    }
  }, [activeTab])

  const maxH = Math.max(...chartData.map(d => d.h))

  return (
    <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '12px 24px 0' }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: '#0A192F', letterSpacing: -0.5 }}>Báo cáo & Thống kê</div>
        <div style={{ fontSize: 13, color: '#64748B', marginTop: 2 }}>So sánh dữ liệu học tập theo từng cấp độ.</div>
      </div>

      {/* Segmented Control */}
      <div style={{ padding: '14px 24px 0' }}>
        <div style={{ height: 42, borderRadius: 12, background: '#F1F5F9', display: 'flex', alignItems: 'center', padding: 3, gap: 2 }}>
          {(['Cá nhân', 'Phòng ban', 'Công ty'] as const).map(tab => {
            const sel = activeTab === tab
            return (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{ flex: 1, height: '100%', borderRadius: 9, background: sel ? '#0052CC' : 'transparent', border: 'none', color: sel ? 'white' : '#64748B', fontSize: 12, fontWeight: sel ? 700 : 500, cursor: 'pointer', transition: 'all 0.2s' }}>
                {tab}
              </button>
            )
          })}
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ padding: '14px 24px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ borderRadius: 16, border: '1.5px solid #E2E8F0', background: '#FFFFFF', padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 12, color: '#64748B', fontWeight: 500, marginBottom: 4 }}>Thời gian học ({activeTab})</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#0A192F' }}>
              {activeTab === 'Cá nhân' ? `${totalHours} giờ` : activeTab === 'Phòng ban' ? '128 giờ' : '1,420 giờ'}
            </div>
            <div style={{ fontSize: 11, color: '#64748B', marginTop: 2 }}>Trong quý này</div>
          </div>
          <div style={{ background: '#D1FAE5', borderRadius: 99, padding: '4px 10px' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#059669' }}>+14% so với TB</span>
          </div>
        </div>
      </div>

      {/* Bar Chart */}
      <div style={{ padding: '18px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#0A192F' }}>Biểu đồ Hoạt động</div>
          <div style={{ fontSize: 11, color: '#64748B', background: '#F1F5F9', borderRadius: 6, padding: '3px 8px' }}>giờ / ngày</div>
        </div>
        <div style={{ borderRadius: 16, border: '1.5px solid #E2E8F0', background: '#FFFFFF', padding: '16px 16px 12px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 100 }}>
            {chartData.map(({ day, h }) => {
              const heightPct = (h / maxH) * 76
              return (
                <div key={day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <span style={{ fontSize: 9, color: '#64748B', fontWeight: 600 }}>{h}</span>
                  <div style={{ width: '100%', borderRadius: 6, background: '#0052CC', height: heightPct, minHeight: 4, transition: 'height 0.3s' }} />
                  <span style={{ fontSize: 10, color: '#94A3B8' }}>{day}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div style={{ height: 16 }} />
    </div>
  )
}

// ─── Screen 6: Profile ────────────────────────────────────────────────────────

const ProfileScreen = ({
  userEmail,
  completedCount,
  onLogout,
}: {
  userEmail: string
  completedCount: number
  onLogout: () => void
}) => {
  const [skills, setSkills] = useState(['React.js', 'TypeScript', 'Thiết kế UI/UX', 'Agile', 'Kỹ năng Lãnh đạo'])
  const [newSkill, setNewSkill] = useState('')

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill.trim()])
      setNewSkill('')
    }
  }

  return (
    <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '12px 24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <BrandMark size={14} />
        <button style={{ width: 38, height: 38, borderRadius: 10, border: '1.5px solid #E2E8F0', background: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <GearIcon />
        </button>
      </div>

      {/* Profile Card */}
      <div style={{ padding: '14px 24px 0' }}>
        <div style={{ borderRadius: 20, border: '1.5px solid #E2E8F0', background: '#FFFFFF', padding: '24px 20px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 56, background: 'linear-gradient(135deg, #EBF3FF, #DBEAFE)' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ width: 76, height: 76, borderRadius: '50%', background: 'linear-gradient(135deg, #1D4ED8, #0052CC)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid white', boxShadow: '0 4px 16px rgba(0,82,204,0.3)', marginBottom: 12 }}>
              <span style={{ color: 'white', fontSize: 28, fontWeight: 800 }}>AJ</span>
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#0A192F' }}>Alex Johnson</div>
            <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>{userEmail}</div>
            <div style={{ marginTop: 8, background: '#EBF3FF', borderRadius: 8, padding: '4px 12px', display: 'inline-flex' }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#0052CC' }}>LẬP TRÌNH VIÊN CAO CẤP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ padding: '14px 24px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={{ borderRadius: 16, border: '1.5px solid #E2E8F0', background: '#FFFFFF', padding: 16, textAlign: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#0A192F' }}>{completedCount}</div>
          <div style={{ fontSize: 11, color: '#64748B', marginTop: 2 }}>Khóa hoàn thành</div>
        </div>
        <div style={{ borderRadius: 16, border: '1.5px solid #E2E8F0', background: '#FFFFFF', padding: 16, textAlign: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#0A192F' }}>{completedCount * 150 + 500}</div>
          <div style={{ fontSize: 11, color: '#64748B', marginTop: 2 }}>Điểm thưởng</div>
        </div>
      </div>

      {/* Professional Skills */}
      <div style={{ padding: '18px 24px 0' }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: '#0A192F', marginBottom: 10 }}>Kỹ năng Chuyên môn</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
          {skills.map(skill => (
            <div key={skill} style={{ borderRadius: 8, border: '1.5px solid #E2E8F0', background: '#F8FAFC', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#0A192F' }}>{skill}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            type="text"
            value={newSkill}
            onChange={e => setNewSkill(e.target.value)}
            placeholder="Thêm kỹ năng mới..."
            style={{ flex: 1, height: 36, borderRadius: 8, border: '1px solid #E2E8F0', paddingLeft: 10, fontSize: 12, outline: 'none' }}
          />
          <button onClick={handleAddSkill} style={{ height: 36, paddingLeft: 14, paddingRight: 14, borderRadius: 8, background: '#0052CC', color: 'white', border: 'none', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
            Thêm
          </button>
        </div>
      </div>

      {/* Log Out Button */}
      <div style={{ padding: '20px 24px 0' }}>
        <button
          onClick={onLogout}
          style={{ width: '100%', height: 48, borderRadius: 12, background: '#FFFFFF', border: '1.5px solid #FCA5A5', color: '#EF4444', fontSize: 14, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
        >
          Đăng xuất
        </button>
      </div>

      <div style={{ height: 16 }} />
    </div>
  )
}

// ─── Main App Shell ───────────────────────────────────────────────────────────

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [userEmail, setUserEmail] = useState('alex.johnson@company.com')
  const [screen, setScreen] = useState<Screen>('home')
  const [transitioning, setTransitioning] = useState(false)

  // Central State cho tất cả Khóa học
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES)

  // Actions
  const handleEnroll = (courseId: string) => {
    setCourses(prev =>
      prev.map(c => (c.id === courseId ? { ...c, isEnrolled: true, progress: c.progress || 10 } : c))
    )
  }

  const handleResume = (courseId: string) => {
    setCourses(prev =>
      prev.map(c => {
        if (c.id === courseId) {
          const nextProgress = Math.min(100, c.progress + 15)
          return { ...c, isEnrolled: true, progress: nextProgress }
        }
        return c
      })
    )
  }

  const handleLogin = (email: string) => {
    setUserEmail(email)
    setTransitioning(true)
    setTimeout(() => {
      setLoggedIn(true)
      setTransitioning(false)
    }, 250)
  }

  const handleLogout = () => {
    setTransitioning(true)
    setTimeout(() => {
      setLoggedIn(false)
      setScreen('home')
      setTransitioning(false)
    }, 250)
  }

  const completedCount = courses.filter(c => c.progress === 100).length

  const screens: Record<Screen, React.ReactNode> = {
    home: (
      <HomeScreen
        courses={courses}
        onEnroll={handleEnroll}
        onResume={handleResume}
        onNavigate={setScreen}
        userEmail={userEmail}
      />
    ),
    courses: <CoursesScreen courses={courses} onEnroll={handleEnroll} onResume={handleResume} />,
    progress: <ProgressScreen courses={courses} onResume={handleResume} />,
    stats: <StatsScreen courses={courses} />,
    profile: <ProfileScreen userEmail={userEmail} completedCount={completedCount} onLogout={handleLogout} />,
  }

  return (
    <div style={{ minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #EFF6FF 0%, #F0F4F8 60%, #E8F0FE 100%)', fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif" }}>
      <style>{`
        *::-webkit-scrollbar { display: none; }
        @keyframes slideLeft {
          from { transform: translateX(0); opacity: 1; }
          to   { transform: translateX(-30px); opacity: 0; }
        }
        @keyframes slideInRight {
          from { transform: translateX(30px); opacity: 0; }
          to   { transform: translateX(0); opacity: 1; }
        }
        .slide-out { animation: slideLeft 0.25s ease forwards; }
        .slide-in  { animation: slideInRight 0.25s ease forwards; }
      `}</style>

      <div
        style={{ width: 393, height: 852, background: '#FFFFFF', borderRadius: 52, overflow: 'hidden', position: 'relative', boxShadow: '0 0 0 1px rgba(0,0,0,0.06), 0 32px 80px rgba(0,0,0,0.18), 0 8px 24px rgba(0,0,0,0.10)', display: 'flex', flexDirection: 'column' }}
        className={transitioning ? 'slide-out' : loggedIn ? 'slide-in' : ''}
        onAnimationEnd={e => (e.currentTarget.className = '')}
      >
        <StatusBar />

        {!loggedIn ? (
          <LoginScreen onLogin={handleLogin} />
        ) : (
          <>
            <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              {screens[screen]}
            </div>
            <BottomNav active={screen} onNavigate={setScreen} />
          </>
        )}
      </div>
    </div>
  )
}