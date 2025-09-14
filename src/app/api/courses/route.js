import axios from 'axios'
import { NextResponse } from 'next/server';


export async function GET() {
  try {
    const res = await axios.get("http://45.138.159.183:6061/api/Product");
    return NextResponse.json(res.data);
  } catch (error) {
    console.error("GET xatolik:", error.message);
  }
}

export async function POST(req){
	try {
		const body = await req.json();
		const res = await axios.post("http://45.138.159.183:6061/api/Product", body)
		return NextResponse.json(res.data)
	} catch (error) {
		console.log(error);
	}
}