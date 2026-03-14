import { NextRequest, NextResponse } from "next/server";
import { analyzeProductImage, generateBlogPost, generateContent } from "@/lib/ai-engine";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, ...params } = body;

    switch (action) {
      case "analyze-product": {
        const { imageBase64, price, language } = params;
        if (!imageBase64) {
          return NextResponse.json({ error: "Image is required" }, { status: 400 });
        }
        const result = await analyzeProductImage(imageBase64, price || "0", language || "fr");
        return NextResponse.json({ result, success: true });
      }

      case "generate-blog": {
        const { topic, language } = params;
        if (!topic) {
          return NextResponse.json({ error: "Topic is required" }, { status: 400 });
        }
        const result = await generateBlogPost(topic, language || "fr");
        return NextResponse.json({ result, success: true });
      }

      case "generate-content": {
        const { prompt, language } = params;
        if (!prompt) {
          return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
        }
        const result = await generateContent(prompt, language || "fr");
        return NextResponse.json({ result, success: true });
      }

      default:
        return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }
  } catch (error) {
    console.error("AI API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
