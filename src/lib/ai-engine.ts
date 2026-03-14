// AI Engine - Multi-provider content generation with humanizer
// Gemini (vision/content) -> Grok (chatbot) -> Mistral (fallback)

const AI_BANNED_PHRASES = [
  "delve", "landscape", "leverage", "cutting-edge", "seamless", "robust",
  "tapestry", "in today's world", "it's important to note", "game-changer",
  "paradigm", "synergy", "holistic", "streamline", "empower", "innovative",
  "revolutionize", "unprecedented", "comprehensive", "furthermore",
  "in conclusion", "it is worth noting", "plays a crucial role",
];

const HUMANIZER_TRANSITIONS = [
  "Here's the thing —",
  "What makes this different?",
  "Think about it this way:",
  "The real question is:",
  "Let's be honest —",
  "And that's not all.",
  "But wait, there's more.",
  "So what does this mean for you?",
  "You might be wondering —",
  "Here's what most people miss:",
];

export interface AIResponse {
  content: string;
  provider: "gemini" | "grok" | "mistral" | "fallback";
  success: boolean;
}

export interface ProductAnalysis {
  name: string;
  description: string;
  category: string;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  hooks: string[];
  features: string[];
}

export interface BlogPostGenerated {
  title: string;
  content: string;
  excerpt: string;
  category: string;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  slug: string;
}

// --- GEMINI API (Primary for vision + content) ---
async function callGemini(prompt: string, imageBase64?: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY not set");

  const model = imageBase64 ? "gemini-1.5-flash" : "gemini-1.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [];
  
  if (imageBase64) {
    parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: imageBase64,
      },
    });
  }
  parts.push({ text: prompt });

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: {
        temperature: 0.8,
        maxOutputTokens: 4096,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Gemini API error: ${response.status}`);
  }

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

// --- GROK API (Primary for chatbot/conversational) ---
async function callGrok(prompt: string, systemPrompt?: string): Promise<string> {
  const apiKey = process.env.GROK_API_KEY;
  if (!apiKey) throw new Error("GROK_API_KEY not set");

  const response = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "grok-beta",
      messages: [
        ...(systemPrompt ? [{ role: "system", content: systemPrompt }] : []),
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 4096,
    }),
  });

  if (!response.ok) {
    throw new Error(`Grok API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
}

// --- MISTRAL (HuggingFace - Free Fallback) ---
async function callMistral(prompt: string): Promise<string> {
  const apiKey = process.env.HF_API_KEY;
  if (!apiKey) throw new Error("HF_API_KEY not set");

  const response = await fetch(
    "https://api-inference.huggingface.co/models/mistralai/Mixtral-8x7B-Instruct-v0.1",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        inputs: `<s>[INST] ${prompt} [/INST]`,
        parameters: {
          max_new_tokens: 4096,
          temperature: 0.7,
          return_full_text: false,
        },
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`HuggingFace API error: ${response.status}`);
  }

  const data = await response.json();
  return Array.isArray(data) ? data[0]?.generated_text || "" : "";
}

// --- HUMANIZER ---
export function humanizeContent(text: string): string {
  let result = text;

  // Remove AI-typical phrases
  for (const phrase of AI_BANNED_PHRASES) {
    const regex = new RegExp(`\\b${phrase}\\b`, "gi");
    result = result.replace(regex, "");
  }

  // Clean up double spaces and empty lines
  result = result.replace(/\s{2,}/g, " ").trim();

  // Replace overly formal constructions
  result = result
    .replace(/It is essential to/gi, "You need to")
    .replace(/It is important to/gi, "Make sure to")
    .replace(/In order to/gi, "To")
    .replace(/Due to the fact that/gi, "Because")
    .replace(/At the end of the day/gi, "Ultimately")
    .replace(/A wide range of/gi, "Many")
    .replace(/In the realm of/gi, "In")
    .replace(/With respect to/gi, "About")
    .replace(/For the purpose of/gi, "To")
    .replace(/On the other hand/gi, "But");

  return result;
}

// --- MAIN AI FUNCTIONS ---

export async function generateContent(prompt: string, language: "fr" | "ar" = "fr"): Promise<AIResponse> {
  const langInstruction = language === "ar"
    ? "Respond in Modern Standard Arabic mixed with commonly understood Moroccan dialect phrases. NOT overly formal classical Arabic."
    : "Respond in French appropriate for a Moroccan audience.";

  const fullPrompt = `${langInstruction}\n\nIMPORTANT STYLE RULES:
- Vary sentence length (mix short punchy + longer descriptive)
- Use active voice (90%+)
- Add specific numbers/details instead of vague claims
- Write at Flesch-Kincaid grade 8-10 level
- Sound natural and human, not robotic
- Never use these words: delve, landscape, leverage, cutting-edge, seamless, robust, tapestry

${prompt}`;

  // Try Gemini first
  try {
    const content = await callGemini(fullPrompt);
    return { content: humanizeContent(content), provider: "gemini", success: true };
  } catch (e) {
    console.warn("Gemini failed, trying Grok:", e);
  }

  // Fallback to Grok
  try {
    const content = await callGrok(fullPrompt);
    return { content: humanizeContent(content), provider: "grok", success: true };
  } catch (e) {
    console.warn("Grok failed, trying Mistral:", e);
  }

  // Fallback to Mistral
  try {
    const content = await callMistral(fullPrompt);
    return { content: humanizeContent(content), provider: "mistral", success: true };
  } catch (e) {
    console.warn("All AI providers failed:", e);
  }

  return { content: "", provider: "fallback", success: false };
}

