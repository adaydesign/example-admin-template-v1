import React from 'react';
import { Breadcrumbs } from '../App';
import { Link } from 'react-router-dom';

export const BlankPage = () => {
    return (
        <>
            <Breadcrumbs items={[{ label: 'หน้า' }]} />
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center h-full">
                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-slate-300 text-5xl">construction</span>
                </div>
                <h1 className="text-2xl font-bold text-slate-800 mb-2">กำลังปรับปรุง</h1>
                <p className="text-slate-500 max-w-md mb-8">
                    หน้านี้เป็นเพียงตัวอย่างสำหรับการสาธิต
                    กรุณากลับไปที่หน้าหลักเพื่อดูหน้าจอที่ใช้งานได้จริง
                </p>
                <Link to="/" className="px-6 py-3 bg-primary text-white rounded-lg font-medium shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all">
                    กลับไปหน้าแดชบอร์ด
                </Link>
            </div>
        </>
    );
};