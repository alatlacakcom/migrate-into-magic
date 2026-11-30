import { Navbar } from "@/components/navbar"
import Footer from "@/components/footer"
import CTABanner from "@/components/cta-banner"
import WhatsAppButton from "@/components/whatsapp-button"
import Section from "@/components/section"
import { ArrowLeft } from "lucide-react"
import Link from "@/shims/next-link"
import { Button } from "@/components/ui/button"

interface PageLayoutProps {
  children: React.ReactNode
  title: string
  showBackButton?: boolean
  backUrl?: string
  backText?: string
}

export default function PageLayout({
  children,
  title,
  showBackButton = true,
  backUrl = "/",
  backText = "Kembali ke Beranda"
}: PageLayoutProps) {
  return (
    <>
      <Navbar variant="fixed" />
      <main className="pt-16 xs:pt-20 sm:pt-24">
        <Section>
          <div className="max-w-4xl mx-auto">
            {showBackButton && (
              <Button variant="ghost" asChild className="mb-6">
                <Link href={backUrl}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  {backText}
                </Link>
              </Button>
            )}

            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-4xl xs:text-5xl sm:text-6xl font-bold tracking-tight mb-6">
                {title}
              </h1>
            </div>

            {/* Page Content */}
            <article className="prose prose-lg max-w-none dark:prose-invert [&_a]:text-blue-600 [&_a]:dark:text-blue-400 [&_a]:underline [&_a]:decoration-blue-600/30 [&_a]:dark:decoration-blue-400/30 [&_a]:underline-offset-2 [&_a]:hover:text-blue-700 [&_a]:dark:hover:text-blue-300 [&_a]:hover:decoration-blue-600/60 [&_a]:dark:hover:decoration-blue-400/60 [&_a]:transition-all [&_a]:duration-200">
              {children}
            </article>
          </div>
        </Section>
      </main>
      <CTABanner />
      <Footer />
      <WhatsAppButton />
    </>
  )
}