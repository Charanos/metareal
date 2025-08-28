# MetaReal AI Experience - Complete Implementation Guide

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Initial Setup](#initial-setup)
3. [Technology Stack](#technology-stack)
4. [Project Architecture](#project-architecture)
5. [Design System](#design-system)
6. [Component Development](#component-development)
7. [Animation System](#animation-system)
8. [Backend Development](#backend-development)
9. [Deployment Strategy](#deployment-strategy)

---

## 🎯 Project Overview

### Vision Statement
Create a cutting-edge AI experience landing page that pushes the boundaries of modern web design with immersive, performance-driven digital experiences.

### Core Principles
- **Performance-First**: 60fps animations, optimized rendering
- **Immersive Experience**: Seamless transitions, fluid application
- **Data-Driven Aesthetics**: Visual AI process representations
- **Micro-Interaction Excellence**: Intentional, refined interactions

---

## 🚀 Initial Setup

### Prerequisites
```bash
node >= 20.0.0
npm >= 10.0.0
git >= 2.40.0
```

### Environment Configuration
```bash
# Create .env.local file
DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/metareal"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX"
```

---

## 📦 Technology Stack

### Core Dependencies Installation
```bash
# Frontend Core
npm install react@latest react-dom@latest next@latest

# State Management
npm install zustand immer

# Styling
npm install tailwindcss@latest postcss@latest autoprefixer@latest
npm install clsx tailwind-merge class-variance-authority

# Animations
npm install gsap@latest @gsap/react
npm install framer-motion
npm install three @react-three/fiber @react-three/drei
npm install lenis

# Data Fetching
npm install @tanstack/react-query axios graphql-request

# Forms & Validation
npm install react-hook-form zod @hookform/resolvers

# Backend
npm install prisma @prisma/client mongodb
npm install apollo-server-express graphql
```

#### Currently installed versions (snapshot)
- next: 15.5.2
- react: 19.1.0
- react-dom: 19.1.0
- tailwindcss: 3.4.17, postcss: 8.5.6, autoprefixer: 10.4.21
- gsap: 3.13.0, @gsap/react: 2.1.2
- three: 0.179.1, @react-three/fiber: 9.3.0, @react-three/drei: 10.7.4
- framer-motion: 12.23.12
- lenis: 1.3.9
- zustand: 5.0.8, immer: 10.1.1
- @tanstack/react-query: 5.85.5, axios: 1.11.0, graphql-request: 7.2.0
- graphql: 16.11.0
- prisma: 6.15.0, @prisma/client: 6.15.0, mongodb: 6.19.0
- react-hook-form: 7.62.0, @hookform/resolvers: 5.2.1, zod: 4.1.4
- class-variance-authority: 0.7.1, clsx: 2.1.1, tailwind-merge: 3.3.1

---

## 🏗️ Project Architecture

```
metareal/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── animations/
│   │   └── ParticleSystem/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   └── Hero/
│   └── ui/
│       ├── Button/
│       ├── LanguageProvider/
│       ├── LanguageToggle/
│       └── ThemeToggle/
├── lib/
│   ├── design/
│   │   └── tokens.ts
│   ├── i18n/
│   │   └── index.ts
│   ├── prisma/
│   │   └── index.ts
│   └── utils/
│       └── index.ts
├── prisma/
│   └── schema.prisma
├── public/
│   └── assets...
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## ✅ Current Progress (as of 2025-08-28 19:07 +03:00)

- Localization: `LanguageProvider` with persistence; `LanguageToggle`; Navbar, Footer, and Hero localized (EN/JA); i18n dictionary expanded in `lib/i18n/index.ts`.
- Theming & UI: Transparent `Navbar` with scroll-based styles; `Footer` themed to match `Hero` (gradient + radial vignette); custom themed scrollbar in `app/globals.css`.
- Components: `Navbar`, `Footer`, `Hero` built and polished; ThemeToggle relocated to Navbar; mobile menu alignment fixed.
- Animations/Graphics: `ParticleSystem` integrated in Hero; entrance transitions in place.
- Pending for Phase 1: Run Prisma client generation and push schema to DB (`npx prisma generate` and `npx prisma db push`).

## 🎨 Design System

### Color Palette
```css
:root {
  /* Primary Blues */
  --color-primary-900: #1a365d;
  --color-primary-700: #2d5aa0;
  --color-primary-600: #4A90A2;
  --color-primary-500: #55B2E8;
  --color-primary-400: #7dd3fc;
  
  /* Accent Purples */
  --color-accent-700: #7c3aed;
  --color-accent-600: #8F64C1;
  --color-accent-500: #a78bfa;
  
  /* Neutrals */
  --color-neutral-950: #0c0a09;
  --color-neutral-900: #1c1917;
  --color-neutral-100: #f5f5f4;
  
  /* Gradients */
  --gradient-primary: linear-gradient(135deg, #4A90A2 0%, #8F64C1 100%);
  --gradient-mesh: conic-gradient(from 180deg at 50% 50%, #4A90A2 0deg, #8F64C1 120deg, #2c5282 240deg);
}
```

### Typography System
```css
/* Fluid Typography */
--font-size-xs: clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
--font-size-base: clamp(1rem, 0.9rem + 0.5vw, 1.125rem);
--font-size-xl: clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem);
--font-size-4xl: clamp(2.25rem, 1.8rem + 2vw, 3rem);
--font-size-6xl: clamp(4rem, 3rem + 4vw, 6rem);
```

---

## 🧩 Component Development

### 1. Hero Section Structure
```tsx
// components/sections/Hero/index.tsx
'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ParticleSystem from '@/components/animations/ParticleSystem'
import MagneticButton from '@/components/ui/MagneticButton'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation
      const tl = gsap.timeline()
      
      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: 'expo.out'
      })
      
      // Scroll animations
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom center',
        scrub: 1.5,
        animation: gsap.to(titleRef.current, {
          scale: 0.8,
          y: -100
        })
      })
    }, sectionRef)
    
    return () => ctx.revert()
  }, [])
  
  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleSystem />
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <h1 ref={titleRef} className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
          MetaReal AI
        </h1>
        <p className="mt-6 text-xl text-neutral-300">
          Pioneering the future of AI consulting
        </p>
        <div className="mt-12 flex gap-4 justify-center">
          <MagneticButton>Start Journey</MagneticButton>
          <MagneticButton variant="outline">Watch Demo</MagneticButton>
        </div>
      </div>
    </section>
  )
}
```

### 2. Service Cards Component
```tsx
// components/sections/Services/ServiceCard.tsx
import { useRef, useState } from 'react'
import { gsap } from 'gsap'

