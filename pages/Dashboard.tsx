import React from 'react';
import { Breadcrumbs } from '../App';
import { RechartsWrapper } from '../components/RechartsWrapper';

export const Dashboard = () => {
    return (
        <>
            <Breadcrumbs items={[{ label: 'ภาพรวมแดชบอร์ด' }]} />
            <div className="p-6 space-y-6">
                
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-white border border-slate-200 rounded-xl p-6 relative overflow-hidden group shadow-sm hover:shadow-md transition-shadow">
                        <div className="absolute -right-4 -top-4 text-primary/5 transition-transform group-hover:scale-110 duration-500">
                            <span className="material-symbols-outlined text-8xl">group</span>
                        </div>
                        <p className="text-sm font-medium text-slate-500">ผู้ใช้งานทั้งหมด</p>
                        <div className="mt-2 flex items-baseline gap-2">
                            <h3 className="text-3xl font-bold text-slate-800">12,450</h3>
                            <span className="flex items-center text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full text-xs font-bold">
                                <span className="material-symbols-outlined text-sm mr-0.5">trending_up</span>
                                +12%
                            </span>
                        </div>
                        <p className="text-sm text-slate-400 mt-3 font-medium">เทียบกับเดือนที่แล้ว (11,116)</p>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-6 relative overflow-hidden group shadow-sm hover:shadow-md transition-shadow">
                        <div className="absolute -right-4 -top-4 text-amber-500/5 transition-transform group-hover:scale-110 duration-500">
                            <span className="material-symbols-outlined text-8xl">layers</span>
                        </div>
                        <p className="text-sm font-medium text-slate-500">โครงการที่ทำอยู่</p>
                        <div className="mt-2 flex items-baseline gap-2">
                            <h3 className="text-3xl font-bold text-slate-800">84</h3>
                            <span className="flex items-center text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full text-xs font-bold">
                                <span className="material-symbols-outlined text-sm mr-0.5">priority_high</span>
                                วิกฤต (5)
                            </span>
                        </div>
                        <p className="text-sm text-slate-400 mt-3 font-medium">5 โครงการใกล้ถึงกำหนดส่งในสัปดาห์นี้</p>
                    </div>

                    <div className="bg-white border border-primary/10 rounded-xl p-6 relative overflow-hidden group lg:col-span-1 md:col-span-2 shadow-sm hover:shadow-md transition-shadow">
                        <div className="absolute -right-4 -top-4 text-primary/5 transition-transform group-hover:scale-110 duration-500">
                            <span className="material-symbols-outlined text-8xl">speed</span>
                        </div>
                        <p className="text-sm font-medium text-primary">สถานะระบบ</p>
                        <div className="mt-2 flex items-baseline gap-2">
                            <h3 className="text-3xl font-bold text-slate-800">99.9%</h3>
                            <span className="flex items-center text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full text-xs font-bold">
                                <span className="material-symbols-outlined text-sm mr-0.5">check_circle</span>
                                ปกติ
                            </span>
                        </div>
                        <p className="text-sm text-slate-400 mt-3 font-medium">ความพร้อมใช้งานเฉลี่ย 24 ชม. ล่าสุด</p>
                    </div>
                </div>

                {/* Chart Section */}
                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                        <div>
                            <h4 className="text-xl font-bold text-slate-800">ดัชนีผลการดำเนินงานรายเดือน</h4>
                            <p className="text-sm text-slate-500 mt-1">ภาพรวมการเติบโตสำหรับปีงบประมาณปัจจุบัน</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-200">
                                <button className="px-3 py-1 text-xs font-bold rounded-md bg-white text-primary shadow-sm border border-slate-200 transition-all">เส้น</button>
                                <button className="px-3 py-1 text-xs font-medium text-slate-500 hover:text-slate-700 transition-all">แท่ง</button>
                            </div>
                            <button className="p-2 bg-slate-50 text-slate-500 rounded-lg border border-slate-200 hover:bg-slate-100 transition-all">
                                <span className="material-symbols-outlined text-lg">download</span>
                            </button>
                        </div>
                    </div>
                    <div className="relative h-[300px] w-full">
                        <RechartsWrapper />
                    </div>
                </div>
            </div>
        </>
    );
};