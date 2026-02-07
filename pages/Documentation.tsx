import React from 'react';
import { Breadcrumbs } from '../App';
import { Link } from 'react-router-dom';

export const Documentation = () => {
    return (
        <>
            <Breadcrumbs items={[{ label: 'เอกสาร', to: '/documents' }, { label: 'เริ่มต้นใช้งาน' }]} />
            <div className="p-6">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">บทนำสู่ระบบจัดการองค์กร</h1>
                        <div className="flex items-center gap-3">
                            <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-all shadow-sm">
                                <span className="material-symbols-outlined text-lg">share</span> แชร์
                            </button>
                            <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-md shadow-blue-500/20 hover:shadow-blue-500/30 transition-all">
                                <span className="material-symbols-outlined text-lg">download</span> ดาวน์โหลด PDF
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-8">
                        <div className="flex-1">
                            <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-8 sm:p-10 lg:p-12">
                                <div className="flex items-center gap-4 text-sm text-slate-500 mb-8 pb-8 border-b border-slate-100">
                                    <div className="flex items-center gap-2"><span className="material-symbols-outlined text-lg">schedule</span> อ่าน 15 นาที</div>
                                    <div className="flex items-center gap-2"><span className="material-symbols-outlined text-lg">calendar_today</span> 24 ต.ค. 2023</div>
                                    <div className="flex items-center gap-2 ml-auto">
                                        <div className="flex -space-x-2">
                                            <div className="h-6 w-6 rounded-full bg-slate-200 border-2 border-white"></div>
                                            <div className="h-6 w-6 rounded-full bg-slate-300 border-2 border-white"></div>
                                        </div>
                                        <span>ผู้เขียน 2 คน</span>
                                    </div>
                                </div>
                                
                                <article className="prose prose-slate max-w-none font-sans">
                                    <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                                        ยินดีต้อนรับสู่ระบบจัดการองค์กร (EMS) คู่มือนี้จะให้ภาพรวมที่ครอบคลุมเกี่ยวกับฟังก์ชันหลัก สถาปัตยกรรม และแนวทางปฏิบัติที่ดีที่สุด
                                    </p>
                                    
                                    <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">1. ภาพรวมระบบ</h2>
                                    <p className="text-slate-600 mb-6 leading-relaxed">
                                        ระบบจัดการองค์กร (EMS) ได้รับการออกแบบมาเพื่อเพิ่มประสิทธิภาพเวิร์กโฟลว์ขององค์กรโดยการบูรณาการการจัดการโครงการ การจัดสรรทรัพยากร และการรายงานทางการเงิน
                                    </p>
                                    
                                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8 rounded-r-lg">
                                        <p className="text-blue-800 text-sm font-medium m-0">
                                            <strong>หมายเหตุ:</strong> การเข้าถึงโมดูลบางอย่างขึ้นอยู่กับสิทธิ์บทบาทที่คุณได้รับมอบหมาย
                                        </p>
                                    </div>

                                    <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">2. เริ่มต้นใช้งาน</h2>
                                    <p className="text-slate-600 mb-4 leading-relaxed">
                                        ในการเริ่มใช้งานแพลตฟอร์ม โปรดตรวจสอบให้แน่ใจว่าคุณได้ผ่านการฝึกอบรมความปลอดภัยภาคบังคับแล้ว
                                    </p>
                                    <ul className="list-disc pl-6 mb-6 text-slate-600 space-y-2">
                                        <li>ไปที่ <strong>การตั้งค่า &gt; โปรไฟล์</strong></li>
                                        <li>ตรวจสอบข้อมูลการติดต่อของคุณ</li>
                                        <li>ตั้งค่าการยืนยันตัวตนแบบสองปัจจัย (2FA)</li>
                                    </ul>

                                    <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">3. โมดูลหลัก</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 not-prose">
                                        <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors">
                                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                                                <span className="material-symbols-outlined">dashboard</span>
                                            </div>
                                            <h4 className="font-bold text-slate-900 mb-2">แดชบอร์ด</h4>
                                            <p className="text-sm text-slate-500">มุมมองรวมของ KPI</p>
                                        </div>
                                        <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors">
                                            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 mb-4">
                                                <span className="material-symbols-outlined">work</span>
                                            </div>
                                            <h4 className="font-bold text-slate-900 mb-2">การจัดการโครงการ</h4>
                                            <p className="text-sm text-slate-500">เครื่องมือสำหรับการวางแผนและการดำเนินการ</p>
                                        </div>
                                    </div>
                                </article>
                            </div>
                        </div>

                        <div className="w-full lg:w-64 flex-shrink-0">
                            <div className="sticky top-24">
                                <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden p-5">
                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">ในหน้านี้</h3>
                                    <nav className="flex flex-col space-y-1">
                                        <a href="#" className="text-sm text-primary font-medium pl-3 border-l-2 border-primary">ภาพรวมระบบ</a>
                                        <a href="#" className="text-sm text-slate-600 hover:text-slate-900 pl-3 border-l-2 border-transparent hover:border-slate-300">เริ่มต้นใช้งาน</a>
                                        <a href="#" className="text-sm text-slate-600 hover:text-slate-900 pl-3 border-l-2 border-transparent hover:border-slate-300">โมดูลหลัก</a>
                                    </nav>
                                    <div className="mt-8 pt-6 border-t border-slate-100">
                                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">แหล่งข้อมูล</h4>
                                        <ul className="space-y-3">
                                            {['เอกสาร API', 'วิดีโอสอนการใช้งาน', 'ชุมชนผู้ใช้'].map(item => (
                                                <li key={item}><a href="#" className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary"><span className="material-symbols-outlined text-lg text-slate-400">arrow_right</span> {item}</a></li>
                                            ))}
                                        </ul>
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