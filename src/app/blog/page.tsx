import type { Metadata } from 'next';
import { BlogClientContent } from './BlogClientContent';
import { portfolioData } from '@/data/portfolio';

export const metadata: Metadata = {
    title: { absolute: 'Engineering Blog & Technical Articles | Kartik Sharma' },
    description: 'Technical articles, open-source resources, hackathon logs, and engineering reflections by Kartik Sharma — including 40+ free portfolio templates, AceHack 5.0, and Flutter app development.',
    keywords: [
        'Kartik Sharma Blog',
        '40 Free Portfolio Website Templates',
        'Open Source Portfolio Templates GitHub',
        'AceHack 5.0 Hackathon Journey',
        'VGU Google AI Campus Review',
        'TodoUp Flutter App Development',
        'Technical Blog Full Stack',
        'Next.js Performance Optimization',
        'MERN Stack Articles',
        'FastAPI Python Guides',
        'Developer Journey Jaipur',
    ],
    authors: [{ name: 'Kartik Sharma', url: 'https://thekartiksharma.in' }],
    creator: 'Kartik Sharma',
    publisher: 'Kartik Sharma',
    alternates: {
        canonical: 'https://thekartiksharma.in/blog',
    },
    openGraph: {
        type: 'website',
        locale: 'en_IN',
        url: 'https://thekartiksharma.in/blog',
        title: 'Engineering Blog & Technical Articles | Kartik Sharma',
        description: 'Articles, open-source developer resources, hackathon stories, and engineering insights by Kartik Sharma.',
        siteName: 'Kartik Sharma Portfolio',
        images: [
            {
                url: '/profile.png',
                width: 1200,
                height: 630,
                alt: 'Kartik Sharma — Technical Engineering Blog',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Engineering Blog | Kartik Sharma',
        description: 'Open-source templates, hackathon journeys, and full-stack software engineering insights.',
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

const blogJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Blog',
            '@id': 'https://thekartiksharma.in/blog#blog',
            name: 'Kartik Sharma Engineering Blog',
            url: 'https://thekartiksharma.in/blog',
            inLanguage: 'en-IN',
            description: 'Technical articles, open-source resources, and software engineering insights by Kartik Sharma.',
            author: { '@id': 'https://thekartiksharma.in/#person' },
            blogPost: (portfolioData.blogs || []).map((post) => ({
                '@type': 'BlogPosting',
                headline: post.title,
                description: post.excerpt,
                datePublished: post.date,
                url: `https://thekartiksharma.in/blog/${post.slug}`,
                author: { '@id': 'https://thekartiksharma.in/#person' },
            })),
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thekartiksharma.in' },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://thekartiksharma.in/blog' },
            ],
        },
    ],
};

export default function BlogPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
            />
            <BlogClientContent />
        </>
    );
}
