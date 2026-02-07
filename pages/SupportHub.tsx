import React from 'react';
import { Breadcrumbs } from '../App';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => (
    <details className="group bg-slate-50 rounded-lg open:bg-white open:ring-1 open:ring-slate-200 open:shadow-sm transition-all duration-200">
        <summary className="flex items-center justify-between cursor-pointer p-4 font-medium text-slate-700 hover:text-primary transition-colors">
            <span className="text-base">{question}</span>
            <span className="material-symbols-outlined text-slate-400 group-open:rotate-180 transition-transform">expand_more</span>
        </summary>
        <div className="px-4 pb-4 text-slate-600 text-sm leading-relaxed border-t border-transparent group-open:border-slate-100 pt-2">
            {answer}
        </div>
    </details>
);

export const SupportHub = () => {
    return (
        <>
            <Breadcrumbs items={[{ label: 'ศูนย์ช่วยเหลือ' }]} />
            <div className="p-6">
                <div className="max-w-7xl mx-auto space-y-10">
                    <div className="text-center py-8">
                        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">ศูนย์ช่วยเหลือ & คำถามที่พบบ่อย</h1>
                        <p className="text-slate-500 mb-8">เราพร้อมช่วยเหลือ ค้นหาคำตอบหรือเลือกหัวข้อทั่วไป</p>
                        <div className="relative max-w-2xl mx-auto group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <span className="material-symbols-outlined text-slate-400 text-2xl group-focus-within:text-primary transition-colors">search</span>
                            </div>
                            <input 
                                className="block w-full pl-12 pr-4 py-4 bg-white border-0 ring-1 ring-slate-200 rounded-xl text-lg shadow-sm placeholder:text-slate-400 focus:ring-2 focus:ring-primary focus:shadow-md transition-all" 
                                placeholder="เราจะช่วยคุณได้อย่างไรบ้าง?" 
                                type="text"
                            />
                            <button className="absolute inset-y-2 right-2 px-4 bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium rounded-lg text-sm transition-colors">
                                ค้นหา
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: 'confirmation_number', color: 'blue', title: 'ส่งคำร้อง', desc: 'แจ้งปัญหาหรือขอความช่วยเหลือโดยตรง', link: 'สร้างตั๋ว' },
                            { icon: 'menu_book', color: 'emerald', title: 'ฐานความรู้', desc: 'ค้นหาเอกสารและคู่มือการใช้งานอย่างละเอียด', link: 'อ่านคู่มือ' },
                            { icon: 'support_agent', color: 'purple', title: 'แชทสด', desc: 'พูดคุยกับเจ้าหน้าที่ของเราได้แบบเรียลไทม์', link: 'เริ่มแชท' },
                            { icon: 'forum', color: 'orange', title: 'ชุมชนผู้ใช้', desc: 'เชื่อมต่อกับผู้ใช้อื่นและแบ่งปันเคล็ดลับ', link: 'เข้าร่วมสนทนา' }
                        ].map((item) => (
                            <div key={item.title} className={`bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-${item.color}-200 transition-all group cursor-pointer`}>
                                <div className={`w-12 h-12 rounded-lg bg-${item.color}-50 text-${item.color}-600 flex items-center justify-center mb-4 group-hover:bg-${item.color}-600 group-hover:text-white transition-colors`}>
                                    <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                                <p className="text-sm text-slate-500 mb-4">{item.desc}</p>
                                <span className={`text-sm font-semibold text-${item.color}-600 flex items-center gap-1 group-hover:underline`}>
                                    {item.link} <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
                        <div className="mb-6 pb-6 border-b border-slate-100 flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">คำถามที่พบบ่อย</h2>
                                <p className="text-slate-500 mt-1">คำตอบด่วนสำหรับคำถามทั่วไป</p>
                            </div>
                            <button className="hidden sm:block text-sm text-primary font-medium hover:underline">ดูคำถามทั้งหมด</button>
                        </div>
                        
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-slate-400">manage_accounts</span> การจัดการบัญชี
                                </h3>
                                <div className="space-y-3">
                                    <FAQItem question="ฉันจะรีเซ็ตรหัสผ่านได้อย่างไร?" answer='ในการรีเซ็ตรหัสผ่าน ให้ไปที่หน้าเข้าสู่ระบบแล้วคลิก "ลืมรหัสผ่าน" กรอกที่อยู่อีเมลของคุณ แล้วคุณจะได้รับลิงก์เพื่อสร้างรหัสผ่านใหม่' />
                                    <FAQItem question="ฉันจะอัปเดตข้อมูลโปรไฟล์ได้อย่างไร?" answer="ไปที่โปรไฟล์ผู้ใช้ของคุณโดยคลิกที่รูปโปรไฟล์มุมขวาบน เลือก 'ข้อมูลส่วนตัว' เพื่อแก้ไขรายละเอียดการติดต่อ" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-slate-400">receipt_long</span> การเรียกเก็บเงิน
                                </h3>
                                <div className="space-y-3">
                                    <FAQItem question="ฉันจะหาใบแจ้งหนี้ได้ที่ไหน?" answer="ใบแจ้งหนี้อยู่ในส่วน 'การเรียกเก็บเงิน' ภายใต้การตั้งค่าระบบ" />
                                    <FAQItem question="ฉันจะเปลี่ยนวิธีการชำระเงินได้อย่างไร?" answer="ไปที่ การเรียกเก็บเงิน > วิธีการชำระเงิน คุณสามารถเพิ่มบัตรเครดิตใหม่หรือเชื่อมโยงบัญชีธนาคารได้" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};