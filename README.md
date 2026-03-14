# Zidni Store - Moroccan AI-Powered E-Commerce Platform

A production-ready, AI-powered e-commerce website targeting the Moroccan market. Built with Next.js 14+, TypeScript, Tailwind CSS, Framer Motion, and multi-provider AI integration (Gemini, Grok, Mistral).

## Features

### Core
- **Bilingual Support** - French (primary) and Arabic with full RTL support
- **Dark/Light Mode** - Theme toggle with system preference detection
- **16 Complete Sections** - Header, Hero, TrustBar, About, Services, How It Works, Testimonials, Stats, Pricing, Portfolio, Team, Blog, FAQ, Contact, Newsletter, Footer
- **Moroccan-Inspired Design** - Terracotta, royal blue, emerald, gold color palette
- **Responsive Design** - Mobile-first approach, works on all devices
- **Smooth Animations** - Framer Motion scroll reveals, hover effects, micro-interactions
- **SEO Optimized** - Meta tags, Open Graph, JSON-LD structured data, sitemap, robots.txt
- **WhatsApp Integration** - Floating button (critical for Moroccan market)
- **Cookie Consent** - GDPR/CNDP compliant banner
- **Custom Error Pages** - Styled 404 and 500 pages
- **Accessible** - WCAG 2.1 AA, skip-to-content, focus rings, prefers-reduced-motion

### AI-Powered Features
- **AI Product Manager** - Upload a product image + price → AI generates name, description, category, tags, SEO metadata, marketing hooks
- **AI Chatbot** - Knows the entire site, answers customer questions 24/7 using Grok
- **AI Blog Writer** - Auto-generates SEO-optimized blog posts every 3 days via CRON
- **AI Content Humanizer** - Removes AI-typical phrases, varies sentence structure, natural tone
- **Admin Dashboard** (`/admin`) - Manage products and blogs with AI assistance

### AI Distribution
| AI Model | Task | Why |
|----------|------|-----|
| **Gemini** (Google) | Product image analysis, content generation, blog writing | Best at vision & long content |
| **Grok** (xAI) | Chatbot, customer service | Best at natural conversation |
| **Mistral** (HuggingFace) | Fallback for all tasks | Free, reliable fallback |

## Tech Stack

- **Framework**: Next.js 14+ (App Router) with TypeScript
- **Styling**: Tailwind CSS v4 with custom Moroccan theme
- **Animations**: Framer Motion
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Fonts**: Cairo (Arabic + Latin), Geist Mono
- **Theme**: next-themes for dark/light mode
- **State**: Zustand for global state (products, cart, chat, admin)
- **AI**: Google Gemini, xAI Grok, Mistral (HuggingFace)
- **CRON**: GitHub Actions for auto content refresh

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

```bash
# Extract the ZIP
unzip mroc-str-V2.zip
cd mroc-str-V2

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Edit .env.local with your API keys

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
  app/
    layout.tsx        # Root layout with SEO structured data
    page.tsx          # Main page with all 16 sections
    providers.tsx     # Theme + Language providers
    admin/page.tsx    # Admin dashboard (product + blog management)
    products/
      page.tsx        # Product listing with search & filters
      [id]/page.tsx   # Product detail page
    api/
      ai/route.ts     # AI content generation endpoint
      chat/route.ts   # Chatbot endpoint
      products/route.ts # Product CRUD API
      upload/route.ts  # Image upload endpoint
      newsletter/route.ts # Newsletter subscription
    sitemap.ts        # Auto-generated sitemap
    robots.ts         # Robots.txt configuration
    not-found.tsx     # Custom 404 page
    error.tsx         # Custom error boundary
  components/
    layout/           # Header, Footer
    sections/         # All 16 page sections
    chat/             # AI Chatbot widget
    shared/           # WhatsApp button, Cookie consent
    ui/               # Reusable UI components
  content/
    fr.ts             # French translations
    ar.ts             # Arabic translations
    products/         # Product JSON files (auto-managed)
    blog/             # Blog post JSON files (auto-generated)
  lib/
    ai-engine.ts      # Multi-provider AI system
    seo-engine.ts     # SEO structured data generators
    store.ts          # Zustand global state
    utils.ts          # Utility functions
  hooks/              # Custom React hooks
  types/              # TypeScript interfaces
scripts/
  auto-refresh.mjs    # CRON script for auto blog generation
.github/
  workflows/
    auto-refresh.yml  # GitHub Actions CRON (every 3 days)
```

