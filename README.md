# Dawnlight Foundation Website

A Next.js clone of the Dawnlight Foundation website featuring a modern, responsive design built with Tailwind CSS.

## Features

- 🎨 Modern, responsive UI built with Tailwind CSS
- ⚡ Built with Next.js 14 and React 18
- 📱 Fully responsive design for mobile, tablet, and desktop
- 🎯 Sections include:
  - Header with navigation
  - Hero section with call-to-action
  - Statistics showcase
  - About Us section
  - Programs overview
  - Get Involved section
  - Upcoming Events
  - Footer with newsletter signup

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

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

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
dawnlight/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page with all sections
│   └── globals.css      # Global styles with Tailwind
├── public/
│   └── images/          # Image assets
├── package.json
├── tailwind.config.js   # Tailwind configuration
├── tsconfig.json        # TypeScript configuration
└── next.config.js       # Next.js configuration
```

## Technologies Used

- **Next.js 14** - React framework
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework

## Notes

- This is a UI-only clone - forms and buttons are non-functional
- All images are included in the `/public/images/` directory
- The design is fully responsive and follows modern web standards

## License

This is a clone project for educational purposes.


