# Atelier Architecture Portfolio

A high-end, luxury architecture portfolio website built with React and Vite, featuring a minimalist design aesthetic perfect for professional architecture firms.

## 🎨 Design Features

- **Premium Typography**: Playfair Display for headings, Inter for body text
- **Minimalist Aesthetic**: Clean layouts with generous white space
- **Luxury Color Palette**: Neutral tones (white, off-white, beige, charcoal)
- **Smooth Animations**: Subtle hover effects and transitions
- **Fully Responsive**: Optimized for all devices

## 🏗️ Website Sections

1. **Hero Section** - Full-width imagery with compelling headline
2. **About** - Firm profile, philosophy, team, and achievements
3. **Services** - Comprehensive service offerings and process
4. **Projects** - Filterable portfolio with detailed project pages
5. **Contact** - Contact form and studio information
6. **Footer** - Navigation and social links

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173` to view the website.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
architecture-portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Projects.jsx
│   │   ├── Projects.css
│   │   ├── ProjectDetail.jsx
│   │   ├── ProjectDetail.css
│   │   ├── Services.jsx
│   │   ├── Services.css
│   │   ├── Contact.jsx
│   │   └── Contact.css
│   ├── data/
│   │   └── projectsData.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
└── package.json
```

## 🎯 Key Features

- **React Router** for seamless navigation
- **Reusable Components** for maintainability
- **Static Data** (no backend required)
- **SEO-Friendly** semantic HTML
- **Accessible** design with proper contrast
- **Performance Optimized** with lazy loading ready

## 🎨 Customization

### Update Content

Edit `src/data/projectsData.js` to modify:
- Project information
- Team members
- Client testimonials

### Change Colors

Modify CSS variables in `src/index.css`:
```css
:root {
  --color-primary: #1a1a1a;
  --color-accent: #8b7355;
  /* ... */
}
```

### Replace Images

Update image URLs in:
- `projectsData.js` for projects
- Component files for hero sections

## 📦 Technologies

- React 18
- React Router DOM
- Vite
- CSS3 (Custom Properties)
- Google Fonts (Playfair Display, Inter)

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available for personal and commercial use.

---

Built with ❤️ for architecture professionals
