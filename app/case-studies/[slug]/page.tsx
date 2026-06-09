import { caseStudies, getBySlug, site } from '@/lib/data';
import PageTemplate from '@/components/PageTemplate';
import { notFound } from 'next/navigation';
export async function generateStaticParams(){return caseStudies.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:{slug:string}}){const p=getBySlug('case-studies',params.slug); if(!p)return {}; return {title:p.title,description:p.description,alternates:{canonical:`${site.url}/case-studies/${p.slug}`}}}
export default function Page({params}:{params:{slug:string}}){const p=getBySlug('case-studies',params.slug); if(!p)notFound(); return <PageTemplate page={p} type="case-studies"/>}