export async function analyzeProductImage(imageBase64: string, price: string, language: "fr" | "ar" = "fr"): Promise<ProductAnalysis> {
  const langNote = language === "ar" ? "Respond entirely in Arabic." : "Respond entirely in French.";

  const prompt = `You are an expert e-commerce product analyst for a Moroccan marketplace. ${langNote}

Analyze this product image and generate the following as JSON:
{
  "name": "Product name (catchy, marketable)",
  "description": "Marketing description (150-200 words, persuasive, highlight benefits not features, use emotional triggers)",
  "category": "One of: Electronics, Fashion, Beauty, Home, Sports, Books, Food, Kids, Auto, Other",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "seoTitle": "SEO-optimized title (50-60 chars)",
  "seoDescription": "Meta description (150-160 chars)",
  "hooks": ["Marketing hook 1", "Marketing hook 2", "Marketing hook 3"],
  "features": ["Feature 1", "Feature 2", "Feature 3", "Feature 4"]
}

The price is: ${price} MAD
Make the description persuasive for Moroccan buyers. Mention fast delivery, quality guarantee, and payment on delivery.
Return ONLY valid JSON, no markdown.`;

  try {
    const result = await callGemini(prompt, imageBase64);
    const cleaned = result.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    return JSON.parse(cleaned);
  } catch (e) {
    console.error("Product analysis failed:", e);
    return {
      name: language === "ar" ? "منتج جديد" : "Nouveau Produit",
      description: language === "ar" ? "منتج عالي الجودة متاح الآن" : "Produit de haute qualite disponible maintenant",
      category: "Other",
      tags: [],
      seoTitle: "",
      seoDescription: "",
      hooks: [],
      features: [],
    };
  }
}

export async function generateBlogPost(topic: string, language: "fr" | "ar" = "fr"): Promise<BlogPostGenerated> {
  const langNote = language === "ar"
    ? "Write in Modern Standard Arabic mixed with commonly understood Moroccan dialect."
    : "Write in French appropriate for a Moroccan audience.";

  const prompt = `You are an expert content writer for a Moroccan e-commerce blog. ${langNote}

Write a complete blog post about: "${topic}"

Requirements:
- 800-1500 words
- Include H2 and H3 headings (use ## and ### markdown)
- Natural, humanized writing style
- Include specific numbers and examples
- Include a call-to-action at the end
- Relevant to Moroccan market and consumers
- SEO-optimized

Return as JSON:
{
  "title": "Catchy blog title",
  "content": "Full markdown content with ## headings",
  "excerpt": "2-3 sentence excerpt for preview",
  "category": "E-Commerce | Marketing | SEO | Technology | Business",
  "tags": ["tag1", "tag2", "tag3"],
  "seoTitle": "SEO title (50-60 chars)",
  "seoDescription": "Meta description (150-160 chars)",
  "slug": "url-friendly-slug"
}

Return ONLY valid JSON, no markdown code blocks.`;

  try {
    const result = await callGemini(prompt);
    const cleaned = result.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    return JSON.parse(cleaned);
  } catch (e) {
    console.error("Blog generation failed:", e);
    return {
      title: topic,
      content: "",
      excerpt: "",
      category: "Business",
      tags: [],
      seoTitle: topic,
      seoDescription: "",
      slug: topic.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
    };
  }
}

export async function chatWithBot(
  message: string,
  conversationHistory: Array<{ role: string; content: string }>,
  siteContext: string,
  language: "fr" | "ar" = "fr"
): Promise<string> {
  const langNote = language === "ar"
    ? "Respond in Arabic with a friendly Moroccan dialect touch."
    : "Respond in French, friendly and professional.";

  const systemPrompt = `You are the AI assistant for Zidni Store, a Moroccan e-commerce platform. ${langNote}

ABOUT THE SITE:
${siteContext}

RULES:
- Be friendly, helpful, and conversational
- Answer questions about products, shipping, pricing, and services
- If you don't know something specific, suggest contacting via WhatsApp: +212 600 000 000
- Keep responses concise (2-4 sentences usually)
- Use emojis sparingly but naturally
- For product questions, mention: free delivery, payment on delivery, 7-day return policy
- Never make up specific product details you don't have
- If asked about pricing, mention our plans: Essentiel (2,900 DH/mo), Professionnel (5,900 DH/mo), Entreprise (custom)`;

  const fullHistory = [
    ...conversationHistory.map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
    { role: "user" as const, content: message },
  ];

  // Try Grok first (best for conversational)
  try {
    const apiKey = process.env.GROK_API_KEY;
    if (apiKey) {
      const response = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "grok-beta",
          messages: [
            { role: "system", content: systemPrompt },
            ...fullHistory,
          ],
          temperature: 0.7,
          max_tokens: 500,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        return data.choices?.[0]?.message?.content || "";
      }
    }
  } catch (e) {
    console.warn("Grok chat failed:", e);
  }

  // Fallback to Gemini
  try {
    const chatPrompt = `${systemPrompt}\n\nConversation:\n${fullHistory.map((m) => `${m.role}: ${m.content}`).join("\n")}\n\nassistant:`;
    return await callGemini(chatPrompt);
  } catch (e) {
    console.warn("Gemini chat failed:", e);
  }

  // Fallback to Mistral
  try {
    const chatPrompt = `${systemPrompt}\n\nConversation:\n${fullHistory.map((m) => `${m.role}: ${m.content}`).join("\n")}\n\nassistant:`;
    return await callMistral(chatPrompt);
  } catch (e) {
    console.warn("All chat providers failed:", e);
  }

  return language === "ar"
    ? "عذراً، واجهنا مشكلة تقنية. تواصل معنا عبر واتساب: +212 600 000 000"
    : "Desolee, nous avons un probleme technique. Contactez-nous via WhatsApp: +212 600 000 000";
}

export { callGemini, callGrok, callMistral, HUMANIZER_TRANSITIONS };
