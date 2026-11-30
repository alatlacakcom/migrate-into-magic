import CTABanner from "@/components/cta-banner";
import FAQ from "@/components/faq";
// import Features from "@/components/features";
import Footer from "@/components/footer";
import HLRLookup from "@/components/hlr-lookup";
import { Navbar } from "@/components/navbar";
import Testimonials from "@/components/testimonials";
import Section from "@/components/section";
import CardPost from "@/components/card-post";
import WhatsAppButton from "@/components/whatsapp-button";
import type { Post } from "@/lib/posts";
import Link from "@/shims/next-link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/json-ld";
import { Badge } from "@/components/ui/badge";
import LogoCloud from "@/components/logo-cloud";
import type { PageContent } from "@/lib/mdx";

export default function Home({ latestPosts, indexContent }: { latestPosts: Post[]; indexContent: PageContent | null }) {

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: indexContent?.title ?? "Lacak Nomor HP | Cek Posisi HLR Lookup dengan AlatLacak.com",
    url: "https://www.alatlacak.com",
    description: indexContent?.description ?? "Lacak nomor HP semua operator. Cek lokasi HLR, kode area, dan provider dengan mudah melacak SIM dengan cepat, akurat, dan gratis!",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://www.alatlacak.com?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    },
    creator: {
      "@type": "Organization",
      name: "Alat Lacak Lokasi Nomor HLR",
      url: "https://www.alatlacak.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.alatlacak.com/logo.png"
      }
    }
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main className="pt-16 xs:pt-20 sm:pt-24">
        {/* Static Hero Section */}
        <div className="relative min-h-[calc(100vh-6rem)] flex flex-col items-center py-12 xs:py-16 sm:py-20 px-4 xs:px-6 overflow-hidden isolate">
          {/* Grid Lines Background with Gradient Fade */}
          <div className="absolute inset-0 -z-10 pointer-events-none">
            {/* Grid Pattern */}
            <div className="absolute inset-0 dark:hidden" 
                 style={{
                   backgroundImage: 'linear-gradient(to right, rgba(217, 119, 87, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(217, 119, 87, 0.05) 1px, transparent 1px)',
                   backgroundSize: '60px 60px',
                   maskImage: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.1) 20%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.8) 80%, transparent)',
                   WebkitMaskImage: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.1) 20%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.8) 80%, transparent)'
                 }}
            />
            {/* Grid Pattern Dark Mode */}
            <div className="absolute inset-0 hidden dark:block" 
                 style={{
                   backgroundImage: 'linear-gradient(to right, rgba(227, 143, 114, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(227, 143, 114, 0.08) 1px, transparent 1px)',
                   backgroundSize: '60px 60px',
                   maskImage: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.1) 20%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.8) 80%, transparent)',
                   WebkitMaskImage: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.1) 20%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.8) 80%, transparent)'
                 }}
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
          </div>
          
          <div className="relative z-10 flex flex-col items-center">
            <div className="flex items-center justify-center">
              <div className="text-center max-w-2xl">
              <Badge className="bg-primary rounded-full py-1 border-none">
                Layanan Cek Posisi Lokasi Nomor HLR Lookup Indonesia 🚩
              </Badge>
              <h1 className="mt-6 text-[2rem] xs:text-[2.5rem] sm:text-[3rem] md:text-[3.5rem] font-bold leading-[1.2] tracking-tight">
                Cek Posisi Lokasi Nomor HLR Lookup dengan Alat Lacak Gratis
              </h1>
              <p className="mt-6 max-w-[60ch] xs:text-lg">
              Lacak perkiraan wilayah dan operator kartu SIM melalui data prefix/HLR lookup. Perlu dicatat: ini memberikan indikasi operator/area. Cocok untuk validasi pelanggan dan keperluan bisnis. 📍
              </p>
              <div className="mt-10 w-full">
                <HLRLookup />
              </div>
            </div>
          </div>
          <LogoCloud className="mt-20 max-w-3xl mx-auto" />
          </div>
        </div>

        {/* HLR Lookup Info Section */}
        {indexContent && (
          <div id="tentang-hlr" className="relative w-full py-20 scroll-mt-28 isolate">
            {/* Grid Lines Background with Radial Mask */}
            <div className="absolute inset-0 -z-10 pointer-events-none bg-gradient-to-br from-blue-50 via-indigo-50 to-orange-50 dark:from-blue-950/20 dark:via-indigo-950/20 dark:to-orange-950/20">
              {/* Grid Pattern */}
              <div className="absolute inset-0 bg-grid-pattern opacity-40 dark:opacity-20" 
                   style={{
                     backgroundImage: 'linear-gradient(to right, rgba(217, 119, 87, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(217, 119, 87, 0.1) 1px, transparent 1px)',
                     backgroundSize: '40px 40px'
                   }}
              />
              {/* Radial Gradient Mask */}
              <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-white/60 dark:to-black/60" />
            </div>
            
            {/* Content */}
            <div className="relative z-10">
              <div className="prose prose-lg max-w-4xl mx-auto px-6 dark:prose-invert 
                            [&_a]:text-primary [&_a]:underline [&_a]:decoration-primary/30 [&_a]:underline-offset-2 
                            [&_a]:hover:text-primary [&_a]:hover:decoration-primary/60 [&_a]:transition-all [&_a]:duration-200
                            [&_h1]:text-gray-900 dark:[&_h1]:text-gray-100
                            [&_h2]:text-gray-900 dark:[&_h2]:text-gray-100
                            [&_h3]:text-gray-900 dark:[&_h3]:text-gray-100
                            [&_p]:text-gray-700 dark:[&_p]:text-gray-300">
                {indexContent.content}
              </div>
            </div>
          </div>
        )}
        
        {/* Static Features Section */}
        <div id="features" className="w-full py-12 xs:py-20 px-6">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl font-bold tracking-tight text-center">
            Keunggulan Layanan Kami
          </h2>
          <div className="w-full max-w-(--breakpoint-lg) mx-auto mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex flex-col bg-background border rounded-xl py-6 px-5">
              <div className="mb-3 h-10 w-10 flex items-center justify-center bg-muted rounded-full">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">Pencarian Cepat & Akurat</h3>
              <p className="mt-1 text-foreground/80 text-[15px]">
                Masukkan nomor, sistem menormalkan format otomatis dan menampilkan hasil dalam hitungan detik.
              </p>
            </div>
            
            <div className="flex flex-col bg-background border rounded-xl py-6 px-5">
              <div className="mb-3 h-10 w-10 flex items-center justify-center bg-muted rounded-full">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">Sumber Data HLR</h3>
              <p className="mt-1 text-foreground/80 text-[15px]">
                Informasi berdasarkan HLR operator untuk perkiraan lokasi registrasi kartu SIM.
              </p>
            </div>
            
            <div className="flex flex-col bg-background border rounded-xl py-6 px-5">
              <div className="mb-3 h-10 w-10 flex items-center justify-center bg-muted rounded-full">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">Deteksi Provider Otomatis</h3>
              <p className="mt-1 text-foreground/80 text-[15px]">
                Kenali asal operator (Telkomsel, XL, Indosat, Axis) dari prefix nomor.
              </p>
            </div>
            
            <div className="flex flex-col bg-background border rounded-xl py-6 px-5">
              <div className="mb-3 h-10 w-10 flex items-center justify-center bg-muted rounded-full">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">Format Nomor Fleksibel</h3>
              <p className="mt-1 text-foreground/80 text-[15px]">
                Dukungan 08xxxx, 62xxxx, hingga +62xxxx—termasuk format WhatsApp dengan tanda hubung.
              </p>
            </div>
            
            <div className="flex flex-col bg-background border rounded-xl py-6 px-5">
              <div className="mb-3 h-10 w-10 flex items-center justify-center bg-muted rounded-full">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">Kegunaan untuk Bisnis</h3>
              <p className="mt-1 text-foreground/80 text-[15px]">
                Validasi data pelanggan, analisis asal operator, dan verifikasi nomor secara cepat.
              </p>
            </div>
            
            <div className="flex flex-col bg-background border rounded-xl py-6 px-5">
              <div className="mb-3 h-10 w-10 flex items-center justify-center bg-muted rounded-full">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold">Penjelasan Transparan</h3>
              <p className="mt-1 text-foreground/80 text-[15px]">
                Hasil menampilkan perkiraan lokasi HLR, bukan lokasi GPS real-time.
              </p>
            </div>
          </div>
        </div>
        
        
        
        {/* Artikel Terbaru */}
        <Section id="blog" background="muted">
          <div className="text-center mb-12">
            <h2 className="text-3xl xs:text-4xl sm:text-5xl font-bold tracking-tight">
              Artikel Terbaru
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Semua hal tentang dunia digital — teknologi, AI, internet, media sosial, dan inovasi terbaru dalam satu tempat. Temukan insight dan tips digital terbaik di sini! 🚀
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {latestPosts.map((post) => (
              <CardPost key={`${post.slug}-${post.lang}`} post={post} />
            ))}
          </div>
          
          <div className="text-center">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/blog">
                Lihat Semua Artikel <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Section>
        
        {/* <Pricing /> */}
        <FAQ />
        <Testimonials />
        <CTABanner />
        <Footer />
        <WhatsAppButton />
      </main>
    </>
  );
}
