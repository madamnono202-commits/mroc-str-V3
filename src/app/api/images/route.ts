import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function DELETE(request: NextRequest) {
  try {
    const { key } = await request.json();

    if (!key || typeof key !== "string") {
      return NextResponse.json({ error: "Image key is required" }, { status: 400 });
    }

    const { env } = await getCloudflareContext({ async: true });
    if (!env.IMAGES_BUCKET) {
      return NextResponse.json({ error: "Storage not configured" }, { status: 503 });
    }

    await env.IMAGES_BUCKET.delete(key);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Image delete error:", error);
    return NextResponse.json({ error: "Failed to delete image" }, { status: 500 });
  }
}
