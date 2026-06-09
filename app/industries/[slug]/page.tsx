import { industries, getBySlug, site } from '@/lib/data';
import PageTemplate from '@/components/PageTemplate';
import { notFound } from 'next/navigation';
export async function generateStaticParams(){return industries.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:{slug:string}}){const p=getBySlug('industries',params.slug); if(!p)return {}; return {title:p.title,description:p.description,alternates:{canonical:`${site.url}/industries/${p.slug}`}}}
export default function Page({params}:{params:{slug:string}}){const p=getBySlug('industries',params.slug); if(!p)notFound(); return <PageTemplate page={p} type="industries"/>}
