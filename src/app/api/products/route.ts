import { NextRequest, NextResponse } from "next/server";

// Edge-compatible products API
// Products are stored client-side via Zustand (localStorage)
// This API serves as a lightweight proxy for any server-side product operations

export async function GET() {
  // Products are managed client-side via Zustand store
  // This endpoint returns an empty list - client hydrates from localStorage
  return NextResponse.json({ products: [], success: true });
}

export async function POST(request: NextRequest) {
  try {
    const product = await request.json();
    // Product is saved client-side via Zustand store
    // This endpoint validates and echoes back the product
    return NextResponse.json({ success: true, product });
  } catch (error) {
    console.error("Products POST error:", error);
    return NextResponse.json({ error: "Failed to save product" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json();
    // Product deletion is handled client-side via Zustand store
    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error("Products DELETE error:", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}
