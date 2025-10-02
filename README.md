# Instagram Link Tree

A modern, responsive link tree built with Next.js, TypeScript, and Tailwind CSS, perfect for Instagram bios and social media profiles.

## Features

- 🎨 Beautiful gradient background
- 📱 Fully responsive design
- ⚡ Fast loading with Next.js
- 🎯 Easy to customize
- 🔗 Multiple link styles (primary, secondary, accent, gradient)
- 📊 SEO optimized

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Profile Information

Edit `src/data/profile.ts` to update your profile information:

```typescript
export const profileData: ProfileData = {
  username: '@yourshopname',
  displayName: 'Your Shop Name',
  bio: '🛍️ Shop our latest collection\n✨ New arrivals weekly\n📦 Free shipping on orders $50+',
  profileImage: '/profile.svg',
  links: [
    // Your links here
  ]
};
```

### Adding Links

Each link in the `links` array can have different styles:

- `primary`: White background (default)
- `secondary`: Dark background  
- `accent`: Yellow accent color
- `gradient`: Purple to pink gradient

### Profile Image

Replace `/public/profile.svg` with your actual profile image. Supported formats: JPG, PNG, SVG, WebP.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

Build the project:
```bash
npm run build
```

## Project Structure

```
src/
├── app/                 # Next.js App Router
├── components/          # Reusable components
│   └── LinkButton.tsx   # Individual link button
├── data/               # Configuration data
│   └── profile.ts      # Profile information and links
└── types/              # TypeScript type definitions
    └── index.ts        # Type definitions
```

## Technologies Used

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **ESLint** - Code linting
