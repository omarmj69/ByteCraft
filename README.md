# ByteCraft - Modern Web & Mobile Solutions

A premium software development agency website built with Next.js featuring Arabic language support and dark/light mode.

## Features

- **Next.js 16.2.6** - Modern React framework
- **Arabic Language Support** - Full i18n implementation with RTL layout
- **Dark/Light Mode** - Theme switching with system preference detection
- **Responsive Design** - Mobile-first approach
- **Modern UI Components** - Built with shadcn/ui and Base UI
- **Performance Optimized** - Fast loading and smooth animations

## Project Structure

```
app/
├── page.tsx              # Root redirect to /en
├── en/                   # English version
│   ├── layout.tsx       # English layout
│   └── page.tsx         # English homepage
├── ar/                   # Arabic version
│   ├── layout.tsx       # Arabic layout (RTL)
│   └── page.tsx         # Arabic homepage
└── globals.css          # Global styles with theme variables
components/              # Reusable components
├── theme-provider.tsx   # Dark/light mode provider
├── theme-toggle.tsx     # Theme switcher component
├── language-switcher.tsx # Arabic/English switcher
└── ...                  # Other UI components
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

2. Run the development server:
   ```bash
   npm run dev
   # or
   pnpm dev
   # or
   yarn dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Language Support

- **English**: Access at `/en`
- **Arabic**: Access at `/ar` (RTL layout)

The language switcher in the header allows switching between English and Arabic versions.

## Theme Support

- **Dark Mode**: Default theme
- **Light Mode**: Toggle via theme switcher in header
- **System Preference**: Automatically detects system theme preference

## Key Changes from Original

1. **Project Rename**: Changed from "Nexora" to "ByteCraft"
2. **Arabic Support**: Added full i18n implementation
3. **Theme System**: Implemented dark/light mode switching
4. **Updated Components**: All components updated with ByteCraft branding
5. **Modern Structure**: Reorganized for better i18n support

## Dependencies

- `next`: 16.2.6
- `react`: ^19
- `next-intl`: ^3.7.0 (for i18n)
- `shadcn`: ^4.8.0 (UI components)
- `@base-ui/react`: ^1.5.0 (base UI components)
- `lucide-react`: ^1.16.0 (icons)

## Development

- The project uses TypeScript for type safety
- Tailwind CSS for styling
- ESLint for code quality
- PostCSS for CSS processing

## Deployment

The project is ready for deployment on Vercel, Netlify, or any other Next.js-compatible hosting platform.