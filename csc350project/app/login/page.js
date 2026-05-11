'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import ThemeToggle from '@/components/ThemeToggle'

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (res.ok) {
        alert('เข้าสู่ระบบสำเร็จ!');
        localStorage.setItem('user', username);
        router.push('/attractions');
      } else {
        alert(data.message || 'Username หรือ Password ไม่ถูกต้อง');
      }
    } catch (error) {
      console.error("Error:", error);
      alert('เกิดข้อผิดพลาดในการเชื่อมต่อ');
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
            {/*ปุ่มปรับแสง */}
            <li><ThemeToggle /></li>
          </ul>
        </div>
      </nav>

      {/* --- ส่วนฟอร์ม Login เดิม --- */}
      <div className="register-container">
        <h1>เข้าสู่ระบบ</h1>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            className="register-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="ชื่อผู้ใช้งาน (Username)"
            required
          />

          <input
            type="password"
            className="register-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="รหัสผ่าน (Password)"
            style={{ marginBottom: '15px' }}
            required
          />

          <button type="submit" className="login-button">
            เข้าสู่ระบบ
          </button>
        </form>

        <Link href="/register" className="link-text">
          ยังไม่มีบัญชี? สมัครสมาชิกที่นี่
        </Link>
      </div>
    </div>
  );
}
