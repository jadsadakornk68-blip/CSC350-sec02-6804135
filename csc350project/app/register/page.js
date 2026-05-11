'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import ThemeToggle from '@/components/ThemeToggle'

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (username.length < 4) {
      alert('Username ต้องมีอย่างน้อย 4 ตัวอักษร');
      return;
    }

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        router.push('/login');
      } else {
        alert(data.message || 'การสมัครสมาชิกล้มเหลว');
      }
    } catch (error) {
      console.error("Error:", error);
      alert('ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้');
    }
  };

  return (
    <div>
      {/* --- ส่วน Navbar  --- */}
      <nav className="nav-bar">
        <div className="nav-container">
          <Link href="/" className="nav-logo">
            AnimeList
          </Link>
          <ul className="nav-links">
            <li>
              <Link href="/login" className="nav-link-item">เข้าสู่ระบบ</Link>
            </li>
            {/*ปุ่มปรับแสง */}
            <li><ThemeToggle /></li>
          </ul>
        </div>
      </nav>

      {/* --- ส่วนของฟอร์มสมัครสมาชิก --- */}
      <div className="register-container">
        <h1>สร้างบัญชีใหม่</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="register-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="ตั้งชื่อผู้ใช้งาน (Username)"
            required
          />

          <input
            type="password"
            className="register-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="ตั้งรหัสผ่าน (Password)"
            style={{ marginBottom: '15px' }}
            required
          />

          <button type="submit" className="register-button">
            ยืนยันการสมัคร
          </button>
        </form>

        <div style={{ marginTop: '20px' }}>
          <Link href="/login" className="link-text">มีบัญชีอยู่แล้ว? เข้าสู่ระบบ</Link>
        </div>
      </div>
    </div>
  );
}
