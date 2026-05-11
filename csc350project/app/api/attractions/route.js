import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// --- ฟังก์ชันดึงข้อมูล (คงเดิม) ---
export async function GET(request) {
    const promisePool = mysqlPool.promise();
    const [animeRows] = await promisePool.query(`SELECT * FROM animelist;`);
    const [userRows] = await promisePool.query(`SELECT * FROM users;`);

    return NextResponse.json({
        attractions: animeRows,
        users: userRows
    });
}

// --- ปรับปรุงฟังก์ชัน POST ให้รองรับการอัปโหลดไฟล์และวันที่ ---
export async function POST(request) {
    try {
        const formData = await request.formData();
        
        // 1. ดึงข้อมูลจาก FormData (ชื่อต้องตรงกับที่หน้าบ้านส่งมา)
        const name = formData.get("name");
        const detail = formData.get("detail");
        const date = formData.get("date"); // รับวันที่
        const file = formData.get("file"); // รับไฟล์ภาพ

        if (!file) {
            return NextResponse.json({ error: "กรุณาเลือกไฟล์ภาพ" }, { status: 400 });
        }

        // 2. จัดการบันทึกไฟล์ภาพลงในโฟลเดอร์ public/uploads
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // ตั้งชื่อไฟล์ใหม่เพื่อกันชื่อซ้ำ
        const filename = Date.now() + "_" + file.name.replaceAll(" ", "_");
        const uploadDir = path.join(process.cwd(), "public/uploads");

        // ตรวจสอบ/สร้างโฟลเดอร์ถ้ายังไม่มี
        try { await mkdir(uploadDir, { recursive: true }); } catch (e) {}

        const filePath = path.join(uploadDir, filename);
        await writeFile(filePath, buffer);

        // 3. บันทึกข้อมูลลงฐานข้อมูล (รวมคอลัมน์ date และ path รูปภาพ)
        const coverimage = `/uploads/${filename}`;
        const promisePool = mysqlPool.promise();
        
        await promisePool.query(
            "INSERT INTO animelist (name, detail, coverimage, date) VALUES (?, ?, ?, ?)",
            [name, detail, coverimage, date]
        );

        return NextResponse.json({ message: "เพิ่มข้อมูลสำเร็จ" }, { status: 200 });

    } catch (error) {
        console.error("Server Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}