interface ServiceCardProps {
  title: string
  description: string
  icon: React.ReactNode
  features: string[]
}

export default function ServiceCard({ title, description, icon, features }: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  
  return (
    <div
      ref={cardRef}
      className="relative p-8 rounded-2xl bg-gradient-to-b from-neutral-900/50 to-neutral-950/50 backdrop-blur-xl border border-neutral-800 hover:border-primary-600 transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="mb-4 text-primary-400">{icon}</div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-neutral-400 mb-6">{description}</p>
      
      <ul className="space-y-2">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-neutral-300">
            <span className="w-1 h-1 bg-primary-400 rounded-full" />
            {feature}
          </li>
        ))}
      </ul>
      
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/10 to-accent-600/10 rounded-2xl pointer-events-none" />
      )}
    </div>
  )
}
```

### 3. Team Section
```tsx
// components/sections/Team/TeamMember.tsx
interface TeamMemberProps {
  name: string
  role: string
  image: string
  expertise: string[]
}

export default function TeamMember({ name, role, image, expertise }: TeamMemberProps) {
  return (
    <div className="group relative">
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={image}
          alt={name}
          className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
      </div>
      
      <div className="mt-4">
        <h3 className="text-xl font-bold">{name}</h3>
        <p className="text-primary-400">{role}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {expertise.map((skill, i) => (
            <span key={i} className="text-xs px-2 py-1 bg-neutral-800 rounded-full">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
```

---

## 🎭 Animation System

### 1. GSAP Configuration
```ts
// lib/animations/gsapConfig.ts
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Global defaults
gsap.defaults({
  ease: 'power3.out',
  duration: 1,
})

ScrollTrigger.defaults({
  toggleActions: 'play pause resume reset',
  markers: process.env.NODE_ENV === 'development',
})

export { gsap, ScrollTrigger }
```

### 2. Smooth Scroll Setup
```ts
// lib/animations/smoothScroll.ts
import Lenis from 'lenis'

export function initSmoothScroll() {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
  })
  
  function raf(time: number) {
    lenis.raf(time)
    requestAnimationFrame(raf)
  }
  
  requestAnimationFrame(raf)
  return lenis
}
```

### 3. Three.js Particle System
```tsx
// components/animations/ParticleSystem.tsx
import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particles() {
  const ref = useRef<THREE.Points>(null)
  
  const particles = useMemo(() => {
    const positions = new Float32Array(3000)
    for (let i = 0; i < 1000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return positions
  }, [])
  
  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.001
    }
  })
  
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#55B2E8" />
    </points>
  )
}

