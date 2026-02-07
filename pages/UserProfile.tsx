import React from 'react';
import { Breadcrumbs } from '../App';

export const UserProfile = () => {
    return (
        <>
            <Breadcrumbs items={[{ label: 'ข้อมูลผู้ใช้' }]} />
            <div className="p-6 space-y-6">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-slate-800">การตั้งค่าข้อมูลผู้ใช้</h1>
                    <p className="text-slate-500 text-sm mt-1">จัดการข้อมูลบัญชีและการตั้งค่าความปลอดภัยของคุณ</p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                    <div className="h-32 bg-gradient-to-r from-blue-100 to-indigo-100 relative">
                        <button className="absolute bottom-4 right-6 bg-white/80 hover:bg-white text-slate-700 text-xs font-bold py-2 px-4 rounded-lg shadow-sm backdrop-blur-sm transition-all flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm">edit</span> แก้ไขหน้าปก
                        </button>
                    </div>
                    <div className="px-8 pb-8">
                        <div className="relative flex justify-between items-end -mt-12 mb-6">
                            <div className="flex items-end gap-6">
                                <div className="h-24 w-24 rounded-full border-4 border-white shadow-md bg-white p-0.5 relative z-10">
                                    <img src="https://picsum.photos/100/100" className="h-full w-full rounded-full object-cover" alt="Profile" />
                                    <button className="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full shadow-md hover:bg-blue-700 transition-colors border-2 border-white">
                                        <span className="material-symbols-outlined text-[16px]">photo_camera</span>
                                    </button>
                                </div>
                                <div className="pb-1 mb-1">
                                    <h2 className="text-2xl font-bold text-slate-800">Alex Morgan</h2>
                                    <p className="text-sm font-medium text-slate-500">ผู้ดูแลระบบ</p>
                                </div>
                            </div>
                            <div className="flex gap-3 mb-1">
                                <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">ยกเลิก</button>
                                <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium shadow-sm hover:bg-blue-700 transition-colors">บันทึกการเปลี่ยนแปลง</button>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2 space-y-6">
                                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-primary">person</span> ข้อมูลส่วนตัว
                                        </h3>
                                        <button className="text-primary text-sm font-medium hover:underline">แก้ไข</button>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {[
                                            { label: 'ชื่อ-นามสกุล', value: 'Alex Morgan' },
                                            { label: 'ที่อยู่อีเมล', value: 'alex.morgan@enterprise.com' },
                                            { label: 'เบอร์โทรศัพท์', value: '+1 (555) 123-4567' },
                                            { label: 'แผนก', value: 'System Administration' }
                                        ].map((field) => (
                                            <div key={field.label} className="space-y-1">
                                                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{field.label}</label>
                                                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 text-sm font-medium">{field.value}</div>
                                            </div>
                                        ))}
                                        <div className="col-span-1 md:col-span-2 space-y-1">
                                            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">ประวัติย่อ</label>
                                            <textarea 
                                                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 text-sm font-medium h-24 resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                                defaultValue="ผู้ดูแลระบบที่มีประสบการณ์มากกว่า 10 ปีในการจัดการเครือข่ายองค์กรและโครงสร้างพื้นฐานระบบคลาวด์"
                                            ></textarea>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-6">
                                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
                                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-6">
                                        <span className="material-symbols-outlined text-primary">security</span> การตั้งค่าความปลอดภัย
                                    </h3>
                                    <div className="space-y-5">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-semibold text-slate-700">เปลี่ยนรหัสผ่าน</p>
                                                <p className="text-xs text-slate-500 mt-0.5">เปลี่ยนล่าสุดเมื่อ 3 เดือนที่แล้ว</p>
                                            </div>
                                            <button className="text-primary border border-primary/20 hover:bg-primary/5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors">อัปเดต</button>
                                        </div>
                                        <hr className="border-slate-100"/>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-semibold text-slate-700">ยืนยันตัวตน 2 ขั้นตอน</p>
                                                <p className="text-xs text-slate-500 mt-0.5">เพิ่มความปลอดภัยให้บัญชี</p>
                                            </div>
                                            <div className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none bg-emerald-500">
                                                <span className="translate-x-5 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
                                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-6">
                                        <span className="material-symbols-outlined text-primary">history</span> กิจกรรมล่าสุด
                                    </h3>
                                    <div className="space-y-4">
                                        {[
                                            { icon: 'login', color: 'blue', title: 'เข้าสู่ระบบจาก Chrome', desc: 'Windows • NY, USA', time: '2 นาทีที่แล้ว' },
                                            { icon: 'key', color: 'purple', title: 'เปลี่ยนรหัสผ่าน', desc: 'ตรวจสอบความปลอดภัย', time: '3 วันที่แล้ว' },
                                            { icon: 'folder_shared', color: 'amber', title: 'ให้สิทธิ์เข้าถึงโครงการ', desc: 'โครงการ: Finance Alpha', time: '1 สัปดาห์ที่แล้ว' }
                                        ].map((log) => (
                                            <div key={log.title} className="flex gap-3">
                                                <div className={`mt-1 bg-${log.color}-50 p-1.5 rounded-full h-fit shrink-0`}>
                                                    <span className={`material-symbols-outlined text-${log.color}-600 text-sm`}>{log.icon}</span>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-slate-700">{log.title}</p>
                                                    <p className="text-xs text-slate-500 mt-0.5">{log.desc}</p>
                                                    <p className="text-[10px] text-slate-400 mt-1">{log.time}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};