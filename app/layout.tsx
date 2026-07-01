import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://orvyn.com.tr'),
  title: 'ORVYN Teknoloji | Yangın Mühendisliği, Yangın Ürünleri ve Karbon Yönetimi',
  description: 'ORVYN Teknoloji; yangın mühendisliği, yangın danışmanlığı, acil tahliye planı, yangın ürünleri ve karbon yönetimi çözümleri sunar.',
  keywords: ['yangın mühendisliği','yangın danışmanlığı','yangın ürünleri','acil tahliye planı','karbon yönetimi','ORVYN Teknoloji'],
  openGraph: {
    title: 'ORVYN Teknoloji',
    description: 'Yangın güvenliği, mühendislik ve karbon yönetimi tek platformda.',
    url: 'https://orvyn.com.tr',
    siteName: 'ORVYN Teknoloji',
    images: ['/images/hero-fire-room.jpg'],
    locale: 'tr_TR',
    type: 'website'
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({children}:{children:React.ReactNode}){
  const schema = {
    '@context':'https://schema.org',
    '@type':'Organization',
    name:'ORVYN Teknoloji Anonim Şirketi',
    url:'https://orvyn.com.tr',
    email:'inforvyn@gmail.com',
    telephone:['+905078959294','+905417837718'],
    address:[
      {'@type':'PostalAddress', streetAddress:'Dudullu OSB, 6. Cd. No:35', addressLocality:'Ümraniye', addressRegion:'İstanbul', postalCode:'34776', addressCountry:'TR'},
      {'@type':'PostalAddress', streetAddress:'ÇANKIRI YAKINKENT OSB, 2. Cadde No:4', addressLocality:'Çankırı', postalCode:'18702', addressCountry:'TR'}
    ],
    sameAs: []
  };
  return <html lang="tr"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} /></body></html>
}
