# Cloudflare React Starter

[![[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Aqsa55312/zurisky-portfolio-professional-minimalist-portfolio)]](https://developers.cloudflare.com/workers/)

A production-ready **React + TypeScript** starter template powered by **Cloudflare Workers**. Features **Shadcn UI**, **Tailwind CSS**, **React Router**, **Vite**, and a **Hono** backend for API routes. Perfect for modern SPAs, dashboards, and full-stack apps.

## 🚀 Features

- ⚛️ **React 18** + **TypeScript** + **Vite** (fast HMR & builds)
- 🎨 **Shadcn UI** + **Tailwind CSS** (accessible, customizable components)
- 🛣️ **React Router v6** + **Error Boundaries** (SPA routing with proper error handling)
- 🔄 **TanStack Query** (data fetching, caching, mutations)
- 🎭 **Dark Mode** (Next Themes + localStorage sync)
- 📱 **Mobile-First** (responsive design, mobile sidebar)
- 🛡️ **Production-Ready** (ESLint, TypeScript strict mode, error reporting)
- ☁️ **Cloudflare Workers** (serverless API routes with Hono)
- 📊 **Client Error Reporting** (automatic error tracking)
- ⚡ **Bun** (fast installs & dev server)

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, Shadcn UI, React Router, TanStack Query, Framer Motion |
| **Backend** | Cloudflare Workers, Hono |
| **UI/UX** | Lucide Icons, Sonner Toasts, Radix UI |
| **Dev Tools** | Bun, ESLint, Prettier |
| **Deployment** | Cloudflare Workers/Pages |

## 🚀 Quick Start

### Prerequisites
- [Bun](https://bun.sh) (Node.js alternative)
- [Cloudflare Account](https://dash.cloudflare.com/sign-up) (free tier works)

### 1. Clone & Install
```bash
git clone <your-repo>
cd <your-repo>
bun install
```

### 2. Development
```bash
bun run dev
```
- App: http://localhost:3000
- API: http://localhost:3000/api/health

### 3. Production Build
```bash
bun run build
```

## 📖 Usage

### Routing
Uses `createBrowserRouter` (Data APIs). Add routes in `src/main.tsx`:

```tsx
const router = createBrowserRouter([
  { path: "/", element: <HomePage />, errorElement: <RouteErrorBoundary /> },
  // Add your routes here
]);
```

Navigation: `<Link to="/about">About</Link>`

### API Routes
Add in `worker/userRoutes.ts`, restart dev server:

```ts
app.get('/api/test', (c) => c.json({ message: 'Works!' }));
```

### Error Handling
- Global: `ErrorBoundary` + `errorReporter`
- Route-specific: `RouteErrorBoundary`
- Automatic client-side error reporting to `/api/client-errors`

### Components
```tsx
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

function Example() {
  return (
    <Card>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
  )
}
```

### Layout with Sidebar
```tsx
import { AppLayout } from '@/components/layout/AppLayout'

function Dashboard() {
  return (
    <AppLayout>
      Your content
    </AppLayout>
  )
}
```

## 🔧 Development

| Script | Description |
|--------|-------------|
| `bun run dev` | Start dev server (3000) |
| `bun run build` | Production build |
| `bun run lint` | Lint code |
| `bun run preview` | Preview production build |
| `bun run cf-typegen` | Generate Cloudflare types |
| `bun run deploy` | Deploy to Cloudflare |

**Hot Reload**: Changes auto-reload. Dependencies (`package.json`, `bun.lock`) trigger cache clear.

**Sidebar**: Toggle with `⌘B` (Mac) / `Ctrl+B` (Win/Linux). Persistent via cookies.

## ☁️ Deployment

1. **Connect Cloudflare Account**:
   ```bash
   wrangler login
   ```

2. **Deploy**:
   ```bash
   bun run deploy
   ```
   Or use the **[Deploy to Cloudflare]** button:

   [![[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Aqsa55312/zurisky-portfolio-professional-minimalist-portfolio)]](https://developers.cloudflare.com/workers/)

**Custom Domain**: Update `wrangler.jsonc` → `wrangler deploy`.

**Preview Deployments**: `wrangler deploy --name preview-branch`.

## 🤝 Contributing

1. Fork & clone
2. `bun install`
3. Create branch: `git checkout -b feature/xyz`
4. Commit: `git commit -m "feat: add xyz"`
5. Push & PR

**Lint**: `bun run lint`

## 📄 License

MIT License - see [LICENSE](LICENSE) © [Your Name]

---

⭐ **Made with ❤️ on [Cloudflare Workers](https://workers.cloudflare.com/)**