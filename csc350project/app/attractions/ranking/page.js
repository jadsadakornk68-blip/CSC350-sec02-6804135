'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import ThemeToggle from '@/components/ThemeToggle'

export default function RankingPage() {
  // 1. สร้าง State สำหรับเก็บรายการที่จัดอันดับแล้ว และสถานะการรอข้อมูล
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRanking() {
      try {
        const res = await fetch(`/api/attractions`);
        const data = await res.json();
        const animeList = data.attractions || (Array.isArray(data) ? data : []);
        const sortedData = [...animeList].sort((a, b) => (b.like || 0) - (a.like || 0));

        setAttractions(sortedData);
      } catch (error) {
        console.error("Error fetching ranking:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchRanking();
  }, []);
  if (loading) return <div className="loading">กำลังโหลดอันดับ...</div>

  return (
    <div>
      {/* แถบเมนู (Navigation Bar) */}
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

      <div className="ranking-container">
        <h1 className="ranking-title">🏆 อันดับอนิเมะยอดนิยม</h1>
        {attractions.map((item, index) => (
          <div key={item.id} className="rank-item">
            {/* ตัวเลขแสดงอันดับ */}
            <div className="rank-number">{index + 1}</div>
            <img src={item.coverimage} alt={item.name} className="rank-image" />
            <div className="rank-info">
              <h3>{item.name}</h3>
              <p className="rank-likes">
                ถูกใจ: <strong>{item.like || 0}</strong> 👍
              </p>
            </div>
            <div className="rank-footer">
              <Link href={`/attractions/${item.id}`} className="rank-view-btn">
                ดูรายละเอียด
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}