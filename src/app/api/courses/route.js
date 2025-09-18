import { NextResponse } from "next/server";
import axios from "axios";

const BASE = "https://jsonplaceholder.typicode.com/posts";

// ✅ GET all
export async function GET() {
  try {
    const res = await axios.get(BASE);
    return NextResponse.json(res.data);
  } catch (err) {
    return NextResponse.json({ error: "GET xatolik" }, { status: 500 });
  }
}

// ✅ CREATE
export async function POST(req) {
  try {
    const body = await req.json();
    const res = await axios.post(BASE, body, {
      headers: { "Content-Type": "application/json; charset=UTF-8" },
    });
    return NextResponse.json(res.data);
  } catch (err) {
    return NextResponse.json({ error: "POST xatolik" }, { status: 500 });
  }
}
