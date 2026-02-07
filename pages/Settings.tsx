import React from 'react';
import { Breadcrumbs } from '../App';

export const Settings = () => {
    return (
        <>
            <Breadcrumbs items={[{ label: 'การตั้งค่า' }]} />
            <div className="p-6 space-y-6">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-6"><h1 className="text-3xl font-bold text-slate-900">การตั้งค่าทั่วไป</h1></div>
                    
                    <div className="flex flex-col lg:flex-row gap-6">
                        <div className="w-full lg:w-64 flex-shrink-0">
                            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden sticky top-24">
                                <nav className="flex flex-col py-2">
                                    {[
                                        { icon: 'manage_accounts', label: 'โปรไฟล์' },
                                        { icon: 'notifications', label: 'การแจ้งเตือน' },
                                        { icon: 'lock', label: 'ความปลอดภัย' },
                                        { icon: 'tune', label: 'การปรับแต่ง' }
                                    ].map((item, idx) => (
                                        <a key={item.label} href="#" className={`flex items-center gap-3 px-4 py-3 border-l-4 ${idx === 3 ? 'bg-primary/5 border-primary text-primary font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-transparent'}`}>
                                            <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                                            <span className="text-sm">{item.label}</span>
                                        </a>
                                    ))}
                                </nav>
                            </div>
                        </div>

                        <div className="flex-1">
                            <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 sm:p-8">
                                <div className="mb-8 pb-6 border-b border-slate-100">
                                    <h2 className="text-xl font-bold text-slate-800">การตั้งค่าทั่วไป</h2>
                                    <p className="text-sm text-slate-500 mt-1">จัดการการกำหนดค่าระบบและการตั้งค่าส่วนกลางของคุณ</p>
                                </div>
                                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">ชื่อระบบ</label>
                                        <div className="relative">
                                            <input className="block w-full rounded-lg border-slate-200 bg-slate-50 pl-10 pr-3 py-2.5 text-sm text-slate-800 focus:border-primary focus:ring-primary/20 focus:bg-white transition-all shadow-sm" type="text" defaultValue="Enterprise Management System"/>
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><span className="material-symbols-outlined text-slate-400 text-[20px]">badge</span></div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">ภาษาเริ่มต้น</label>
                                        <div className="relative">
                                            <select className="block w-full rounded-lg border-slate-200 bg-slate-50 pl-10 pr-10 py-2.5 text-sm text-slate-800 focus:border-primary focus:ring-primary/20 focus:bg-white transition-all shadow-sm appearance-none">
                                                <option>English (US)</option>
                                                <option>ไทย (TH)</option>
                                            </select>
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><span className="material-symbols-outlined text-slate-400 text-[20px]">language</span></div>
                                            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none"><span className="material-symbols-outlined text-slate-400 text-sm">expand_more</span></div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                                        <div>
                                            <label className="text-sm font-medium text-slate-800 block">โหมดปิดปรับปรุง</label>
                                            <p className="text-xs text-slate-500 mt-0.5">ปิดการเข้าถึงชั่วคราวสำหรับผู้ใช้ทั่วไป</p>
                                        </div>
                                        <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                                            <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-slate-300 shadow-sm transition-all duration-300 left-0"/>
                                            <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-300 cursor-pointer transition-colors duration-300"></label>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">คำอธิบายระบบ</label>
                                        <div className="relative">
                                            <textarea className="block w-full rounded-lg border-slate-200 bg-slate-50 p-3 pl-10 text-sm text-slate-800 focus:border-primary focus:ring-primary/20 focus:bg-white transition-all shadow-sm h-32 resize-none" defaultValue="Internal enterprise resource planning and management console for global operations."></textarea>
                                            <div className="absolute top-3 left-3 pointer-events-none"><span className="material-symbols-outlined text-slate-400 text-[20px]">description</span></div>
                                        </div>
                                    </div>

                                    <div className="pt-6 mt-8 border-t border-slate-100 flex items-center justify-end gap-3">
                                        <button className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 hover:text-slate-800 transition-colors">ยกเลิก</button>
                                        <button className="px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-medium shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all">บันทึกการเปลี่ยนแปลง</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
                .toggle-checkbox:checked { right: 0; border-color: #135bec; }
                .toggle-checkbox:checked + .toggle-label { background-color: #135bec; }
            `}</style>
        </>
    );
};