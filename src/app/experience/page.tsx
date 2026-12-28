import type { Metadata } from 'next';
import { ExperienceClientContent } from './ExperienceClientContent';
import { portfolioData } from '@/data/portfolio';

export const metadata: Metadata = {
    title: { absolute: 'Work Experience & Engineering Roles | Kartik Sharma' },
    description: 'Explore Kartik Sharma\'s engineering track record across 4 paid industry roles (Sploink US, PetsGo, Anukriti Prakashan) and Zenzaawara AI Travel internship.',
    keywords: [
        'Kartik Sharma Experience',
        'Kartik Sharma Career',
        'Sploink Frontend Developer US',
        'PetsGo PRANAG AI Developer',
        'PetsGo Flutter Application Developer',
        'Anukriti Prakashan Lead Web Developer',
        'Zenzaawara AI Travel Backend Intern',
        'Full Stack Developer Experience',
        'Software Engineer Work History',
        'Freelance Web Developer India',
        'Remote Frontend Engineer US',
        'Flutter Developer Work Experience',
        'MERN Stack Roles',
        'FastAPI Backend Engineer',
        'Jaipur Software Engineer Experience',
    ],
    authors: [{ name: 'Kartik Sharma', url: 'https://thekartiksharma.in' }],
    creator: 'Kartik Sharma',
    publisher: 'Kartik Sharma',
    alternates: {
        canonical: 'https://thekartiksharma.in/experience',
    },
    openGraph: {
        type: 'profile',
        locale: 'en_IN',
        url: 'https://thekartiksharma.in/experience',
        title: 'Work Experience & Engineering Roles | Kartik Sharma',
        description: 'Professional engineering track record: 4 paid roles, international US startup engagement, and scalable production deployments.',
        siteName: 'Kartik Sharma Portfolio',
        images: [
            {
                url: '/profile.png',
                width: 1200,
                height: 630,
                alt: 'Kartik Sharma — Work Experience & Career Journey',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Work Experience & Engineering Roles | Kartik Sharma',
        description: 'Frontend Developer at Sploink (US), Full Stack & Mobile Dev at PetsGo, Lead Web Dev at Anukriti Prakashan & Backend Intern at Zenzaawara.',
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

const experienceJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'ProfilePage',
            '@id': 'https://thekartiksharma.in/experience#profilepage',
            name: 'Kartik Sharma Work Experience',
            url: 'https://thekartiksharma.in/experience',
            inLanguage: 'en-IN',
            isPartOf: { '@id': 'https://thekartiksharma.in/#website' },
            mainEntity: {
                '@type': 'Person',
                '@id': 'https://thekartiksharma.in/#person',
                name: 'Kartik Sharma',
                jobTitle: 'Full Stack & MERN Stack Developer',
                hasOccupation: (portfolioData.experiences || []).map((exp) => ({
                    '@type': 'Role',
                    roleName: exp.position,
                    startDate: exp.startDate,
                    ...(exp.endDate ? { endDate: exp.endDate } : {}),
                    description: exp.description,
                })),
            },
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thekartiksharma.in' },
                { '@type': 'ListItem', position: 2, name: 'Experience', item: 'https://thekartiksharma.in/experience' },
            ],
        },
    ],
};

export default function ExperiencePage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(experienceJsonLd) }}
            />
            <ExperienceClientContent />
        </>
    );
}
