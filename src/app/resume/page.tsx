import type { Metadata } from 'next';
import { ResumeClientContent } from './ResumeClientContent';

export const metadata: Metadata = {
    title: { absolute: 'Resume & CV | Kartik Sharma | Full Stack & Flutter Developer' },
    description: 'View and download the official resume (PDF) of Kartik Sharma — Full Stack & MERN Developer, Flutter Architect with 4 paid industry roles and 15+ shipped projects.',
    keywords: [
        'Kartik Sharma Resume',
        'Kartik Sharma CV',
        'Kartik Sharma Curriculum Vitae',
        'Full Stack Developer Resume',
        'MERN Stack Developer Resume PDF',
        'Flutter Developer Resume',
        'Software Engineer Resume India',
        'Download Kartik Sharma Resume',
        'Next.js React Developer Resume',
        'Jaipur Full Stack Developer CV',
        'VGU BCA Graduate CV',
    ],
    authors: [{ name: 'Kartik Sharma', url: 'https://thekartiksharma.in' }],
    creator: 'Kartik Sharma',
    publisher: 'Kartik Sharma',
    alternates: {
        canonical: 'https://thekartiksharma.in/resume',
    },
    openGraph: {
        type: 'profile',
        locale: 'en_IN',
        url: 'https://thekartiksharma.in/resume',
        title: 'Resume & CV | Kartik Sharma | Full Stack Developer',
        description: 'Official resume of Kartik Sharma — 4 paid roles, Flutter & Kotlin expertise, and 15+ shipped full-stack projects.',
        siteName: 'Kartik Sharma Portfolio',
        images: [
            {
                url: '/profile.png',
                width: 1200,
                height: 630,
                alt: 'Kartik Sharma — Full Stack Developer Resume',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Resume & CV | Kartik Sharma',
        description: 'Official resume of Kartik Sharma, Full Stack, MERN & Flutter Developer.',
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

const resumeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'DigitalDocument',
            name: 'Kartik Sharma Resume',
            url: 'https://thekartiksharma.in/resume',
            encodingFormat: 'application/pdf',
            author: { '@id': 'https://thekartiksharma.in/#person' },
            description: 'Official software engineering resume of Kartik Sharma.',
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thekartiksharma.in' },
                { '@type': 'ListItem', position: 2, name: 'Resume', item: 'https://thekartiksharma.in/resume' },
            ],
        },
    ],
};

export default function ResumePage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(resumeJsonLd) }}
            />
            <ResumeClientContent />
        </>
    );
}
