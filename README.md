# KORA AIDEN - Luxury Fashion Website

A sleek, modern, luxury fashion multi-page website for KORA AIDEN brand. Built with React, Tailwind CSS, and Framer Motion.

## Features

- 🎨 **Modern Design**: Sleek, bold, and contemporary with neon green accents
- 📱 **Fully Responsive**: Flawless experience on all devices
- ⚡ **Fast Performance**: Optimized with Vite and lazy loading
- 🎭 **Smooth Animations**: Powered by Framer Motion
- 🛍️ **E-commerce Ready**: Shopping cart and product management
- 🖼️ **Gallery**: Beautiful masonry layout with lightbox
- 📧 **Contact Forms**: Fully functional contact and newsletter forms

## Tech Stack

- **React 18+** - UI framework
- **React Router DOM v6** - Routing
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Vite** - Build tool

## Project Structure

```
kora-aiden-website/
├── public/
│   ├── logo.png
│   ├── images/        # Product and gallery images
│   └── videos/        # Hero background videos
├── src/
│   ├── components/    # Reusable components
│   ├── pages/         # Page components
│   ├── App.jsx        # Main app component
│   ├── main.jsx       # Entry point
│   └── index.css      # Global styles
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Pages

- **Home** (`/`) - Hero video, featured collections, why choose us, latest gallery
- **Collections** (`/collections`) - Overview of bespoke and ready-to-wear collections
- **Bespoke** (`/bespoke`) - Custom tailoring service with gallery and process
- **Ready to Wear** (`/ready-to-wear`) - Product catalog with filters and product details
- **Gallery** (`/gallery`) - Image gallery with masonry layout and lightbox
- **About** (`/about`) - Brand story, values, and mission
- **Contact** (`/contact`) - Contact form, FAQ, and business information

## Brand Colors

- **Primary Black**: `#000000`
- **Deep Black**: `#0a0a0a`
- **Charcoal**: `#1a1a1a`
- **Neon Green**: `#7FFF00` (Primary accent)
- **Electric Lime**: `#BFFF00` (Secondary accent)
- **Pure White**: `#FFFFFF`
- **Light Gray**: `#E5E5E5`
- **Dark Gray**: `#333333`

## Customization

### Update Contact Information

Edit the contact details in `src/pages/Contact.jsx`:
- Email address
- Phone number
- WhatsApp number
- Business address
- Business hours

### Update Social Media Links

Edit social media links in:
- `src/components/Footer.jsx`
- `src/pages/Contact.jsx`
- `src/components/WhatsAppButton.jsx`

### Add Products

Products are currently generated dynamically. To add real products, update the products array in `src/pages/ReadyToWear.jsx`.

### Update Images

Replace images in the `public/images/` folder. The site uses:
- Images 1-20: Bespoke collection
- Images 20-47: Ready to Wear collection

## Deployment

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Vercel

1. Connect your repository to Vercel
2. Vercel will automatically detect Vite and configure the build

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 KORA AIDEN. All rights reserved.

## Support

For support, email info@koraaiden.com or contact us through the website contact form.

