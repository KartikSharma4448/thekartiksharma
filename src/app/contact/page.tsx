import type { Metadata } from 'next';
import { ContactClientContent } from './ContactClientContent';

export const metadata: Metadata = {
    title: { absolute: 'Contact & Hire Kartik Sharma | Full Stack & Flutter Developer' },
    description: 'Contact Kartik Sharma for full-time engineering roles, freelance web development, Flutter & Kotlin mobile apps, ERP systems, and AI integrations in Jaipur, India or remote.',
    keywords: [
        'Contact Kartik Sharma',
        'Hire Kartik Sharma',
        'Hire Full Stack Developer Jaipur',
        'Hire MERN Stack Developer India',
        'Hire Flutter Developer Jaipur',
        'Freelance Web Developer India',
        'Full Stack Software Engineer Jaipur',
        'Kartik Sharma Email',
        'Next.js Developer for Hire',
        'React Developer Jaipur',
        'FastAPI Python Developer Hire',
        'Custom ERP Developer Jaipur',
        'Hire Remote Developer India',
    ],
    authors: [{ name: 'Kartik Sharma', url: 'https://thekartiksharma.in' }],
    creator: 'Kartik Sharma',
    publisher: 'Kartik Sharma',
    alternates: {
        canonical: 'https://thekartiksharma.in/contact',
    },
    openGraph: {
        type: 'website',
        locale: 'en_IN',
        url: 'https://thekartiksharma.in/contact',
        title: 'Contact & Hire Kartik Sharma | Full Stack & Flutter Developer',
        description: 'Available for full-time software engineering roles, freelance web/mobile projects, and AI consulting.',
        siteName: 'Kartik Sharma Portfolio',
        images: [
            {
                url: '/profile.png',
                width: 1200,
                height: 630,
                alt: 'Contact Kartik Sharma — Full Stack Developer',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Contact & Hire Kartik Sharma',
        description: 'Full Stack, MERN & Flutter Developer in Jaipur, India. Connect for freelance projects and engineering roles.',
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

const contactJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'ContactPage',
            name: 'Contact Kartik Sharma',
            url: 'https://thekartiksharma.in/contact',
            inLanguage: 'en-IN',
            description: 'Contact details and hiring inquiry page for Kartik Sharma, Full Stack Developer.',
            mainEntity: { '@id': 'https://thekartiksharma.in/#person' },
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thekartiksharma.in' },
                { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://thekartiksharma.in/contact' },
            ],
        },
    ],
};

export default function ContactPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
            />
            <ContactClientContent />
        </>
    );
}
