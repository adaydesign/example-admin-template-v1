import React from 'react';
import { Breadcrumbs } from '../App';

export const Projects = () => {
    return (
        <>
            <Breadcrumbs items={[{ label: 'รายงาน', to: '/reports' }, { label: 'การวิเคราะห์' }]} />
            <div className="flex-1">
                <div className="px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold text-slate-800">ข้อมูลการวิเคราะห์โครงการ</h1>
                    <div className="flex gap-2">
                        <button className="text-sm font-medium px-4 py-2 rounded-lg bg-white border border-slate-300 text-slate-700 shadow-sm hover:bg-slate-50 transition-all flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg">download</span> ส่งออก
                        </button>
                        <button className="text-sm font-bold uppercase tracking-wider px-4 py-2 rounded-lg bg-primary text-white shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all active:translate-y-0 flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg">add</span> เพิ่มโครงการ
                        </button>
                    </div>
                </div>

                <div className="px-6 pb-6 space-y-6">
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="relative w-full md:w-96">
                            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="material-symbols-outlined text-slate-400 text-xl">search</span>
                            </span>
                            <input className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition-all" placeholder="ค้นหาโครงการ, ลูกค้า..." type="text"/>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                            {['ช่วงวันที่', 'สถานะ', 'ตัวกรองเพิ่มเติม'].map(filter => (
                                <button key={filter} className="inline-flex items-center px-4 py-2 border border-slate-300 shadow-sm text-sm font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50">
                                    <span className="material-symbols-outlined text-lg mr-2 text-slate-500">filter_list</span> {filter}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        {['ชื่อโครงการ', 'สถานะ', 'หัวหน้าทีม', 'วันที่เริ่ม', 'งบประมาณ'].map((header) => (
                                            <th key={header} className="px-6 py-4 text-left text-sm font-bold text-slate-500 cursor-pointer hover:text-primary group select-none">
                                                <div className="flex items-center gap-1">
                                                    {header}
                                                    <span className="material-symbols-outlined text-sm opacity-50 group-hover:opacity-100">unfold_more</span>
                                                </div>
                                            </th>
                                        ))}
                                        <th className="px-6 py-4 text-right text-sm font-bold text-slate-500">จัดการ</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-200">
                                    {[
                                        { name: 'Apollo Redesign', sub: 'UI/UX Overhaul', status: 'กำลังดำเนินการ', statusColor: 'blue', lead: 'Sarah Connor', date: '24 ต.ค. 2024', budget: '$45,000', letter: 'A', color: 'indigo' },
                                        { name: 'EcoSys Migration', sub: 'Database update', status: 'เสร็จสมบูรณ์', statusColor: 'green', lead: 'Michael Chen', date: '12 ก.ย. 2024', budget: '$120,500', letter: 'E', color: 'emerald' },
                                        { name: 'Nexus API v2', sub: 'Backend Infrastructure', status: 'ระงับชั่วคราว', statusColor: 'amber', lead: 'Jessica Jones', date: '01 พ.ย. 2024', budget: '$85,000', letter: 'N', color: 'amber' },
                                        { name: 'Quantum Dashboard', sub: 'Frontend Client', status: 'กำลังดำเนินการ', statusColor: 'blue', lead: 'David Smith', date: '15 ธ.ค. 2024', budget: '$32,000', letter: 'Q', color: 'purple' },
                                        { name: 'Social Connect', sub: 'Marketing Tool', status: 'รอตรวจสอบ', statusColor: 'slate', lead: 'Emily Blunt', date: '10 ม.ค. 2025', budget: '$55,000', letter: 'S', color: 'pink' }
                                    ].map((row, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className={`flex-shrink-0 h-10 w-10 bg-${row.color}-100 text-${row.color}-600 rounded-lg flex items-center justify-center font-bold text-lg`}>{row.letter}</div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-semibold text-slate-900">{row.name}</div>
                                                        <div className="text-xs text-slate-500">{row.sub}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-${row.statusColor}-100 text-${row.statusColor}-800`}>
                                                    {row.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="h-8 w-8 rounded-full bg-slate-200 border-2 border-white overflow-hidden">
                                                        <img src={`https://picsum.photos/seed/${idx}/50`} alt="" className="h-full w-full object-cover" />
                                                    </div>
                                                    <div className="ml-3 text-sm text-slate-600">{row.lead}</div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{row.date}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-800">{row.budget}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <button className="text-slate-400 hover:text-primary transition-colors mx-1"><span className="material-symbols-outlined text-[20px]">edit</span></button>
                                                <button className="text-slate-400 hover:text-red-500 transition-colors mx-1"><span className="material-symbols-outlined text-[20px]">delete</span></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};