## Environment Variables

All API keys should be stored in **Cloudflare secrets** for production. For local development, use `.env.local`:

| Variable | Description | Where to Get |
|----------|-------------|--------------|
| `GEMINI_API_KEY` | Google Gemini API key | [aistudio.google.com](https://aistudio.google.com) (free) |
| `GROK_API_KEY` | xAI Grok API key | [console.x.ai](https://console.x.ai) |
| `HF_API_KEY` | HuggingFace API key | [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens) (free) |
| `UNSPLASH_ACCESS_KEY` | Unsplash image API | [unsplash.com/developers](https://unsplash.com/developers) (free) |
| `NEXT_PUBLIC_SITE_URL` | Your domain URL | Your domain |
| `NEXT_PUBLIC_ADMIN_PASSWORD` | Admin dashboard password | Choose a strong password |

## Deployment on Cloudflare + Hetzner

### Option 1: Hetzner Server with Cloudflare DNS

1. **On your Hetzner server:**

```bash
# Install Node.js 20+
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo bash -
sudo apt-get install -y nodejs

# Clone or upload the project
cd /var/www
# Upload your files here

# Install dependencies
npm install

# Build
npm run build

# Install PM2 for process management
sudo npm install -g pm2

# Start the app
pm2 start npm --name "zidni-store" -- start
pm2 startup
pm2 save
```

2. **Configure Nginx reverse proxy:**

```nginx
server {
    listen 80;
    server_name zidnistore.ma www.zidnistore.ma;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

3. **Enable SSL with Certbot:**

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d zidnistore.ma -d www.zidnistore.ma
```

4. **Configure Cloudflare:**
   - Add your domain to Cloudflare
   - Point DNS A record to your Hetzner server IP
   - Enable Cloudflare proxy (orange cloud)
   - Set SSL mode to "Full (strict)"
   - Enable "Always Use HTTPS"

### Option 2: Cloudflare Pages (Static Export)

```bash
# Add to next.config.ts: output: 'export'
npm run build
# Deploy the 'out' folder to Cloudflare Pages
```

### Cloudflare Secrets Setup

In Cloudflare dashboard → Workers & Pages → Settings → Environment Variables:
- Add all variables from `.env.example` as encrypted secrets
- These will be available to your application at runtime

## GitHub Actions Auto-Refresh

The CRON job runs every 3 days to generate new blog content:

1. Go to your GitHub repo → Settings → Secrets and Variables → Actions
2. Add these repository secrets:
   - `GEMINI_API_KEY`
   - `GROK_API_KEY`
   - `HF_API_KEY`
   - `UNSPLASH_ACCESS_KEY`
3. The workflow at `.github/workflows/auto-refresh.yml` will:
   - Generate a new blog post using AI
   - Fetch a relevant image from Unsplash
   - Commit and push changes → triggers auto-deploy

## Admin Dashboard

Access at `/admin` with your admin password.

**Product Management:**
1. Enter product price
2. Upload product image
3. AI analyzes image and generates: name, description, category, tags, hooks, SEO metadata
4. Preview and edit if needed
5. Save → product appears on `/products`

**Blog Management:**
1. Enter a topic
2. AI generates a full blog post with SEO optimization
3. Preview the generated content
4. Posts are stored in `content/blog/`

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Terracotta | `#C65D3E` | Primary / CTA |
| Royal Blue | `#1E3A8A` | Secondary |
| Emerald | `#047857` | Success states |
| Gold | `#D4A843` | Accent / Highlights |
| Sand | `#F5E6D3` | Light backgrounds |
| Midnight | `#1A1A2E` | Dark backgrounds |

## License

All rights reserved. © Zidni Store
