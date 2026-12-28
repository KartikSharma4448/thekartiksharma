import type { Metadata } from 'next';
import React from 'react';
import { DeferredMount } from '@/components/ui/DeferredMount';
import { SkillCertificateHero } from '@/components/sections/SkillCertificateHero';
import { SkillCertificateTabsSection } from '@/components/sections/SkillCertificateTabsSection';
import { portfolioData } from '@/data/portfolio';

const achievementCount = portfolioData.achievements?.length || 0;

export const metadata: Metadata = {
    title: {
        absolute: 'Achievements, Certifications & Hackathons | Kartik Sharma',
    },
    description: `Explore ${achievementCount}+ verified certifications, internship credentials, hackathon participations & tech events earned by Kartik Sharma — Microsoft Applied Skills, Cisco thingQbator, Google Cloud, freeCodeCamp, Deloitte Forage, Qualcomm Snapdragon Multiverse, OpenAI Academy & more.`,
    keywords: [
        'Kartik Sharma Achievements',
        'Kartik Sharma Certifications',
        'Kartik Sharma Awards',
        'Microsoft Applied Skills Kartik Sharma',
        'Cisco thingQbator Flutter MEAN Excellence',
        'NASSCOM Foundation Certificate',
        'Google Play Academy Store Listing Certificate',
        'Google Cloud Skills Boost Generative AI',
        'freeCodeCamp Responsive Web Design V8',
        'Deloitte Australia Data Analytics Forage',
        'Simplilearn MERN Stack Full Stack Git',
        'LinkedIn Learning AI Productivity',
        'be10x AI Tools Claude Workshop',
        'PetsGo Internship Certificate',
        'Zenzaawara Backend Developer Certificate',
        'Sploink AI Offer Letter',
        'Snapdragon Multiverse Hackathon Qualcomm',
        'ACEHACK 5.0 UEM Jaipur MLH',
        'OpenAI Academy NxtWave Regional Buildathon',
        'HackIndia Spark-12 Jaipur',
        'DOIT&C Rajasthan AI Hackathon',
        'Techno Tarang Hackathon 3.0 Poornima',
        'DESIGN-A-THON Code Red 4.0',
        'VGU National Level Project Exhibition Posture Sense',
        'HACK-O-SHOP Ethical Hacking VGU',
        'GDG DevFest Jaipur 2025 RIC',
        'IAF Station Jaipur Industrial Visit',
    ],
    authors: [{ name: 'Kartik Sharma', url: 'https://thekartiksharma.in' }],
    creator: 'Kartik Sharma',
    publisher: 'Kartik Sharma',
    alternates: {
        canonical: 'https://thekartiksharma.in/achievements',
    },
    openGraph: {
        type: 'website',
        locale: 'en_IN',
        url: 'https://thekartiksharma.in/achievements',
        title: 'Achievements, Certifications & Hackathons | Kartik Sharma',
        description: `${achievementCount}+ verified credentials, internship certificates, national hackathons & developer events — Microsoft, Cisco, Google, freeCodeCamp, Deloitte, Qualcomm & OpenAI Academy.`,
        siteName: 'Kartik Sharma Portfolio',
        images: [
            {
                url: '/profile.png',
                width: 1200,
                height: 630,
                alt: 'Kartik Sharma — Verified Certifications, Awards & Hackathons',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Achievements, Certifications & Hackathons | Kartik Sharma',
        description: `${achievementCount}+ verified credentials & hackathons including Microsoft Applied Skills, Cisco thingQbator, Google Cloud, Snapdragon Multiverse & ACEHACK 5.0.`,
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

const achievementsJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'CollectionPage',
            '@id': 'https://thekartiksharma.in/achievements#collection',
            name: 'Verified Achievements, Certifications & Hackathons of Kartik Sharma',
            url: 'https://thekartiksharma.in/achievements',
            description: `Verified collection of ${achievementCount} certifications, internship credentials, hackathon participations, and developer community events earned by Kartik Sharma.`,
            inLanguage: 'en-IN',
            isPartOf: {
                '@id': 'https://thekartiksharma.in/#website',
            },
            about: {
                '@id': 'https://thekartiksharma.in/#person',
            },
            mainEntity: {
                '@type': 'ItemList',
                numberOfItems: achievementCount,
                itemListElement: (portfolioData.achievements || []).map((item, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    item: {
                        '@type': 'EducationalOccupationalCredential',
                        name: item.title,
                        description: item.description,
                        dateCreated: item.date,
                        credentialCategory: item.category || 'certificate',
                        url: item.credentialUrl?.startsWith('http')
                            ? item.credentialUrl
                            : `https://thekartiksharma.in/achievements`,
                        recognizedBy: {
                            '@type': 'Organization',
                            name: item.issuer,
                        },
                        ...(item.credentialId
                            ? {
                                identifier: {
                                    '@type': 'PropertyValue',
                                    propertyID: 'Credential ID',
                                    value: item.credentialId,
                                },
                            }
                            : {}),
                    },
                })),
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
                {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Achievements',
                    item: 'https://thekartiksharma.in/achievements',
                },
            ],
        },
    ],
};

export default function AchievementsPage() {
    return (
        <main className="min-h-screen bg-background text-foreground relative selection:bg-primary/20">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(achievementsJsonLd) }}
            />
            {/* Split Futuristic Hero: 3D Robot + Left Floating Tech Skills + Right Animated Certificate Cards */}
            <SkillCertificateHero />

            {/* Seamless Interactive Tabs: Skills & Tech Stack vs Verified Certifications */}
            <DeferredMount>
                <SkillCertificateTabsSection />
            </DeferredMount>
        </main>
    );
}
