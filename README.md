# Eleganti - Luxury Interior Design Website

A sophisticated Next.js website for a luxury interior design studio, featuring elegant animations, custom typography, and responsive design.

## 🌟 Features

- **Custom Typography**: Brown Sugar font from Canva for headings with elegant styling
- **Dynamic Hero Section**: Image slideshow with unique titles and subtitles
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **Modern UI Components**: Ornamental frames, glass morphism effects, and smooth animations
- **Multiple Pages**: Home, About, Projects, Services, Journal, and Contact
- **Interactive Elements**: Project filtering, newsletter signup, contact forms
- **Performance Optimized**: Font preloading, image optimization, and efficient CSS

## 🚀 Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

```
Eleganti/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Hero.js         # Dynamic hero section
│   │   ├── Navbar.js       # Navigation component
│   │   ├── ProjectCard.js  # Project display cards
│   │   └── frames/         # Ornamental frame components
│   ├── pages/              # Next.js pages
│   │   ├── index.js        # Home page
│   │   ├── about.js        # About page
│   │   ├── projects.js     # Portfolio page
│   │   ├── services.js     # Services page
│   │   ├── journal.js      # Blog/Journal page
│   │   └── contact.js      # Contact page
│   └── styles/             # CSS modules
│       ├── Home.module.css
│       ├── Hero.module.css
│       └── [page].module.css
├── public/
│   ├── fonts/              # Custom fonts
│   │   └── brown-sugar.woff2
│   └── images/             # Project images
└── README.md
```

## 🎨 Design Features

### Typography
- **Primary Font**: Brown Sugar (custom font from Canva)
- **Secondary Fonts**: Playfair Display, Cormorant Garamond
- **Font Weights**: 400 (normal), 500 (medium), 600 (semi-bold)

### Color Palette
- **Primary Gold**: #b08d57, #d4af37
- **Dark**: #1a1a1a, #2c2c2c
- **Light**: #fafafa, #ffffff
- **Text**: #666 (secondary), #1a1a1a (primary)

### Key Components
- **Hero Section**: Dynamic slideshow with 8 interior design images
- **Statistics Section**: Clean white background with responsive layout
- **Project Cards**: Interactive cards with hover effects
- **Ornamental Frames**: Decorative borders for content sections

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🛠️ Technologies Used

- **Framework**: Next.js 13+ (Pages Router)
- **Styling**: CSS Modules with custom properties
- **Images**: Next.js Image component with optimization
- **Fonts**: Custom font loading with preload optimization
- **Icons**: Custom SVG icons and illustrations

## 🎯 Performance Optimizations

- Font preloading for faster text rendering
- Image optimization with Next.js Image component
- CSS modules for scoped styling
- Responsive images with proper sizing
- Hardware acceleration for smooth animations

## 📄 Pages Overview

1. **Home** - Hero slideshow, statistics, introduction, projects preview
2. **About** - Company story, team members, philosophy, statistics
3. **Projects** - Portfolio gallery with category filtering
4. **Services** - Service offerings, process steps, pricing information
5. **Journal** - Blog articles with categories and newsletter signup
6. **Contact** - Contact form, studio information, testimonials

## 🚀 Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/pages/building-your-application/deploying) for more details.

## 📝 License

This project is for demonstration purposes. All images and content are used for educational purposes only.
