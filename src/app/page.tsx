import type { Metadata } from 'next';
import { HomeClientContent } from './HomeClientContent';
import { portfolioData } from '@/data/portfolio';

export const metadata: Metadata = {
    title: {
        absolute: 'Kartik Sharma | Full Stack & MERN Developer | Flutter & AI Architect',
    },
    description: 'Kartik Sharma is a Full Stack & MERN Developer, Flutter App Architect & AI Systems Builder from Jaipur, India. 4 paid roles, 15+ shipped projects including FIT 360 CLUB, My Purse, VCC ERP, RestroQR, Veyfolio & TodoUp.',
    keywords: [
        'Kartik Sharma',
        'thekartiksharma.in',
        'kartiksharma4448',
        'Kartik Sharma Portfolio',
        'Kartik Sharma Developer',
        'Kartik Sharma Jaipur',
        'Full Stack Developer Jaipur',
        'MERN Stack Developer India',
        'Flutter Developer Jaipur',
        'Kotlin Android Developer India',
        'Next.js Developer India',
        'React Developer India',
        'Node.js Developer',
        'FastAPI Python Developer',
        'PostgreSQL Supabase Architect',
        'AI Systems Builder India',
        'Hire Full Stack Developer Jaipur',
        'Freelance Web Developer India',
        'CodeUpPath Founder',
        'FIT 360 CLUB Website',
        'My Purse Offline Android Wallet',
        'VCC ERP Coaching Management',
        'RestroQR Digital Menu',
        'Rajasthali Travel Fleet App',
        'Veyfolio Resume Builder',
        'TodoUp Play Store App',
        'Sploink AI Frontend Developer',
        'PetsGo PRANAG AI Kartik Sharma',
        'VGU Jaipur Kartik Sharma',
    ],
    authors: [{ name: 'Kartik Sharma', url: 'https://thekartiksharma.in' }],
    creator: 'Kartik Sharma',
    publisher: 'Kartik Sharma',
    alternates: {
        canonical: 'https://thekartiksharma.in',
    },
    openGraph: {
        type: 'website',
        locale: 'en_IN',
        url: 'https://thekartiksharma.in',
        title: 'Kartik Sharma | Full Stack & MERN Developer | Flutter & AI Architect',
        description: 'Explore 15+ shipped projects, engineering case studies, and 4 paid industry roles by Kartik Sharma across Next.js, React, FastAPI, Flutter, Kotlin, and PostgreSQL.',
        siteName: 'Kartik Sharma Portfolio',
        images: [
            {
                url: '/profile.png',
                width: 1200,
                height: 630,
                alt: 'Kartik Sharma — Full Stack, MERN & Flutter Developer in Jaipur, India',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Kartik Sharma | Full Stack, MERN & Flutter Developer',
        description: '4 paid industry roles & 15+ shipped apps across Next.js, React, FastAPI, Flutter & Kotlin. Portfolio of Kartik Sharma, Jaipur, India.',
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

const homeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'ProfilePage',
            '@id': 'https://thekartiksharma.in/#profilepage',
            url: 'https://thekartiksharma.in',
            name: 'Kartik Sharma — Full Stack & Flutter Developer Portfolio',
            description: 'Official portfolio of Kartik Sharma — Full Stack & MERN Developer, Flutter Mobile Architect, and AI Systems Builder from Jaipur, India.',
            inLanguage: 'en-IN',
            isPartOf: {
                '@id': 'https://thekartiksharma.in/#website',
            },
            about: {
                '@id': 'https://thekartiksharma.in/#person',
            },
            mainEntity: {
                '@id': 'https://thekartiksharma.in/#person',
            },
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://thekartiksharma.in',
                },
            ],
        },
        {
            '@type': 'Person',
            '@id': 'https://thekartiksharma.in/#home-person',
            name: portfolioData.personal.name,
            url: 'https://thekartiksharma.in',
            image: 'https://thekartiksharma.in/profile.png',
            jobTitle: 'Full Stack, MERN & Flutter Developer',
            sameAs: [
                'https://github.com/KartikSharma4448',
                'https://linkedin.com/in/kartik-sharma06',
                'https://x.com/KartikS34404452',
                'https://www.instagram.com/itszeromind',
                'https://codeuppath.com',
                'https://play.google.com/store/apps/details?id=app.todoup',
            ],
        },
    ],
};

export default function HomePage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
            />
            <HomeClientContent />
        </>
    );
}
