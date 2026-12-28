import type { Metadata } from 'next';
import { GalleryClientContent } from './GalleryClientContent';
import { portfolioData } from '@/data/portfolio';

export const metadata: Metadata = {
    title: { absolute: 'Visual Journey & Gallery | Kartik Sharma' },
    description: 'Visual archive of hackathons, conferences, and milestones by Kartik Sharma — Snapdragon Multiverse Hackathon (Qualcomm), GDG DevFest Jaipur 2025, IAF Station Visit & VGU Jaipur.',
    keywords: [
        'Kartik Sharma Gallery',
        'Kartik Sharma Photos',
        'GDG DevFest Jaipur 2025 Photos',
        'Snapdragon Multiverse Hackathon Qualcomm',
        'Indian Air Force Station Jaipur Visit VGU',
        'VGU Jaipur Campus Life',
        'Hackathon Moments Kartik Sharma',
        'Tech Events Jaipur',
        'Developer Community Rajasthan',
    ],
    authors: [{ name: 'Kartik Sharma', url: 'https://thekartiksharma.in' }],
    creator: 'Kartik Sharma',
    publisher: 'Kartik Sharma',
    alternates: {
        canonical: 'https://thekartiksharma.in/gallery',
    },
    openGraph: {
        type: 'website',
        locale: 'en_IN',
        url: 'https://thekartiksharma.in/gallery',
        title: 'Visual Journey & Gallery | Kartik Sharma',
        description: 'Visual chronicle of DevFest Jaipur, Qualcomm Snapdragon Multiverse Hackathon, IAF Station visit, and milestones.',
        siteName: 'Kartik Sharma Portfolio',
        images: [
            {
                url: '/profile.png',
                width: 1200,
                height: 630,
                alt: 'Kartik Sharma — Visual Gallery',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Visual Journey & Gallery | Kartik Sharma',
        description: 'Archive of hackathons, developer conferences, and milestones by Kartik Sharma.',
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

const galleryJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'ImageGallery',
            name: 'Kartik Sharma Visual Gallery',
            url: 'https://thekartiksharma.in/gallery',
            inLanguage: 'en-IN',
            description: 'Visual chronicle of hackathons, conferences, achievements, and milestones.',
            numberOfItems: (portfolioData.gallery || []).length,
            author: { '@id': 'https://thekartiksharma.in/#person' },
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thekartiksharma.in' },
                { '@type': 'ListItem', position: 2, name: 'Gallery', item: 'https://thekartiksharma.in/gallery' },
            ],
        },
    ],
};

export default function GalleryPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }}
            />
            <GalleryClientContent />
        </>
    );
}
