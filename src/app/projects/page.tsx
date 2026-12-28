import type { Metadata } from 'next';
import { ProjectsClientContent } from './ProjectsClientContent';
import { portfolioData } from '@/data/portfolio';

const projectCount = portfolioData.projects?.length || 0;
const completedCount = (portfolioData.projects || []).filter((p) => p.status === 'completed').length;

export const metadata: Metadata = {
    title: { absolute: `Projects & Case Studies (${completedCount}+ Shipped) | Kartik Sharma` },
    description: `Explore ${projectCount} projects by Kartik Sharma: My Purse offline Android vault, VCC ERP, Rajasthali Travel & Fleet, Veyfolio resume builder, RestroQR, TodoUp, Aegis Care, KidzGPT, CodeUpPath & more.`,
    keywords: [
        'Kartik Sharma Projects',
        'Kartik Sharma Case Studies',
        'My Purse Offline Android Wallet',
        'Kotlin Jetpack Compose Document Vault',
        'VCC ERP Coaching Institute Management',
        'Rajasthali Travel Fleet Management System',
        'Rajasthali Tours Website',
        'Veyfolio Resume Builder ATS Checker',
        'Aegis Care Blockchain Healthcare Algorand',
        'KidzGPT AI 3D Learning Assistant',
        'TodoUp Flutter Play Store App',
        'RestroQR Digital QR Menu Ordering',
        'Task Tracker MERN CRUD App',
        'HOPE-PAWS Animal Road Safety Platform',
        'Sploink AI VS Code Extension',
        'AutoMagic Vision Hand Tracking OpenCV',
        'CodeUpPath Tech Opportunity Platform',
        'School ERP Next.js Flutter',
        'Full Stack Case Studies India',
        'MERN Stack Projects',
        'Next.js Production Applications',
        'FastAPI Python Projects',
        'Flutter Mobile App Portfolio',
        'PostgreSQL Supabase Architectures',
    ],
    authors: [{ name: 'Kartik Sharma', url: 'https://thekartiksharma.in' }],
    creator: 'Kartik Sharma',
    publisher: 'Kartik Sharma',
    alternates: {
        canonical: 'https://thekartiksharma.in/projects',
    },
    openGraph: {
        type: 'website',
        locale: 'en_IN',
        url: 'https://thekartiksharma.in/projects',
        title: `Projects & Case Studies (${completedCount}+ Shipped) | Kartik Sharma`,
        description: `Browse ${completedCount} completed and ${projectCount - completedCount} planned software engineering case studies by Kartik Sharma — web platforms, Flutter & Kotlin apps, AI systems, and ERPs.`,
        siteName: 'Kartik Sharma Portfolio',
        images: [
            {
                url: '/profile.png',
                width: 1200,
                height: 630,
                alt: 'Kartik Sharma — Full Stack, Mobile & AI Projects',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: `Projects & Case Studies (${completedCount}+ Shipped) | Kartik Sharma`,
        description: `Explore ${projectCount} web, mobile & AI projects including My Purse, VCC ERP, RestroQR, Veyfolio, Rajasthali Fleet & TodoUp.`,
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

const projectsJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'CollectionPage',
            '@id': 'https://thekartiksharma.in/projects#collection',
            name: 'Projects & Case Studies by Kartik Sharma',
            url: 'https://thekartiksharma.in/projects',
            description: `Curated portfolio of ${projectCount} software projects (${completedCount} completed) spanning full-stack web apps, Flutter & Kotlin mobile apps, ERPs, blockchain, and AI systems built by Kartik Sharma.`,
            inLanguage: 'en-IN',
            isPartOf: {
                '@id': 'https://thekartiksharma.in/#website',
            },
            author: {
                '@id': 'https://thekartiksharma.in/#person',
            },
            mainEntity: {
                '@type': 'ItemList',
                numberOfItems: projectCount,
                itemListElement: (portfolioData.projects || []).map((project, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    item: {
                        '@type': 'SoftwareApplication',
                        name: project.title,
                        description: project.description,
                        applicationCategory: project.applicationCategory || 'WebApplication',
                        operatingSystem: project.operatingSystem || 'Cross-platform',
                        image: project.image
                            ? `https://thekartiksharma.in${project.image}`
                            : 'https://thekartiksharma.in/profile.png',
                        softwareRequirements: project.techStack?.join(', '),
                        sameAs: project.repoUrl,
                        url: `https://thekartiksharma.in/projects/${project.slug}`,
                        author: {
                            '@id': 'https://thekartiksharma.in/#person',
                        },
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
                    name: 'Projects',
                    item: 'https://thekartiksharma.in/projects',
                },
            ],
        },
    ],
};

export default function ProjectsPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }}
            />
            <ProjectsClientContent />
        </>
    );
}
