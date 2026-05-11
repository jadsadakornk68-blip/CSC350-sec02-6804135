'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AddPage() {
    const [name, setName] = useState('');
    const [detail, setDetail] = useState('');
    const [date, setDate] = useState(''); // 1. เพิ่ม State สำหรับวันที่
    const [file, setFile] = useState(null);
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) return alert("กรุณาเลือกรูปภาพ");

        const formData = new FormData();
        formData.append('file', file);
        formData.append('name', name);
        formData.append('detail', detail);
        formData.append('date', date); // 2. ส่งค่าวันที่ไปด้วย

        try {
            const res = await fetch('/api/attractions', {
                method: 'POST',
                body: formData,
            });

            if (res.ok) {
                alert('เพิ่มข้อมูลสำเร็จ!');
                router.push('/attractions');
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div>
            {/* Navbar */}
            <nav className="nav-bar">
                <div className="nav-container">
                    <Link href="/" className="nav-logo">AnimeList</Link>
                    <ul className="nav-links">
                        <li><Link href="/attractions" className="nav-link-item">หน้าหลัก</Link></li>
                    </ul>
                </div>
            </nav>

            <div className="register-container">
                <h1>เพิ่มเนื้อเรื่องใหม่</h1>
                <form onSubmit={handleSubmit}>
                    <input type="text" className="register-input" placeholder="ชื่ออนิเมะ"
                        onChange={(e) => setName(e.target.value)} required />
                    
                    <textarea className="register-input" placeholder="เรื่องย่อ" 
                        onChange={(e) => setDetail(e.target.value)} required />
                    
                    {/* 3. เพิ่มช่องกรอกวันที่ */}
                    <label style={{ display:'block', textAlign:'left', marginBottom:'5px' }}>วันที่ออกอากาศ:</label>
                    <input type="date" className="register-input"
                        value={date} onChange={(e) => setDate(e.target.value)} required />

                    <label style={{ display:'block', textAlign:'left', marginBottom:'5px' }}>รูปหน้าปก:</label>
                    <input type="file" accept="image/*" className="register-input"
                        onChange={(e) => setFile(e.target.files[0])} required />

                    <button type="submit" className="register-button">บันทึกข้อมูล</button>
                </form>
            </div>
        </div>
    )
}