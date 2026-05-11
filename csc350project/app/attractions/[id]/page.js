"use client";
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle'

export default function Page() {
    const { id } = useParams();
    const router = useRouter();
    const [attraction, setAttraction] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchAttraction() {
            try {
                const res = await fetch(`/api/attractions/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    if (Array.isArray(data) && data.length > 0) {
                        setAttraction(data[0]);
                    } else if (data && !Array.isArray(data)) {
                        setAttraction(data);
                    }
                }
            } catch (error) {
                console.error("Fetch error:", error);
            } finally {
                setLoading(false);
            }
        }
        if (id) fetchAttraction();
    }, [id]);

    // --- ฟังก์ชันสำหรับการลบเนื้อเรื่อง ---
    const handleDelete = async () => {
        if (!confirm("คุณแน่ใจหรือไม่ว่าต้องการลบเนื้อเรื่องนี้?")) return;

        try {
            const res = await fetch(`/api/attractions/${id}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                alert("ลบข้อมูลสำเร็จ!");
                router.push('/attractions');
            } else {
                alert("เกิดข้อผิดพลาดในการลบ");
            }
        } catch (error) {
            console.error("Delete error:", error);
        }
    };

    const handleLike = async () => {
        if (!attraction) return;
        const oldLikeCount = attraction.like || 0;
        const newLikeCount = oldLikeCount + 1;
        setAttraction(prev => ({ ...prev, like: newLikeCount }));

        try {
            const res = await fetch(`/api/attractions/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ like: newLikeCount })
            });
            if (!res.ok) throw new Error("บันทึกไม่สำเร็จ");
        } catch (error) {
            setAttraction(prev => ({ ...prev, like: oldLikeCount }));
            alert("ระบบฐานข้อมูลมีปัญหา");
        }
    };

    if (loading) return <div className="loading">Loading...</div>
    if (!attraction) return <div className="not-found">Not found.</div>

    return (
        <div>
            <nav className="nav-bar">
                <div className="nav-container">
                    <Link href="/" className="nav-logo">AnimeList</Link>
                    <ul className="nav-links">
                        <li><Link href="/attractions" className="nav-link-item">หน้าหลัก</Link></li>
                        <li><Link href="/attractions/ranking" className="nav-link-item">อันดับยอดนิยม</Link></li>
                        <li>
                            <Link href="/attractions/add" className="nav-link-item">เพิ่มเนื้อเรื่อง</Link>
                        </li>
                        {/*ปุ่มปรับแสง */}
                        <li><ThemeToggle /></li>
                    </ul>
                </div>
            </nav>

            <div className="detail-container">
                <h1 className="title">{attraction.name}</h1>
                <img src={attraction.coverimage} alt={attraction.name} className="detail-image" />
                <div className="detail-content">
                    <p>{attraction.detail}</p>
                    <p className="detail-date">
                        date📅: {attraction.date ? attraction.date.split('T')[0].split('-').reverse().join('/') : 'ไม่ระบุ'}
                    </p>
                    <p className="detail-likes">
                        like👍: {attraction.like || 0}
                        <button onClick={handleLike} className="btn-like">กดถูกใจ</button>
                    </p>
                </div>
                <div className="detail-footer" style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
                    <Link href='/attractions' className="btn-back">
                        ← กลับไปหน้าหลัก
                    </Link>
                    <button
                        onClick={handleDelete}
                        className="btn-delete-detail"
                    >
                        ลบเนื้อเรื่องนี้
                    </button>
                </div>
            </div>
        </div>
    );
}
