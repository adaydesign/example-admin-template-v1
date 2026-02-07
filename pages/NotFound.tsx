import React from 'react';
import { Breadcrumbs } from '../App';
import { Link } from 'react-router-dom';

export const NotFound = () => {
    return (
        <>
            <Breadcrumbs items={[{ label: 'ไม่พบหน้านี้' }]} />
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center h-full min-h-[500px]">
                <div className="relative mb-8">
                    <div className="text-9xl font-extrabold text-slate-100 select-none">404</div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary text-6xl">sentiment_dissatisfied</span>
                    </div>
                </div>
                <h1 className="text-3xl font-bold text-slate-800 mb-3">ไม่พบหน้าที่คุณต้องการ</h1>
                <p className="text-slate-500 max-w-md mb-8 leading-relaxed">
                    ขออภัย เราไม่สามารถค้นหาหน้าที่คุณเรียกใช้งานได้ <br/>
                    หน้านี้อาจถูกย้าย ลบ หรือคุณอาจพิมพ์ที่อยู่ผิด
                </p>
                <Link to="/" className="px-8 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 hover:bg-blue-700 transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined">home</span>
                    กลับไปหน้าแดชบอร์ด
                </Link>
            </div>
        </>
    );
};