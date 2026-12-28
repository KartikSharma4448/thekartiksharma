import type { Metadata } from 'next';
import React from 'react';
import { DeferredMount } from '@/components/ui/DeferredMount';
import { SkillCertificateHero } from '@/components/sections/SkillCertificateHero';
import { SkillCertificateTabsSection } from '@/components/sections/SkillCertificateTabsSection';
import { portfolioData } from '@/data/portfolio';

export const metadata: Metadata = {
    title: { absolute: 'Technical Skills & Tech Stack | Kartik Sharma' },
    description: 'Explore Kartik Sharma\'s technical stack: Next.js 16, React 19, TypeScript, Node.js, FastAPI, Python, Flutter, Kotlin, PostgreSQL, Supabase, MongoDB, Docker & AI integration.',
    keywords: [
        'Kartik Sharma Skills',
        'Full Stack Developer Skills',
        'MERN Stack Developer Skills',
        'Flutter Developer Tech Stack',
        'Kotlin Android Developer',
        'Next.js 16 Developer',
        'React 19 Specialist',
        'TypeScript Architecture',
        'Node.js Express REST APIs',
        'FastAPI Python Microservices',
        'PostgreSQL Supabase Architecture',
        'MongoDB NoSQL Databases',
        'Prisma ORM Better Auth',
        'Docker Containerization',
        'Tailwind CSS UI UX',
        'Three.js Framer Motion',
        'Git GitHub CI CD',
    ],
    authors: [{ name: 'Kartik Sharma', url: 'https://thekartiksharma.in' }],
    creator: 'Kartik Sharma',
    publisher: 'Kartik Sharma',
    alternates: {
        canonical: 'https://thekartiksharma.in/skills',
    },
    openGraph: {
        type: 'website',
        locale: 'en_IN',
        url: 'https://thekartiksharma.in/skills',
        title: 'Technical Skills & Tech Stack | Kartik Sharma',
        description: 'Comprehensive technical skills across frontend, backend, Flutter & Kotlin mobile apps, databases, AI integration, and DevOps.',
        siteName: 'Kartik Sharma Portfolio',
        images: [
            {
                url: '/profile.png',
                width: 1200,
                height: 630,
                alt: 'Kartik Sharma — Full Stack Skills and Tech Stack',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Technical Skills & Tech Stack | Kartik Sharma',
        description: 'Next.js 16, React 19, TypeScript, FastAPI, Node.js, Flutter, Kotlin, PostgreSQL & AI stack mastered by Kartik Sharma.',
        creator: '@KartikS34404452',
        images: ['/profile.png'],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
};

const skillsJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'ItemList',
            name: 'Technical Skills of Kartik Sharma',
            description: 'Programming languages, web frameworks, mobile SDKs, databases, and tools used by Kartik Sharma.',
            url: 'https://thekartiksharma.in/skills',
            numberOfItems: (portfolioData.hardSkills || []).length,
            itemListElement: (portfolioData.hardSkills || []).map((skill, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: skill.name,
                description: skill.description,
            })),
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thekartiksharma.in' },
                { '@type': 'ListItem', position: 2, name: 'Skills', item: 'https://thekartiksharma.in/skills' },
            ],
        },
    ],
};

export default function SkillsPage() {
    return (
        <main className="min-h-screen bg-background relative selection:bg-primary/20">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(skillsJsonLd) }}
            />
            <SkillCertificateHero />
            <DeferredMount>
                <SkillCertificateTabsSection />
            </DeferredMount>
        </main>
    );
}
