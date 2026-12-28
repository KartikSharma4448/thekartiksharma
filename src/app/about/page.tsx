import type { Metadata } from 'next';
import { AboutClientContent } from './AboutClientContent';

export const metadata: Metadata = {
    title: { absolute: 'About Kartik Sharma | Full Stack, MERN & Flutter Developer | Jaipur' },
    description: 'Learn about Kartik Sharma — Full Stack & Flutter Developer and BCA graduate from VGU Jaipur. Explore his engineering background, 4 paid industry roles, and 15+ shipped production projects.',
    keywords: [
        'Kartik Sharma',
        'About Kartik Sharma',
        'Kartik Sharma Portfolio',
        'Kartik Sharma Full Stack Developer',
        'Kartik Sharma MERN Developer',
        'Kartik Sharma Jaipur',
        'Vivekananda Global University VGU Kartik Sharma',
        'VGU Jaipur BCA Full Stack Developer',
        'AS Public Sr. Sec. School Kartik Sharma',
        'VMOU RSCIT Kartik Sharma',
        'Full Stack Developer Jaipur',
        'React Next.js Developer India',
        'Flutter Kotlin Android Developer',
        'CodeUpPath Founder',
        'MERN Stack Architecture',
        'REST API PostgreSQL Developer',
    ],
    authors: [{ name: 'Kartik Sharma', url: 'https://thekartiksharma.in' }],
    creator: 'Kartik Sharma',
    publisher: 'Kartik Sharma',
    alternates: {
        canonical: 'https://thekartiksharma.in/about',
    },
    openGraph: {
        type: 'profile',
        locale: 'en_IN',
        url: 'https://thekartiksharma.in/about',
        title: 'About Kartik Sharma | Full Stack, MERN & Flutter Developer',
        description: 'Explore Kartik Sharma\'s background, Full Stack & Cloud Computing at VGU Jaipur, 4 paid industry roles, and 15+ shipped production platforms.',
        siteName: 'Kartik Sharma Portfolio',
        images: [
            {
                url: '/profile.png',
                width: 1200,
                height: 630,
                alt: 'Kartik Sharma — Full Stack, MERN & Flutter Developer',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'About Kartik Sharma | Full Stack & MERN Developer',
        description: 'Background, 4 paid industry roles, Flutter & Kotlin expertise, and 15+ shipped platforms by Kartik Sharma.',
        images: ['/profile.png'],
        creator: '@KartikS34404452',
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

const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'ProfilePage',
            '@id': 'https://thekartiksharma.in/about#profilepage',
            url: 'https://thekartiksharma.in/about',
            name: 'About Kartik Sharma',
            inLanguage: 'en-IN',
            isPartOf: { '@id': 'https://thekartiksharma.in/#website' },
            mainEntity: { '@id': 'https://thekartiksharma.in/#person' },
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thekartiksharma.in' },
                { '@type': 'ListItem', position: 2, name: 'About', item: 'https://thekartiksharma.in/about' },
            ],
        },
    ],
};

export default function AboutPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
            />
            <AboutClientContent />
        </>
    );
}
