import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db"; 

export async function POST(request) {
    try {
        const { username, password } = await request.json();
        
        // ใช้ .promise() เพื่อให้รองรับ async/await
        const promisePool = mysqlPool.promise();

        // 1. ตรวจสอบว่ามีชื่อผู้ใช้นี้อยู่แล้วหรือไม่
        const [existingUser] = await promisePool.query(
            "SELECT username FROM users WHERE username = ?",
            [username]
        );

        if (existingUser.length > 0) {
            return NextResponse.json({ message: "ชื่อผู้ใช้นี้ถูกใช้ไปแล้ว" }, { status: 400 });
        }

        // 2. บันทึกรหัสผ่านตรงๆ (แบบ Plain Text)
        await promisePool.query(
            "INSERT INTO users (username, password) VALUES (?, ?)",
            [username, password]
        );

        return NextResponse.json({ message: "สมัครสมาชิกสำเร็จ (แบบไม่เข้ารหัส)" }, { status: 200 });

    } catch (error) {
        console.error("Database Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
