import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";
import Section from "@/components/section";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Search } from "lucide-react";
import Link from "@/shims/next-link";


export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="pt-16 xs:pt-20 sm:pt-24">
        <Section>
          <div className="max-w-4xl mx-auto text-center">
            {/* 404 Illustration */}
            <div className="mb-8">
              <div className="text-8xl xs:text-9xl sm:text-[12rem] font-bold text-muted-foreground/20 mb-4">
                404
              </div>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-400 mx-auto rounded-full"></div>
            </div>

            {/* Error Message */}
            <div className="mb-8">
              <h1 className="text-3xl xs:text-4xl sm:text-5xl font-bold tracking-tight mb-4">
                Halaman Tidak Ditemukan
              </h1>
              <p className="text-lg xs:text-xl text-muted-foreground max-w-2xl mx-auto">
                Maaf, halaman yang Anda cari tidak ditemukan atau mungkin sudah dipindahkan. 
                Mari kembali ke halaman utama atau gunakan fitur cek nomor HLR kami.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                <Link href="/">
                  <Home className="h-4 w-4 mr-2" />
                  Kembali ke Beranda
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg">
                <Link href="/blog">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Lihat Blog
                </Link>
              </Button>
            </div>

            {/* Quick Access to Main Feature */}
            <div className="bg-muted/30 rounded-lg p-6 mb-8">
              <div className="flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-blue-600 mr-2" />
                <h2 className="text-xl font-semibold">Cek Nomor HLR</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                Gunakan fitur utama kami untuk mengecek lokasi dan operator nomor telepon
              </p>
              <Button asChild variant="secondary" size="lg">
                <Link href="/">
                  Cek Nomor Sekarang
                </Link>
              </Button>
            </div>

            {/* Helpful Links */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="p-4 bg-muted/20 rounded-lg">
                <h3 className="font-semibold mb-2">Cek Nomor HLR</h3>
                <p className="text-muted-foreground mb-3">
                  Cek lokasi dan operator nomor telepon Indonesia
                </p>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/">Mulai Cek</Link>
                </Button>
              </div>
              
              <div className="p-4 bg-muted/20 rounded-lg">
                <h3 className="font-semibold mb-2">Blog & Artikel</h3>
                <p className="text-muted-foreground mb-3">
                  Baca artikel tentang HLR dan teknologi telekomunikasi
                </p>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/blog">Baca Blog</Link>
                </Button>
              </div>
              
              <div className="p-4 bg-muted/20 rounded-lg">
                <h3 className="font-semibold mb-2">Tentang Kami</h3>
                <p className="text-muted-foreground mb-3">
                  Pelajari lebih lanjut tentang layanan kami
                </p>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/about">Tentang</Link>
                </Button>
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
