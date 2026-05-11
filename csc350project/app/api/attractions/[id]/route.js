import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

// --- ฟังก์ชันดึงข้อมูลเดิม (GET) ---
export async function GET(request, { params }) {
    const { id } = await params;
    const promisePool = mysqlPool.promise();
    const [rows] = await promisePool.query("SELECT * FROM animelist WHERE id = ?", [id]);
    return NextResponse.json(rows);
}

// --- ฟังก์ชันอัปเดตยอด LIKE (PUT) ---
export async function PUT(request, { params }) {
    try {
        const { id } = await params;
        const { like } = await request.json();
        const promisePool = mysqlPool.promise();

        await promisePool.query(
            "UPDATE animelist SET `like` = ? WHERE id = ?",
            [like, id]
        );

        return NextResponse.json({ message: "Success" });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

// --- เพิ่มฟังก์ชัน ลบเนื้อเรื่อง (DELETE) ---
export async function DELETE(request, { params }) {
    try {
        const { id } = await params;
        const promisePool = mysqlPool.promise();

        // คำสั่งลบแถวข้อมูลตาม ID
        await promisePool.query(
            "DELETE FROM animelist WHERE id = ?",
            [id]
        );

        return NextResponse.json({ message: "Delete Success" }, { status: 200 });
    } catch (error) {
        console.error("Delete Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}