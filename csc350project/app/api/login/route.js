import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db"; 

export async function POST(request) {
    try {
        const { username, password } = await request.json();
        const promisePool = mysqlPool.promise();

        // 1. ค้นหา User จากชื่อ
        const [rows] = await promisePool.query(
            "SELECT * FROM users WHERE username = ?",
            [username]
        );

        // 2. ตรวจสอบว่ามี User ไหม
        if (rows.length === 0) {
            return NextResponse.json({ message: "ไม่พบชื่อผู้ใช้งานนี้" }, { status: 401 });
        }

        const user = rows[0];

        // 3. ตรวจสอบรหัสผ่าน (เปรียบเทียบตรงๆ ตามที่คุณต้องการ)
        if (user.password !== password) {
            return NextResponse.json({ message: "รหัสผ่านไม่ถูกต้อง" }, { status: 401 });
        }

        // ถ้าถูกต้องทั้งหมด
        return NextResponse.json({ message: "Login Success" }, { status: 200 });

    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
