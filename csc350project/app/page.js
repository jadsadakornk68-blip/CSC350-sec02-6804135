'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import ThemeToggle from '@/components/ThemeToggle'

export default function Page() {
  const [attractions, setAttractions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  async function fetchAttractions() {
    try {
      const res = await fetch(`/api/attractions`);
      const data = await res.json();
      
      // ตรวจสอบว่า data เป็น Array หรือไม่ ถ้าไม่ใช่ให้ใส่เป็น Array ว่าง []
      if (Array.isArray(data)) {
        setAttractions(data);
      } else {
        console.error("Data is not an array:", data);
        setAttractions([]); 
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setAttractions([]);
    } finally {
      setLoading(false);
    }
  }
  fetchAttractions();
}, []);

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div>
      <nav className="nav-bar">
        <div className="nav-container">
          <Link href="/" className="nav-logo">
            AnimeList
          </Link>
          <ul className="nav-links">
            <li>
              <Link href="/attractions" className="nav-link-item">หน้าหลัก</Link>
            </li>
            <li>
              <Link href="/register" className="nav-link-item">สมัครสมาชิก</Link>
            </li>
            <li>
              <Link href="/login" className="nav-link-item login-btn">เข้าสู่ระบบ</Link>
            </li>
            {/*ปุ่มปรับแสง */}
            <li><ThemeToggle /></li>
          </ul>
        </div>
      </nav>

      <div className="hero-banner">
        <div className="banner-inner">
          <img
            src="/Bwed.png"
            alt="RSU Banner Logo"
            className="img-fluid-banner"
          />
        </div>
      </div>

      <div className="container">
        <div className="attraction-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px', padding: '20px' }}>
          {attractions.map((item) => (
            <div key={item.id} className="card">
              <img src={item.coverimage} alt={item.name} style={{ width: '100%', borderRadius: '8px' }} />
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}