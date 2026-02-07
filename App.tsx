import React, { useState, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { SupportHub } from './pages/SupportHub';
import { Dashboard } from './pages/Dashboard';
import { UserProfile } from './pages/UserProfile';
import { Documentation } from './pages/Documentation';
import { Settings } from './pages/Settings';
import { Projects } from './pages/Projects';
import { NotFound } from './pages/NotFound';
import { RechartsWrapper } from './components/RechartsWrapper';

// --- Types ---
interface NavItemProps {
    to: string;
    icon: string;
    label: string;
    hasSubmenu?: boolean;
    isActive?: boolean;
    children?: React.ReactNode;
}

// --- Components ---

const Sidebar = ({ mobileOpen, setMobileOpen, collapsed }: { mobileOpen: boolean, setMobileOpen: (o: boolean) => void, collapsed: boolean }) => {
    const location = useLocation();
    
    // Helper to check active state
    const isActive = (path: string) => location.pathname === path;

    // Common link styling logic
    const linkBaseClass = `flex items-center ${collapsed ? 'justify-center px-2' : 'gap-3 px-3'} py-2.5 rounded-lg font-medium transition-all group`;
    const activeClass = 'bg-white/10 text-white';
    const inactiveClass = 'text-white/70 hover:bg-white/5 hover:text-white';

    const getLinkClass = (path: string) => `${linkBaseClass} ${isActive(path) ? activeClass : inactiveClass}`;

    return (
        <>
            {/* Mobile Overlay */}
            {mobileOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <aside className={`
                fixed md:static inset-y-0 left-0 z-50 ${collapsed ? 'md:w-20' : 'md:w-64'} w-64 flex-shrink-0 
                flex flex-col transition-all duration-300 transform 
                ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                bg-gradient-to-br from-indigo-900 via-blue-800 to-primary animate-gradient-x shadow-2xl overflow-hidden
            `}>
                {/* Logo Area */}
                <div className={`flex flex-col items-center justify-center text-center border-b border-white/10 transition-all ${collapsed ? 'p-4' : 'p-8'}`}>
                    <div className={`${collapsed ? 'h-10 w-10' : 'h-16 w-16'} bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md mb-4 shadow-lg ring-1 ring-white/30 transition-all duration-300`}>
                        <span className={`material-symbols-outlined text-white ${collapsed ? 'text-2xl' : 'text-4xl'}`}>rocket_launch</span>
                    </div>
                    <div className={`transition-all duration-300 ${collapsed ? 'w-0 opacity-0 h-0 overflow-hidden' : 'w-auto opacity-100 h-auto'}`}>
                        <h1 className="text-white text-xl font-bold leading-tight whitespace-nowrap">ระบบจัดการองค์กร</h1>
                        <p className="text-white/60 text-sm font-medium mt-1 whitespace-nowrap">Corp Console</p>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-2 md:px-4 space-y-6 mt-6 overflow-y-auto custom-scrollbar overflow-x-hidden">
                    {/* Core Section */}
                    <div>
                        <h3 className={`px-3 text-sm font-semibold text-white/40 mb-2 transition-all duration-300 ${collapsed ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>เมนูหลัก</h3>
                        <div className="space-y-1">
                            <Link to="/" className={getLinkClass('/')} title={collapsed ? "แดชบอร์ด" : ""}>
                                <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">dashboard</span>
                                <span className={`text-base whitespace-nowrap transition-all duration-300 ${collapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'}`}>แดชบอร์ด</span>
                            </Link>
                            
                            {/* Projects Submenu Mockup */}
                            <div className="space-y-1">
                                <Link to="/projects" className={`w-full flex items-center ${collapsed ? 'justify-center px-2' : 'justify-between px-3'} py-2.5 rounded-lg font-medium transition-all group ${isActive('/projects') ? activeClass : inactiveClass}`} title={collapsed ? "โครงการ" : ""}>
                                    <div className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
                                        <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">work</span>
                                        <span className={`text-base whitespace-nowrap transition-all duration-300 ${collapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'}`}>โครงการ</span>
                                    </div>
                                    <span className={`material-symbols-outlined text-sm transition-all duration-300 ${collapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'}`}>expand_more</span>
                                </Link>
                                {/* Indented Submenu */}
                                <div className={`transition-all duration-300 overflow-hidden ${collapsed ? 'h-0' : 'pl-9 pr-2 space-y-1 h-auto'}`}>
                                    <Link to="/projects" className="block px-3 py-2 rounded-md text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors truncate">โครงการที่ทำอยู่</Link>
                                    <Link to="/documents" className="block px-3 py-2 rounded-md text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors truncate">เอกสารสำคัญ</Link>
                                    <Link to="/templates" className="block px-3 py-2 rounded-md text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors truncate">แม่แบบ</Link>
                                </div>
                            </div>

                            <Link to="/users" className={getLinkClass('/users')} title={collapsed ? "ผู้ใช้งาน" : ""}>
                                <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">group</span>
                                <span className={`text-base whitespace-nowrap transition-all duration-300 ${collapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'}`}>ผู้ใช้งาน</span>
                            </Link>
                        </div>
                    </div>

                    {/* Knowledge Base */}
                    <div>
                        <h3 className={`px-3 text-sm font-semibold text-white/40 mb-2 transition-all duration-300 ${collapsed ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>คลังความรู้</h3>
                        <div className="space-y-1">
                            <Link to="/documentation" className={getLinkClass('/documentation')} title={collapsed ? "เอกสารประกอบ" : ""}>
                                <span className="material-symbols-outlined text-[20px]">article</span>
                                <span className={`text-base whitespace-nowrap transition-all duration-300 ${collapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'}`}>เอกสารประกอบ</span>
                            </Link>
                            <Link to="/training" className={getLinkClass('/training')} title={collapsed ? "การฝึกอบรม" : ""}>
                                <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">video_library</span>
                                <span className={`text-base whitespace-nowrap transition-all duration-300 ${collapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'}`}>การฝึกอบรม</span>
                            </Link>
                        </div>
                    </div>

                    {/* System */}
                    <div>
                        <h3 className={`px-3 text-sm font-semibold text-white/40 mb-2 transition-all duration-300 ${collapsed ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>ระบบ</h3>
                        <div className="space-y-1">
                            <Link to="/settings" className={getLinkClass('/settings')} title={collapsed ? "การตั้งค่า" : ""}>
                                <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">settings</span>
                                <span className={`text-base whitespace-nowrap transition-all duration-300 ${collapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'}`}>การตั้งค่า</span>
                            </Link>
                            <Link to="/security" className={getLinkClass('/security')} title={collapsed ? "ความปลอดภัย" : ""}>
                                <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">security</span>
                                <span className={`text-base whitespace-nowrap transition-all duration-300 ${collapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'}`}>ความปลอดภัย</span>
                            </Link>
                        </div>
                    </div>
                </nav>

                {/* Footer */}
                <div className="p-4 border-t border-white/10 mt-auto space-y-1">
                    <Link to="/support" className={getLinkClass('/support')} title={collapsed ? "ศูนย์ช่วยเหลือ" : ""}>
                        <span className="material-symbols-outlined text-[20px]">help</span>
                        <span className={`text-base whitespace-nowrap transition-all duration-300 ${collapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'}`}>ศูนย์ช่วยเหลือ</span>
                    </Link>
                    <button className={`w-full flex items-center ${collapsed ? 'justify-center px-2' : 'gap-3 px-3'} py-2.5 rounded-lg text-white/70 hover:bg-red-500/20 hover:text-red-200 font-medium transition-all mt-2 group`} title={collapsed ? "ออกจากระบบ" : ""}>
                        <span className="material-symbols-outlined text-[20px]">logout</span>
                        <span className={`text-base whitespace-nowrap transition-all duration-300 ${collapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'}`}>ออกจากระบบ</span>
                    </button>
                </div>
            </aside>
        </>
    );
};

const Header = ({ setMobileOpen, collapsed, setCollapsed }: { setMobileOpen: (o: boolean) => void, collapsed: boolean, setCollapsed: (c: boolean) => void }) => {
    const [activePopup, setActivePopup] = useState<string | null>(null);
    const searchRef = useRef<HTMLDivElement>(null);
    const notifyRef = useRef<HTMLDivElement>(null);
    const appsRef = useRef<HTMLDivElement>(null);
    const userRef = useRef<HTMLDivElement>(null);

    const togglePopup = (name: string) => {
        setActivePopup(activePopup === name ? null : name);
    };

    // Close popups when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;
            if (
                !searchRef.current?.contains(target) &&
                !notifyRef.current?.contains(target) &&
                !appsRef.current?.contains(target) &&
                !userRef.current?.contains(target)
            ) {
                setActivePopup(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className="sticky-header h-16 flex items-center justify-between px-6 shrink-0 bg-white/95 backdrop-blur-sm border-b border-slate-200/50 shadow-sm">
            <div className="flex items-center gap-4 flex-1">
                {/* Mobile Menu Button */}
                <button 
                    onClick={() => setMobileOpen(true)}
                    className="md:hidden text-slate-500 hover:text-primary p-2 rounded-md hover:bg-slate-100 transition-colors"
                >
                    <span className="material-symbols-outlined">menu</span>
                </button>
                
                {/* Desktop Collapse Button */}
                <button 
                    onClick={() => setCollapsed(!collapsed)}
                    className="hidden md:flex items-center justify-center text-slate-500 hover:text-primary p-2 rounded-md hover:bg-slate-100 transition-colors mr-2"
                >
                    <span className="material-symbols-outlined">{collapsed ? 'menu' : 'menu_open'}</span>
                </button>

                <h2 className="text-slate-800 text-lg font-bold tracking-tight hidden sm:block ml-1">ระบบจัดการองค์กร</h2>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                {/* Search */}
                <div className="relative" ref={searchRef}>
                    <button 
                        onClick={() => togglePopup('search')}
                        className={`p-2 transition-colors rounded-lg ${activePopup === 'search' ? 'bg-blue-50 text-primary' : 'text-slate-500 hover:text-primary hover:bg-slate-100'}`}
                    >
                        <span className="material-symbols-outlined text-[24px]">search</span>
                    </button>
                    {activePopup === 'search' && (
                        <div className="absolute right-0 top-full mt-2 w-full sm:w-[500px] bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 z-50 animate-in zoom-in-95 fade-in slide-in-from-top-2 duration-200">
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <span className="material-symbols-outlined text-slate-400">search</span>
                                </span>
                                <input 
                                    type="text" 
                                    className="block w-full pl-12 pr-4 py-3 border border-slate-200 rounded-xl leading-5 bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all shadow-sm" 
                                    placeholder="ค้นหาทุกอย่างในระบบ..." 
                                    autoFocus
                                />
                            </div>
                            <div className="mt-6">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">แนะนำ</h4>
                                <ul className="space-y-2">
                                    <li><button className="flex items-center gap-3 w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary rounded-lg transition-colors"><span className="material-symbols-outlined text-sm text-slate-400">history</span> โครงการ Apollo</button></li>
                                    <li><button className="flex items-center gap-3 w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary rounded-lg transition-colors"><span className="material-symbols-outlined text-sm text-slate-400">description</span> รายงานการเงิน Q3</button></li>
                                    <li><button className="flex items-center gap-3 w-full text-left px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary rounded-lg transition-colors"><span className="material-symbols-outlined text-sm text-slate-400">person</span> Alex Morgan</button></li>
                                </ul>
                            </div>
                        </div>
                    )}
                </div>

                {/* Notifications */}
                <div className="relative" ref={notifyRef}>
                    <button 
                        onClick={() => togglePopup('notifications')}
                        className={`relative p-2 transition-colors rounded-lg ${activePopup === 'notifications' ? 'bg-blue-50 text-primary' : 'text-slate-500 hover:text-primary hover:bg-slate-100'}`}
                    >
                        <span className="material-symbols-outlined text-[24px]">notifications</span>
                        <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
                    </button>
                    {activePopup === 'notifications' && (
                        <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                                <h3 className="font-semibold text-slate-800">การแจ้งเตือน</h3>
                                <button className="text-xs text-primary font-medium hover:underline">อ่านทั้งหมด</button>
                            </div>
                            <div className="max-h-80 overflow-y-auto">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer relative group">
                                        <div className="flex gap-3">
                                            <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                                                <span className="material-symbols-outlined text-sm">mail</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-slate-800">มีการอัปเดตระบบใหม่</p>
                                                <p className="text-xs text-slate-500 mt-0.5">เวอร์ชัน 1.2.1 รวมแพตช์ความปลอดภัย</p>
                                                <p className="text-[10px] text-slate-400 mt-1">2 ชั่วโมงที่แล้ว</p>
                                            </div>
                                            <div className="absolute top-4 right-4 h-2 w-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="p-2 text-center bg-slate-50/50">
                                <button className="text-xs font-medium text-slate-600 hover:text-primary py-1">ดูการแจ้งเตือนทั้งหมด</button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Apps Portal */}
                <div className="relative" ref={appsRef}>
                    <button 
                        onClick={() => togglePopup('apps')}
                        className={`p-2 transition-colors rounded-lg ${activePopup === 'apps' ? 'bg-blue-50 text-primary' : 'text-slate-500 hover:text-primary hover:bg-slate-100'}`}
                    >
                        <span className="material-symbols-outlined text-[24px]">apps</span>
                    </button>
                    {activePopup === 'apps' && (
                        <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                            <h3 className="font-semibold text-slate-800 mb-3 px-1">แอปพลิเคชัน</h3>
                            <div className="grid grid-cols-4 gap-2 mb-4">
                                {[
                                    { name: 'Jira', icon: 'bug_report', color: 'text-blue-600' },
                                    { name: 'Slack', icon: 'forum', color: 'text-purple-600' },
                                    { name: 'Drive', icon: 'cloud_queue', color: 'text-green-600' },
                                    { name: 'Mail', icon: 'mail', color: 'text-red-600' },
                                    { name: 'Cal', icon: 'calendar_month', color: 'text-blue-500' },
                                    { name: 'Meet', icon: 'video_camera_front', color: 'text-teal-600' },
                                    { name: 'HR', icon: 'badge', color: 'text-orange-600' },
                                    { name: 'CRM', icon: 'handshake', color: 'text-indigo-600' }
                                ].map((app) => (
                                    <button key={app.name} className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-slate-50 transition-colors group">
                                        <div className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-white group-hover:border-primary/20 group-hover:shadow-md flex items-center justify-center transition-all">
                                            <span className={`material-symbols-outlined ${app.color} text-2xl group-hover:scale-110 transition-transform`}>{app.icon}</span>
                                        </div>
                                        <span className="text-[11px] font-medium text-slate-600 mt-1.5">{app.name}</span>
                                    </button>
                                ))}
                            </div>
                            <button className="w-full py-2.5 bg-slate-50 hover:bg-primary hover:text-white text-primary font-bold text-sm rounded-lg transition-all border border-slate-200 hover:border-primary shadow-sm flex items-center justify-center gap-2">
                                ไปยัง SSO Portal <span className="material-symbols-outlined text-sm">open_in_new</span>
                            </button>
                        </div>
                    )}
                </div>

                <div className="h-8 w-[1px] bg-slate-200 hidden sm:block"></div>

                {/* User Profile */}
                <div className="relative" ref={userRef}>
                    <button 
                        onClick={() => togglePopup('user')}
                        className="flex items-center gap-3 group pl-2"
                    >
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-semibold text-slate-800 leading-none group-hover:text-primary transition-colors">Alex Morgan</p>
                            <p className="text-[11px] font-medium text-slate-500 mt-1 uppercase">ผู้ดูแลระบบ</p>
                        </div>
                        <div className="h-10 w-10 rounded-full border-2 border-slate-200 p-0.5 group-hover:border-primary transition-all bg-white overflow-hidden">
                            <img src="https://picsum.photos/100/100" alt="User" className="h-full w-full rounded-full object-cover" />
                        </div>
                    </button>
                    
                    {activePopup === 'user' && (
                        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                            <div className="p-4 bg-slate-50/50 border-b border-slate-100">
                                <p className="font-semibold text-slate-800">Alex Morgan</p>
                                <p className="text-xs text-slate-500">alex.morgan@enterprise.com</p>
                            </div>
                            <div className="p-2">
                                <Link to="/profile" className="flex items-center gap-3 w-full px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-primary rounded-lg transition-colors" onClick={() => setActivePopup(null)}>
                                    <span className="material-symbols-outlined text-[20px]">person</span>
                                    ข้อมูลส่วนตัว
                                </Link>
                                <Link to="/settings" className="flex items-center gap-3 w-full px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-primary rounded-lg transition-colors" onClick={() => setActivePopup(null)}>
                                    <span className="material-symbols-outlined text-[20px]">settings</span>
                                    ตั้งค่าบัญชี
                                </Link>
                            </div>
                            <div className="p-2 border-t border-slate-100">
                                <button className="flex items-center gap-3 w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                    <span className="material-symbols-outlined text-[20px]">logout</span>
                                    ออกจากระบบ
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

// --- Breadcrumbs Helper ---
const Breadcrumbs = ({ items }: { items: { label: string, to?: string }[] }) => (
    <nav className="sticky-breadcrumb bg-white/95 backdrop-blur-sm border-b border-slate-200 px-6 py-3 flex items-center justify-between shadow-sm z-30 transition-all">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <Link to="/" className="hover:text-primary transition-colors">หน้าหลัก</Link>
            {items.map((item, idx) => (
                <React.Fragment key={idx}>
                    <span className="material-symbols-outlined text-sm text-slate-400">chevron_right</span>
                    {item.to ? (
                        <Link to={item.to} className="hover:text-primary transition-colors">{item.label}</Link>
                    ) : (
                        <span className="text-slate-800 font-bold">{item.label}</span>
                    )}
                </React.Fragment>
            ))}
        </div>
        {/* Optional Action Area in Breadcrumb */}
        <div id="breadcrumb-actions"></div>
    </nav>
);

const Footer = () => (
    <footer className="bg-white border-t border-slate-200 px-6 py-4 flex flex-col md:flex-row items-center justify-between shrink-0 shadow-[0_-2px_10px_rgba(0,0,0,0.02)] mt-auto">
        <div className="text-sm font-medium text-slate-500 mb-2 md:mb-0">
            © 2024 ลิขสิทธิ์ถูกต้อง <span className="mx-2 text-slate-300">|</span> เวอร์ชัน 1.2.0
        </div>
        <div className="text-sm font-bold text-slate-400">
            พัฒนาโดย [ชื่อหน่วยงาน]
        </div>
    </footer>
);

export default function App() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    return (
        <HashRouter>
            <div className="flex h-screen overflow-hidden bg-slate-50 font-sans">
                <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} collapsed={sidebarCollapsed} />
                
                <main className="flex-1 flex flex-col min-w-0 relative">
                    <Header setMobileOpen={setMobileOpen} collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />
                    
                    {/* Content Scroll Area */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col scroll-smooth">
                        <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/support" element={<SupportHub />} />
                            <Route path="/profile" element={<UserProfile />} />
                            <Route path="/documentation" element={<Documentation />} />
                            <Route path="/settings" element={<Settings />} />
                            <Route path="/projects" element={<Projects />} />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                        <Footer />
                    </div>
                </main>
            </div>
        </HashRouter>
    );
}

// Exporting Breadcrumb to be used by pages
export { Breadcrumbs };