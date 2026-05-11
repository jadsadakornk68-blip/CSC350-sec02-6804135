'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import ThemeToggle from '@/components/ThemeToggle'

export default function Page() {
  // 1. สร้าง State สำหรับเก็บรายการข้อมูล (อาเรย์ว่าง) และสถานะการโหลด (Loading)
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);

  // 2. ใช้ useEffect เพื่อดึงข้อมูลจาก API ทันทีที่หน้าจอโหลดเสร็จ (Mount)
  useEffect(() => {
    async function fetchAttractions() {
      try {
        const res = await fetch(`/api/attractions`);
        const data = await res.json();
        setAttractions(data.attractions || (Array.isArray(data) ? data : []));
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchAttractions();
  }, []);

  // 3. แสดงข้อความ Loading ระหว่างที่รอข้อมูลจาก API
  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>

  return (
    <div>
      {/* ส่วนแถบเมนูนำทาง (Navigation Bar) */}
      <nav className="nav-bar">
        <div className="nav-container">
          {/* ใช้ Link แทน <a> เพื่อการเปลี่ยนหน้าที่รวดเร็วโดยไม่ต้องรีโหลดทั้งหน้า */}
          <Link href="/" className="nav-logo">AnimeList</Link>
          <ul className="nav-links">
            <li>
              <Link href="/attractions" className="nav-link-item">หน้าหลัก</Link>
            </li>
            <li>
              <Link href="/attractions/ranking" className="nav-link-item">อันดับยอดนิยม</Link>
            </li>
            <li>
              <Link href="/attractions/add" className="nav-link-item">เพิ่มเนื้อเรื่อง</Link>
            </li>
            {/*ปุ่มปรับแสง */}
            <li><ThemeToggle /></li>
          </ul>
        </div>
      </nav>

      <div style={{ padding: '20px' }}>
        <h1 className="title">AnimeList</h1>

        {/* ส่วนแสดงรายการการ์ดข้อมูล */}
        <div className="container">
          {attractions?.map((item) => (
            <div key={item.id} className="title">
              <h2>{item.name}</h2>
              <img src={item.coverimage} alt={item.name} />
              <div className="detail-content">
                <p>{item.detail}</p>
              </div>
              <div className="card-footer">
                {/* ลิงก์ไปยังหน้ารายละเอียด โดยส่ง ID ไปทาง URL (Dynamic Route) */}
                <Link href={`/attractions/${item.id}`} className="btn-more">อ่านเพิ่มเติม</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}