export default function ParticleSystem() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <Particles />
      </Canvas>
    </div>
  )
}
```

---

## 🔧 Backend Development

### 1. Prisma Schema
```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mongodb"
  url      = env("DATABASE_URL")
}

model ContactSubmission {
  id           String @id @default(auto()) @map("_id") @db.ObjectId
  firstName    String
  lastName     String
  companyName  String
  companyEmail String @unique
  phoneNumber  String
  department   String?
  message      String?
  status       Status @default(PENDING)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}

model Webinar {
  id            String @id @default(auto()) @map("_id") @db.ObjectId
  title         String
  slug          String @unique
  description   String
  scheduledDate DateTime
  duration      Int
  thumbnailUrl  String
  registrations Registration[]
  createdAt     DateTime @default(now())
}

model Registration {
  id        String @id @default(auto()) @map("_id") @db.ObjectId
  webinarId String @db.ObjectId
  email     String
  name      String
  webinar   Webinar @relation(fields: [webinarId], references: [id])
  
  @@unique([webinarId, email])
}

enum Status {
  PENDING
  CONTACTED
  CONVERTED
}
```

### 2. API Routes
```ts
// app/api/contact/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const schema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  companyName: z.string().min(2),
  companyEmail: z.string().email(),
  phoneNumber: z.string().min(10),
  department: z.string().optional(),
  message: z.string().optional(),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const data = schema.parse(body)
    
    const submission = await prisma.contactSubmission.create({
      data,
    })
    
    return NextResponse.json({ success: true, id: submission.id })
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid submission' },
      { status: 400 }
    )
  }
}
```

---

## 🚀 Deployment Strategy

### Performance Checklist
- [ ] Enable Next.js Image Optimization
- [ ] Implement lazy loading for components
- [ ] Setup CDN for static assets
- [ ] Configure caching headers
- [ ] Enable Gzip compression
- [ ] Optimize bundle size
- [ ] Setup monitoring (Sentry, Analytics)

### Build Commands
```bash
# Development
npm run dev

# Production build
npm run build
npm run start

# Database setup
npx prisma generate
npx prisma db push
```

### Deployment Configuration
```js
// next.config.ts
const nextConfig = {
  images: {
    domains: ['cdn.metareal.ai'],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizeCss: true,
  },
}

export default nextConfig
```

---

## 📊 Implementation Timeline

### Phase 1: Foundation (Week 1-2)
- [x] Setup project structure (app/, components/, lib/, public/ in place)
- [x] Configure design system (Tailwind, tokens, gradients, typography)
- [x] Implement basic components (Navbar, Hero, Footer; Theme/Language toggles)
- [x] Setup database schema (Prisma schema and MongoDB connection)

#### MetaReal-specific Phase 1 completion checklist
- [x] Transparent Navbar with scroll-based style changes
- [x] Relocated ThemeToggle to Navbar (desktop and mobile)
- [x] LanguageProvider with persistence; LanguageToggle in Navbar and mobile
- [x] Localized Navbar, Footer, and Hero texts (EN/JA)
- [x] Footer themed to match Hero (gradient and radial overlay)
- [x] Custom themed scrollbar
- [x] Mobile menu alignment fix
- [x] Prisma schema and `.env.local` DATABASE_URL
- [ ] Run Prisma client generation and DB push

#### Actions to complete Phase 1 precisely
1. Run `npx prisma generate` to build the Prisma client.
2. Run `npx prisma db push` to provision collections in MongoDB.
3. Smoke-test dev build and ensure components load without regressions.

### Phase 2: Core Features (Week 3-4)
- Build all sections
- Implement animations
- Setup API routes
- Form validation

### Phase 3: Enhancement (Week 5-6)
- 3D elements integration
- Performance optimization
- Testing & debugging
- SEO implementation

### Phase 4: Launch (Week 7)
- Final testing
- Deployment setup
- Monitoring configuration
- Launch preparation

---

## 🔗 Next Steps

1. **Install Dependencies**: Run the installation commands
2. **Setup Environment**: Configure `.env.local`
3. **Initialize Database**: Setup Prisma and MongoDB
4. **Start Development**: Begin with Hero section
5. **Test Components**: Ensure performance targets
6. **Deploy**: Use Vercel or preferred platform

For detailed component examples and advanced implementations, refer to the specific section guides above.
