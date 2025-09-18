import { NextResponse } from "next/server";
import axios from "axios";

const BASE = "https://jsonplaceholder.typicode.com/posts";

// ✅ UPDATE
export async function PUT(req, context) {
  try {
    const { id } = await context.params; // params ishlatish
    const body = await req.json();
    const res = await axios.put(`${BASE}/${id}`, body, {
      headers: { "Content-Type": "application/json; charset=UTF-8" },
    });
    return NextResponse.json(res.data);
  } catch (err) {
    return NextResponse.json({ error: "PUT xatolik" }, { status: 500 });
  }
}

// ✅ DELETE
export async function DELETE(req, context) {
  try {
    const { id } = await context.params;
    await axios.delete(`${BASE}/${id}`);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "DELETE xatolik" }, { status: 500 });
  }
}
