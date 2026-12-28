'use server';

import fs from 'fs';
import path from 'path';

export async function getProjectImages(slug: string, title?: string): Promise<string[]> {
    const publicDir = path.join(process.cwd(), 'public');
    const projectDir = path.join(publicDir, 'Projects');
    if (!fs.existsSync(projectDir)) return [];

    const validImages: string[] = [];
    const normalizedSlug = slug.toLowerCase().replace(/[^a-z0-9]/g, '');
    const normalizedTitle = title ? title.toLowerCase().replace(/[^a-z0-9]/g, '') : '';
    const imageExtensions = new Set(['.webp', '.png', '.jpg', '.jpeg', '.avif']);

    try {
        const entries = fs.readdirSync(projectDir, { withFileTypes: true });
        for (const entry of entries) {
            if (!entry.isDirectory()) continue;
            const folderKey = entry.name.toLowerCase().replace(/[^a-z0-9]/g, '');
            const matchesFolder =
                (folderKey && normalizedSlug.includes(folderKey)) ||
                (folderKey && normalizedTitle.includes(folderKey));

            if (!matchesFolder) continue;

            const folderPath = path.join(projectDir, entry.name);
            const files = fs.readdirSync(folderPath).sort();
            for (const file of files) {
                if (imageExtensions.has(path.extname(file).toLowerCase())) {
                    validImages.push(`/Projects/${entry.name}/${file}`);
                }
            }
            if (validImages.length > 0) break;
        }
    } catch {
        // Ignore filesystem read errors and fall back to portfolio data images
    }

    return validImages;
}
