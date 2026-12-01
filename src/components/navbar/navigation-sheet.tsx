import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Logo } from "./logo";
import { NavMenu } from "./nav-menu";

export const NavigationSheet = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button 
          variant="outline" 
          size="icon" 
          className="rounded-full"
          aria-label="Menu navigasi"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
          <span className="sr-only">Buka menu navigasi</span>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="sr-only">Menu Navigasi</SheetTitle>
          <SheetDescription className="sr-only">
            Menu navigasi utama untuk mengakses halaman-halaman website
          </SheetDescription>
        </SheetHeader>
        
        <Logo />
        <NavMenu orientation="vertical" className="mt-12" />

        <div className="mt-8 space-y-4">
          {/* <Button 
            variant="outline" 
            className="w-full"
            aria-label="Masuk ke akun"
          >
            Masuk
          </Button> */}
          <Button 
            className="w-full"
            aria-label="Lacak lokasi nomor"
            asChild
          >
            <a href="https://track.alatlacak.com">Lacak Lokasi</a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};
