import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import StickyMobileCTA from "@/components/StickyMobileCTA";

export const metadata = {
  title: "New Success Career Institute | Best Coaching for Class 5th-12th | Kota, Rajasthan",
  description: "Top-rated coaching institute in Kota for Classes 5th-12th (RBSE/CBSE). Expert faculty, small batches, weekly tests, doubt support. Book free demo class now!",
  keywords: "coaching institute, Kota coaching, class 5-12, CBSE, RBSE, board exams, tuition centre",
  openGraph: {
    title: "New Success Career Institute | Best Coaching for Class 5th-12th",
    description: "Expert coaching for Classes 5-12. Small batches, weekly tests, doubt support.",
    url: "https://newsuccesscareer.com",
    siteName: "New Success Career Institute",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};


export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#001f3f" />
        <script 
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "New Success Career Institute",
              "description": "Coaching institute for classes 5-12 in Kota, Rajasthan",
              "url": "https://newsuccesscareer.com",
              "telephone": "+919876543210",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Coaching Lane, Kota",
                "addressLocality": "Kota",
                "addressRegion": "Rajasthan",
                "postalCode": "324001",
                "addressCountry": "IN"
              },
              "areaServed": "Kota, Rajasthan, India",
              "priceRange": "₹₹"
            })
          }}
        />
      </head>
      <body>
        <Header />
        <main>
          {children}
        </main>
        <FloatingCTA />
        <StickyMobileCTA />
        <Footer />
      </body>
    </html>
  );
}
