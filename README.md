# 🚀 Hasan Utshob - Personal Portfolio

A modern, responsive personal portfolio website showcasing my journey as a MERN Stack Developer. Built with React, Vite, and enhanced with smooth animations and interactive elements.

![Portfolio Preview](https://i.ibb.co.com/yBMsHT9h/portfolio.png)

## 🌟 Live Demo

🔗 **[View Live Portfolio](https://hasanutshob.netlify.app/)** _(Replace with your actual deployment URL)_

## 👨‍💻 About Me

Hi! I'm **Hasan Utshob**, a passionate MERN Stack Developer from Bangladesh with hands-on experience in building high-performance, scalable web applications. I specialize in MongoDB, Express.js, React, Node.js, and modern UI frameworks like Tailwind CSS and Framer Motion.

- 📧 **Email**: shutshob@gmail.com
- 📱 **Phone**: +8801601949074
- 📍 **Location**: Sardarpara, Jamalpur Sadar, Bangladesh
- 🎂 **Birthday**: January 06, 2002

## ✨ Features

### 🎨 Design & User Experience

- **Responsive Design** - Optimized for all devices (mobile, tablet, desktop)
- **Dark/Light Theme** - Toggle between themes with DaisyUI
- **Smooth Animations** - Enhanced with Framer Motion and GSAP
- **Modern UI** - Clean, professional design with Tailwind CSS
- **Interactive Elements** - Engaging user interactions and hover effects

### 📱 Portfolio Sections

- **About** - Personal introduction and professional summary
- **Resume** - Education, experience, skills, and certifications
- **Portfolio** - Showcase of 4+ major projects with detailed information
- **Contact** - Contact form with EmailJS integration

### 🛠️ Technical Features

- **Single Page Application** - Fast navigation with React Router
- **Lazy Loading** - Optimized image loading for better performance
- **SEO Optimized** - Meta tags and structured data
- **Performance Optimized** - Code splitting and bundle optimization
- **Cross-browser Compatible** - Works on all modern browsers

## 🛠️ Tech Stack

### Frontend

- **React 19.1.1** - Modern React with latest features
- **Vite 7.1.0** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **Tailwind CSS 4.1.11** - Utility-first CSS framework
- **DaisyUI 5.0.50** - Tailwind CSS components

### Animations & Interactions

- **Framer Motion 12.23.12** - Advanced animations and gestures
- **GSAP 3.13.0** - High-performance animations
- **React Spring** - Spring-physics based animations
- **React Type Animation** - Typewriter effect animations

### Additional Libraries

- **React Icons 5.5.0** - Icon library
- **EmailJS** - Contact form email service
- **React Intersection Observer** - Scroll-based animations
- **ImagesLoaded** - Image loading detection

### Development Tools

- **ESLint** - Code linting and formatting
- **Vite Plugin React** - React support for Vite
- **Node.js** - Runtime environment

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/HasanUtshob/MyPortfolio.git
cd MyPortfolio
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Start development server**

```bash
npm run dev
# or
yarn dev
```

4. **Open in browser**

```
http://localhost:5173
```

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📁 Project Structure

```
MyPortfolio/
├── public/
│   ├── _redirects          # Netlify redirects
│   └── vite.svg           # Vite logo
├── src/
│   ├── assets/
│   │   ├── images/        # Static images
│   │   └── Project/       # Project screenshots
│   ├── components/
│   │   ├── About.jsx      # About section
│   │   ├── Contact.jsx    # Contact form
│   │   ├── Layout.jsx     # Main layout
│   │   ├── Navbar.jsx     # Navigation
│   │   ├── Portfolio.jsx  # Projects showcase
│   │   ├── Resume.jsx     # Resume section
│   │   ├── Sidebar.jsx    # Sidebar navigation
│   │   └── ...           # Other components
│   ├── data/
│   │   └── portfolioData.js # Portfolio content data
│   ├── utils/
│   │   ├── imagePreloader.js
│   │   ├── lazyLoad.js
│   │   └── ...           # Utility functions
│   ├── App.jsx           # Main App component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── package.json          # Dependencies
├── vite.config.js        # Vite configuration
└── README.md            # Project documentation
```

## 🎯 Featured Projects

### 1. HurryUp Express - Courier Management System

- **Tech**: React, Node.js, MongoDB, Socket.IO, Google Maps API
- **Features**: Multi-language support, real-time tracking, payment integration
- **Live**: [HurryUp Express](https://hurryupexpress.netlify.app/)

### 2. SportiVox - Sports Management System

- **Tech**: React, Node.js, MongoDB, Stripe API, Firebase Auth
- **Features**: Court booking, payment processing, admin dashboard
- **Live**: [SportiVox](https://sportivox-eb2eb.web.app/)

### 3. NutriTrack - Food Tracking Application

- **Tech**: React, Node.js, MongoDB, Firebase Auth
- **Features**: Food inventory management, expiry tracking, smart alerts
- **Live**: [NutriTrack](https://nutritrack-app-72ddb.web.app/)

### 4. My Plant Diary - Plant Care Management

- **Tech**: React, Node.js, MongoDB, JWT
- **Features**: Plant care tracking, watering schedules, health monitoring
- **Live**: [My Plant Diary](https://my-plant-dairy.web.app/)

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Netlify

1. Build the project: `npm run build`
2. Upload `dist` folder to Netlify
3. Configure redirects with `_redirects` file

### Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

### Deploy to GitHub Pages

```bash
npm install --save-dev gh-pages
npm run build
npm run deploy
```

## 🎨 Customization

### Update Personal Information

Edit `src/data/portfolioData.js` to update:

- Personal details
- Projects
- Skills
- Experience
- Education

### Modify Styling

- **Colors**: Update Tailwind config or DaisyUI themes
- **Fonts**: Change Google Fonts in `index.html`
- **Animations**: Modify Framer Motion configurations

### Add New Sections

1. Create new component in `src/components/`
2. Add route in `src/App.jsx`
3. Update navigation in `src/components/Navbar.jsx`

## 📧 Contact Form Setup

The contact form uses EmailJS for sending emails. To set it up:

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Create an email service and template
3. Add your EmailJS credentials to the Contact component
4. Test the form functionality

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/HasanUtshob/MyPortfolio/issues).

### How to Contribute

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** - For the amazing React library
- **Vite Team** - For the fast build tool
- **Tailwind CSS** - For the utility-first CSS framework
- **Framer Motion** - For smooth animations
- **Programming Hero** - For the comprehensive web development course

## 📞 Connect With Me

- 🌐 **Portfolio**: [Your Portfolio URL]
- 💼 **LinkedIn**: [linkedin.com/in/md-hasan-utshob](https://linkedin.com/in/md-hasan-utshob)
- 🐙 **GitHub**: [github.com/HasanUtshob](https://github.com/HasanUtshob)
- 📘 **Facebook**: [facebook.com/Shahriahasanutshob](https://www.facebook.com/Shahriahasanutshob/)
- 📱 **WhatsApp**: [+8801601949074](https://api.whatsapp.com/send/?phone=%2B8801601949074&text&type=phone_number&app_absent=0)

---

⭐ **If you found this project helpful, please give it a star!** ⭐

Made with ❤️ by [Hasan Utshob](https://github.com/HasanUtshob)
