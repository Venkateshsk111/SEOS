import './globals.css';
import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { site } from '@/lib/data';
export const metadata: Metadata = { metadataBase: new URL(site.url), title:{default:'SearchOps Global - SEO and AI Visibility for Contractors',template:'%s | SearchOps Global'}, description: site.description, openGraph:{title:'SearchOps Global',description:site.description,type:'website'}, robots:{index:true,follow:true} };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Nav/>{children}<Footer/></body></html>}
