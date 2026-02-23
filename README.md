# WishWave.pk 💜

> Birthday surprises jo dil choo jayein

Pakistan's first AI-powered personalized birthday surprise platform.

## 🏗️ Project Structure

```
wishwave/
├── frontend/          # Next.js 14 App (Vercel pe deploy)
├── backend/           # FastAPI Python Backend (Railway pe deploy)
└── supabase/          # Database schema
```

## 🚀 Quick Start

### 1. Supabase Setup
1. [supabase.com](https://supabase.com) pe account banao
2. New project create karo
3. SQL Editor mein `supabase/migrations/001_initial_schema.sql` run karo
4. Project URL aur anon key copy karo

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.local.example .env.local
# .env.local mein apne keys fill karo
npm run dev
```

### 3. Backend Setup
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# .env mein apne keys fill karo
uvicorn app.main:app --reload --port 8000
```

## 🔑 Required API Keys

| Service | Kahan se lo | Free Tier |
|---------|-------------|-----------|
| Supabase | supabase.com | ✅ 500MB DB |
| Anthropic (Claude) | console.anthropic.com | ❌ $5 min |
| Google Gemini | aistudio.google.com | ✅ 60 req/min |
| Cloudinary | cloudinary.com | ✅ 25GB |
| Resend (Email) | resend.com | ✅ 3000/month |

## 📦 Tech Stack

**Frontend:** Next.js 14, TypeScript, Tailwind CSS, Supabase JS, Framer Motion

**Backend:** FastAPI, Python 3.11+, Supabase Python, Anthropic SDK, Google Generative AI

**Database:** Supabase (PostgreSQL)

**Storage:** Cloudinary (photos)

**Deployment:** Vercel (frontend) + Railway (backend)

## 🎯 Features

### Free
- AI birthday poem (Claude + Gemini)
- 10 stock photos per relationship with quotes
- 4 background music tracks
- Security code lock
- Midnight surprise countdown
- Group messages (real-time)
- WhatsApp share + QR code
- WishWave watermark

### Paid (Rs. 50-100)
- Custom photo upload (Cloudinary)
- No watermark
- Instagram story format
- Longer AI poem

## 🗺️ Development Roadmap

- [x] Step 1: Project setup
- [x] Step 2: Frontend UI shell
- [ ] Step 3: Backend API + Database
- [ ] Step 4: AI Poem generation
- [ ] Step 5: Wish display page
- [ ] Step 6: Group wish system
- [ ] Step 7: Share features
- [ ] Step 8: Payment integration
- [ ] Step 9: Custom photo upload
- [ ] Step 10: Polish + launch

## 📞 Contact

Made with 💜 in Pakistan — [wishwave.pk](https://wishwave.pk)
