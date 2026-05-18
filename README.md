# Sparkle Home Finds

A modern, responsive landing page for discovering the best cleaning products, gadgets, and home cleaning tips.

![Next.js](https://img.shields.io/badge/Next.js-14.0-black?logo=next.js)
![React](https://img.shields.io/badge/React-18.2-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-06b6d4?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

✨ **Modern Design**
- Clean, professional UI with gradient hero section
- Responsive grid layout for all screen sizes
- Dark mode support
- Smooth animations and transitions

🎯 **Production-Ready**
- TypeScript with strict mode
- Server-side rendering (SSR)
- SEO optimized with metadata and Open Graph tags
- Accessibility compliant (WCAG)

🛠️ **Developer Experience**
- ESLint for code quality
- Jest for unit testing
- Tailwind CSS for styling
- Environment variable support

📱 **Responsive**
- Mobile-first design approach
- Optimized for all devices (mobile, tablet, desktop)
- Touch-friendly buttons and interactions

♿ **Accessible**
- ARIA labels and roles
- Keyboard navigation support
- Focus states for all interactive elements
- Screen reader friendly

🌓 **Dark Mode**
- Built-in dark mode support
- Respects user's system preferences

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Framework**: [React 18](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Testing**: [Jest](https://jestjs.io/) + [React Testing Library](https://testing-library.com/)
- **Linting**: [ESLint](https://eslint.org/)

## Getting Started

### Prerequisites

- Node.js 16.8 or later
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/parkazroads2/sparkle-home-finds.git
   cd sparkle-home-finds
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page (main landing page)
│   └── globals.css         # Global styles
├── components/
│   └── ProductCard.tsx     # Reusable product card component
├── public/                 # Static assets
└── styles/                 # Additional stylesheets (if needed)
```

## Configuration Files

- `next.config.js` - Next.js configuration
- `tailwind.config.ts` - Tailwind CSS theme configuration
- `tsconfig.json` - TypeScript configuration
- `jest.config.js` - Jest testing configuration
- `.eslintrc.json` - ESLint configuration
- `postcss.config.js` - PostCSS configuration

## Environment Variables

Create a `.env.local` file based on `.env.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_GA_ID=  # Optional: Google Analytics ID
```

## Deployment

### Deploy to Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Next.js and configure it
5. Click "Deploy"

### Deploy to Other Platforms

**Docker:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

**Other Options:**
- AWS Amplify
- Netlify
- Railway
- Render

## Performance Optimization

- ✅ Image optimization with Next.js Image component
- ✅ Code splitting and lazy loading
- ✅ CSS minification with Tailwind
- ✅ Server-side rendering for better SEO
- ✅ Automatic static optimization

## Accessibility

This project follows WCAG 2.1 Level AA standards:

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation
- Focus management
- Color contrast compliance
- Screen reader friendly

Test accessibility with:
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [WAVE](https://wave.webaim.org/)

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm test -- --coverage
```

## Code Quality

```bash
# Run ESLint
npm run lint

# Fix ESLint issues (when possible)
npm run lint -- --fix
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Write TypeScript for all code
- Follow the existing code style
- Add tests for new features
- Update documentation as needed
- Ensure all checks pass before submitting a PR

## Troubleshooting

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### Build errors
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

### Module not found errors
```bash
rm -rf node_modules package-lock.json
npm install
```

## Performance Metrics

Target Core Web Vitals:
- ⚡ Largest Contentful Paint (LCP): < 2.5s
- 🎯 Cumulative Layout Shift (CLS): < 0.1
- ⏱️ First Input Delay (FID): < 100ms

Check your performance with [PageSpeed Insights](https://pagespeed.web.dev/)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For issues, questions, or suggestions:

1. Check existing [GitHub Issues](https://github.com/parkazroads2/sparkle-home-finds/issues)
2. Create a new issue if not already reported
3. Include details: error message, steps to reproduce, environment info

## Roadmap

- [ ] Add product detail pages
- [ ] Implement product search and filtering
- [ ] Add blog section for cleaning tips
- [ ] Create contact form
- [ ] Implement shopping cart
- [ ] Add user authentication
- [ ] Integration with payment systems
- [ ] Add product reviews and ratings

## Changelog

### v1.0.0 (2026-05-18)
- Initial release
- Landing page with featured products
- Responsive design
- Dark mode support
- Accessibility compliance

---

**Made with ❤️ by [parkazroads2](https://github.com/parkazroads2)**
