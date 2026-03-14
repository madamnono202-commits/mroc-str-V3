#!/usr/bin/env node
/**
 * Auto-Refresh Script - Runs on CRON schedule via GitHub Actions
 * Generates new blog content using AI and commits it to the repo.
 */

import { writeFileSync, mkdirSync, existsSync, readdirSync } from "fs";
import { join } from "path";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY;

const BLOG_DIR = join(process.cwd(), "content/blog");
const IMAGES_DIR = join(process.cwd(), "public/blog");

// Ensure directories exist
if (!existsSync(BLOG_DIR)) mkdirSync(BLOG_DIR, { recursive: true });
if (!existsSync(IMAGES_DIR)) mkdirSync(IMAGES_DIR, { recursive: true });

// AI banned phrases for humanization
const BANNED = [
  "delve", "landscape", "leverage", "cutting-edge", "seamless", "robust",
  "tapestry", "in today's world", "it's important to note", "game-changer",
  "paradigm", "synergy", "holistic", "streamline", "empower",
];

function humanize(text) {
  let result = text;
  for (const phrase of BANNED) {
    result = result.replace(new RegExp(`\\b${phrase}\\b`, "gi"), "");
  }
  return result
    .replace(/It is essential to/gi, "You need to")
    .replace(/It is important to/gi, "Make sure to")
    .replace(/In order to/gi, "To")
    .replace(/Due to the fact that/gi, "Because")
    .replace(/\s{2,}/g, " ")
    .trim();
}

// Topics relevant to Moroccan e-commerce
const TOPIC_POOL = [
  "Comment augmenter ses ventes en ligne au Maroc en 2025",
  "Les meilleures strategies de marketing digital pour les PME marocaines",
  "Paiement a la livraison au Maroc : pourquoi c'est indispensable",
  "Comment creer une boutique en ligne au Maroc en 10 etapes",
  "Instagram Shopping : guide complet pour les commercants marocains",
  "L'impact de TikTok sur le e-commerce au Maroc",
  "Logistique et livraison : les defis du e-commerce marocain",
  "Comment fideliser ses clients en ligne au Maroc",
  "SEO local au Maroc : guide pratique 2025",
  "WhatsApp Business API : automatiser son service client",
  "Les tendances du commerce social au Maroc",
  "Comment photographier ses produits pour vendre plus",
  "Ramadan et e-commerce : preparer sa strategie",
  "Le mobile-first au Maroc : optimiser pour les smartphones",
  "Facebook Ads vs Google Ads pour le marche marocain",
  "Dropshipping au Maroc : guide complet",
  "Casablanca, hub du e-commerce africain",
  "Les moyens de paiement digitaux au Maroc en 2025",
  "Comment reduire les retours produits en e-commerce",
  "Intelligence artificielle et e-commerce au Maroc",
];

async function callGemini(prompt) {
  if (!GEMINI_API_KEY) {
    console.log("GEMINI_API_KEY not set, skipping AI generation");
    return null;
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.8, maxOutputTokens: 4096 },
    }),
  });

  if (!res.ok) {
    console.error(`Gemini API error: ${res.status}`);
    return null;
  }

  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
}

async function fetchUnsplashImage(query) {
  if (!UNSPLASH_ACCESS_KEY) return null;
  
  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`,
      { headers: { Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}` } }
    );
    
    if (!res.ok) return null;
    const data = await res.json();
    const photo = data.results?.[0];
    if (!photo) return null;
    
    // Download the image
    const imageRes = await fetch(photo.urls.regular);
    if (!imageRes.ok) return null;
    const buffer = Buffer.from(await imageRes.arrayBuffer());
    
    return { buffer, credit: `Photo by ${photo.user.name} on Unsplash` };
  } catch (e) {
    console.error("Unsplash error:", e);
    return null;
  }
}

async function generateBlogPost(topic) {
  const prompt = `You are an expert content writer for a Moroccan e-commerce blog. Write in French appropriate for a Moroccan audience.

Write a complete blog post about: "${topic}"

Requirements:
- 800-1200 words
- Include H2 and H3 headings using ## and ###
- Natural, humanized writing style - sound like a real person
- Include specific numbers and examples from the Moroccan market
- Include a call-to-action at the end mentioning Zidni Store
- SEO-optimized with the topic keywords naturally woven in
- Engaging intro that hooks the reader
- Practical advice, not just theory

Return as JSON (no markdown code blocks):
{
  "title": "Catchy blog title",
  "content": "Full markdown content",
  "excerpt": "2-3 sentence excerpt",
  "category": "E-Commerce | Marketing | SEO | Technology | Business",
  "tags": ["tag1", "tag2", "tag3"],
  "seoTitle": "SEO title 50-60 chars",
  "seoDescription": "Meta description 150-160 chars",
  "slug": "url-friendly-slug"
}`;

  const result = await callGemini(prompt);
  if (!result) return null;

  try {
    const cleaned = result.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const post = JSON.parse(cleaned);
    post.content = humanize(post.content);
    post.excerpt = humanize(post.excerpt);
    return post;
  } catch (e) {
    console.error("Failed to parse blog post:", e);
    return null;
  }
}

async function main() {
  console.log("=== AI Content Auto-Refresh ===");
  console.log(`Date: ${new Date().toISOString()}`);

  // Get existing blog posts to avoid duplicate topics
  const existingFiles = existsSync(BLOG_DIR) ? readdirSync(BLOG_DIR) : [];
  const existingSlugs = existingFiles
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(".json", ""));

  console.log(`Existing blog posts: ${existingFiles.length}`);

  // Pick a random topic that hasn't been used
  const availableTopics = TOPIC_POOL.filter((topic) => {
    const slug = topic
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .replace(/\s+/g, "-")
      .slice(0, 60);
    return !existingSlugs.some((s) => s.includes(slug.slice(0, 20)));
  });

  if (availableTopics.length === 0) {
    console.log("All topics have been covered. Generating a trending topic...");
    // Generate a random new topic
    const trendResult = await callGemini(
      "Suggest ONE trending e-commerce topic relevant to Morocco in 2025. Return just the topic title in French, nothing else."
    );
    if (trendResult) availableTopics.push(trendResult.trim());
    else {
      console.log("No new topics available. Exiting.");
      return;
    }
  }

  const topic = availableTopics[Math.floor(Math.random() * availableTopics.length)];
  console.log(`Selected topic: ${topic}`);

  // Generate blog post
  const post = await generateBlogPost(topic);
  if (!post) {
    console.log("Failed to generate blog post. Exiting.");
    return;
  }

  console.log(`Generated: "${post.title}" (${post.slug})`);

  // Fetch image from Unsplash
  const image = await fetchUnsplashImage(post.tags?.[0] || "e-commerce morocco");
  let imagePath = "/blog/default.jpg";
  if (image) {
    const imageFilename = `${post.slug}.jpg`;
    writeFileSync(join(IMAGES_DIR, imageFilename), image.buffer);
    imagePath = `/blog/${imageFilename}`;
    console.log(`Image saved: ${imagePath}`);
  }

  // Save blog post
  const blogData = {
    ...post,
    image: imagePath,
    date: new Date().toISOString().split("T")[0],
    readTime: Math.ceil((post.content || "").split(/\s+/).length / 200).toString(),
    author: "Zidni Store",
    id: `blog-${Date.now()}`,
  };

  writeFileSync(
    join(BLOG_DIR, `${post.slug}.json`),
    JSON.stringify(blogData, null, 2)
  );

  console.log(`Blog post saved: content/blog/${post.slug}.json`);
  console.log("=== Auto-Refresh Complete ===");
}

main().catch(console.error);
