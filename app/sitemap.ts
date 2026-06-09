import { MetadataRoute } from 'next';
import { site, services, industries, guides, caseStudies, comparisons } from '@/lib/data';
export default function sitemap(): MetadataRoute.Sitemap {
 const staticPages=['','pricing','about','contact','free-audit'].map(p=>({url:`${site.url}/${p}`.replace(/\/$/,''),lastModified:new Date(),changeFrequency:'weekly' as const,priority:p===''?1:.8}));
 const typed=[...services.map(p=>`services/${p.slug}`),...industries.map(p=>`industries/${p.slug}`),...guides.map(p=>`guides/${p.slug}`),...caseStudies.map(p=>`case-studies/${p.slug}`),...comparisons.map(p=>`comparisons/${p.slug}`)].map(p=>({url:`${site.url}/${p}`,lastModified:new Date(),changeFrequency:'weekly' as const,priority:.7}));
 return [...staticPages,...typed];
}
