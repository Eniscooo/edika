# Edike Africa - Parent Pay Platform

A modern web application for African parents to pay school fees instantly with flexible repayment plans.

## 🚀 Features

- **Instant School Fee Payments** - Pay your child's school fees within 24 hours
- **Flexible Repayment Plans** - Choose a plan that fits your budget
- **Secure & Trusted** - Bank-level security for your peace of mind
- **Direct to School** - Payments go directly to your school
- **Parent-Friendly** - Simple, intuitive interface

## 🛠️ Tech Stack

This project is built with:

- **Vite** - Fast build tool and dev server
- **React 18** - Modern UI library
- **TypeScript** - Type-safe JavaScript
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **Framer Motion** - Animation library
- **React Query** - Data fetching and caching
- **React Helmet Async** - SEO and meta tag management

## 📋 Prerequisites

- Node.js 18+ and npm (or bun)
- Git

## 🏃 Getting Started

### Installation

1. Clone the repository:
```bash
git clone <YOUR_GIT_URL>
cd edike-parent-pay
```

2. Install dependencies:
```bash
npm install
# or
bun install
```

3. Copy environment variables:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
# or
bun dev
```

The app will be available at `http://localhost:8080`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🏗️ Project Structure

```
src/
├── components/        # Reusable React components
│   ├── layout/        # Layout components (Navbar, Footer)
│   ├── sections/      # Page sections
│   └── ui/            # UI components (shadcn/ui)
├── pages/             # Page components
├── hooks/             # Custom React hooks
├── lib/               # Utility functions
└── assets/            # Static assets (images, etc.)
```

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

### Deploy Options

- **Vercel**: Connect your GitHub repo and deploy automatically
- **Netlify**: Drag and drop the `dist` folder or connect via Git
- **Cloudflare Pages**: Connect your repository for automatic deployments
- **Traditional Hosting**: Upload the `dist` folder contents to your web server

## 🔧 Configuration

### Environment Variables

See `.env.example` for available environment variables.

### Vite Configuration

The Vite configuration is in `vite.config.ts`. Key features:
- Code splitting for vendor and UI libraries
- Path aliases (`@/` for `src/`)
- Optimized build settings

## 📱 Features

- **SEO Optimized** - Dynamic meta tags per page
- **Error Boundaries** - Graceful error handling
- **Code Splitting** - Lazy-loaded routes for better performance
- **Responsive Design** - Mobile-first approach
- **Accessibility** - WCAG compliant components

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary and confidential.

## 📞 Support

For support, email support@edike.africa or visit our [contact page](https://edike.africa/contact).

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
