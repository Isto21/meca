import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
export const metadata: Metadata = {
  verification: { google: 'bX90zsH_LQMIlVOZm4mF_gFb_-ru1t1DCjWotqbXj_g' },
  metadataBase: new URL('https://mecanico-a-domicilio-pinar.vercel.app'),
  title:
    'Mecánico Automotriz a Domicilio en Pinar del Río, Cuba - Servicio Rápido y Profesional',
  description:
    'Mecánico Automotriz a Domicilio en Pinar del Río/Cuba - Servicio Rápido y Profesional. Reparación de carros a domicilio en Pinar del Río, mecánico especializado en reparación con diagnóstico preciso. Sin grúas, sin esperas. Escríbeme por WhatsApp.',
  keywords: [
    'mecánico automotriz a domicilio Pinar del Río',
    'reparación de carros a domicilio en Pinar del Río',
    'mecánico especializado en reparación en Pinar del Río',
    'mecánico a domicilio Cuba',
    'servicio de mecánica rápido Pinar del Río',
    'reparación de autos Pinar del Río',
    'mecánico Pinar del Río',
    'diagnóstico automotriz a domicilio Cuba',
    'taller móvil Pinar del Río',
    'asistencia mecánica a domicilio',
  ],
  authors: [{ name: 'Mecánico Automotriz a Domicilio Pinar del Río' }],
  generator: 'v0.app',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CU',
    title:
      'Mecánico Automotriz a Domicilio en Pinar del Río, Cuba - Servicio Rápido y Profesional',
    description:
      'Reparación de carros a domicilio en Pinar del Río. Mecánico especializado en reparación con atención rápida y profesional. Sin grúas, sin esperas.',
    siteName: 'Mecánico Automotriz a Domicilio Pinar del Río',
    images: [
      {
        url: '/images/mecanico-carro.png',
        width: 1024,
        height: 1024,
        alt: 'Mecánico automotriz a domicilio reparando un carro en Pinar del Río',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Mecánico Automotriz a Domicilio en Pinar del Río, Cuba - Servicio Rápido y Profesional',
    description:
      'Reparación de carros a domicilio en Pinar del Río. Mecánico especializado con atención rápida y profesional.',
    images: ['/images/mecanico-carro.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: '/apple-icon.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/apple-icon.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/apple-icon.png',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0056b3',
  initialScale: 1,
  width: "device-width",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: 'Mecánico Automotriz a Domicilio Pinar del Río',
    description:
      'Reparación de carros a domicilio en Pinar del Río, Cuba. Mecánico especializado en reparación con diagnóstico preciso y servicio rápido y profesional.',
    areaServed: {
      '@type': 'City',
      name: 'Pinar del Río',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pinar del Río',
      addressRegion: 'Pinar del Río',
      addressCountry: 'CU',
    },
    priceRange: '$$',
    openingHours: 'Mo-Su 07:00-20:00',
    serviceType: [
      'Reparación de autos a domicilio',
      'Diagnóstico automotriz',
      'Mecánica automotriz móvil',
    ],
  }

  return (
    <html lang="es" className="bg-background">
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
