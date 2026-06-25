# 🚀 Ashiqur Rahman — Full-Stack Developer Portfolio

<div align="center">

### 🌐 **[Live Demo](https://ashiqur-portfolio0.vercel.app/)** &nbsp;|&nbsp; 📦 **[Client Repo](https://github.com/ashiqurrhmn/ashiqur-portfolio-client)** &nbsp;|&nbsp; 🔌 **[Server Repo](https://github.com/ashiqurrhmn/ashiqur-portfolio-server)**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Native-47A248?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
[![Express.js](https://img.shields.io/badge/Express.js-5-000000?style=for-the-badge&logo=express)](https://expressjs.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

A **production-grade** personal portfolio with a dynamic, secure admin dashboard, contact management, and a modern, responsive UI.

</div>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Tech Stack](#-tech-stack)
- [Key Features](#-key-features)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
- [Deployment](#-deployment)
- [Author](#-author)

---

## 🎯 Overview

**Ashiqur Rahman Portfolio** is a fully-featured personal portfolio and content management platform, demonstrating modern full-stack development practices. It showcases my projects, skills, and experience, while providing a secure admin dashboard for dynamic content updates and message management.

### Why This Project Stands Out

- ✅ **Dynamic Dashboard** — Dedicated admin dashboard to manage projects and portfolio content.
- ✅ **Secure Authentication** — Admin access locked behind secure authentication.
- ✅ **Email Integration** — Seamless contact form with automated email delivery via Nodemailer.
- ✅ **Smooth Animations** — Page transitions and micro-animations using Framer Motion.
- ✅ **Modern Styling** — Built with Tailwind CSS v4 for a beautiful, responsive design.
- ✅ **Production Deployed** — Vercel (frontend) + Express server + MongoDB database.

---

## 🔧 Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **Next.js 16** | App Router, React Server Components |
| **React 19** | UI library with modern concurrent features |
| **Tailwind CSS v4** | Utility-first responsive styling |
| **Framer Motion** | Page transitions and micro-animations |
| **Lucide React** | Beautiful and consistent icons |

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js + Express.js** | High-performance REST API server |
| **MongoDB** | NoSQL database via native MongoDB driver |
| **Nodemailer** | Email processing and delivery |
| **Cors & Dotenv** | Middleware and environment configuration |

---

## ✨ Key Features

### 🔒 Admin Dashboard & Security
- Secure lock screen protecting the admin dashboard.
- Direct database management for modifying portfolio details.
- Real-time updates reflecting on the main portfolio.

### 💼 Portfolio Showcase
- Interactive project showcase with detailed descriptions and links.
- Dedicated sections for skills, experience, and about me.
- Fully responsive design with an elegant UI.

### ✉️ Contact & Messaging
- Built-in contact form allowing visitors to send messages directly.
- Automated email forwarding using Nodemailer.
- Dashboard viewer for managing incoming messages.

### 💅 UI/UX & Performance
- Fully responsive across all devices (Mobile, Tablet, Desktop).
- Smooth page transitions and hover effects via Framer Motion.
- Glassmorphism and modern design aesthetics.

---

## 🏗️ Architecture

### System Design

```mermaid
graph TB
    subgraph Client["☁️ Vercel"]
        NextJS["Next.js 16 App<br/>(Frontend)"]
    end
    
    subgraph API["🚀 Express Server"]
        Express["Express.js REST API"]
        MW["Middleware<br/>(CORS)"]
        Routes["API Routes"]
    end
    
    subgraph Data["💾 Data Layer"]
        DB[("🍃 MongoDB<br/>(Database)")]
    end
    
    NextJS --> MW
    MW --> Routes
    Routes --> DB
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ (v22 recommended)
- **MongoDB** cluster (e.g., MongoDB Atlas)

### Quick Start

```bash
# 1. Clone the client repository
git clone https://github.com/ashiqurrhmn/ashiqur-portfolio-client.git
cd ashiqur-portfolio-client

# 2. Install frontend dependencies
npm install

# 3. Set up frontend environment variables
# Create a .env file with appropriate variables

# 4. Clone the server repository (in a separate folder)
git clone https://github.com/ashiqurrhmn/ashiqur-portfolio-server.git
cd ashiqur-portfolio-server

# 5. Install backend dependencies
npm install

# 6. Set up backend environment variables
# Create a .env file with MONGODB_URI, etc.

# 7. Start the backend server
npm start

# 8. Start the frontend development server
cd ../ashiqur-portfolio-client
npm run dev
# Frontend runs on: http://localhost:3000
```

---

## 🌐 Deployment

| Service | Purpose | URL |
|---------|---------|-----|
| **Vercel** | Next.js frontend | [ashiqur-portfolio0.vercel.app](https://ashiqur-portfolio0.vercel.app/) |
| **Node Hosting** | Express API server | *(Configured via environment variables)* |
| **MongoDB Atlas** | Database | Cloud-hosted NoSQL database |

---

## 👤 Author

<div align="center">

**Built by [Md. Ashiqur Rahman](https://ashiqur-portfolio0.vercel.app/)**

[![Portfolio](https://img.shields.io/badge/Portfolio-ashiqur--portfolio0.vercel.app-00D4AA?style=for-the-badge&logo=vercel)](https://ashiqur-portfolio0.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-@ashiqurrhmn-181717?style=for-the-badge&logo=github)](https://github.com/ashiqurrhmn)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ashiqur_Rahman-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/ashiqur-rahman00/)
[![Email](https://img.shields.io/badge/Email-ashiqur1312@gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:ashiqur1312@gmail.com)

</div>

---

<div align="center">

### ⭐ Found this helpful? Give it a star!

**Built with ❤️ using Next.js, Express, and MongoDB**

[![Star Frontend](https://img.shields.io/github/stars/ashiqurrhmn/ashiqur-portfolio-client?style=social&label=Star%20Client)](https://github.com/ashiqurrhmn/ashiqur-portfolio-client)
[![Star Backend](https://img.shields.io/github/stars/ashiqurrhmn/ashiqur-portfolio-server?style=social&label=Star%20Server)](https://github.com/ashiqurrhmn/ashiqur-portfolio-server)

</div>
