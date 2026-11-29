import { Providers } from '@/components/providers';
import { SiteHeader } from '@/components/SiteHeader';
import { Hero } from '@/components/Hero';
import { CinemaSection } from '@/components/CinemaSection';
import { ThreeWays } from '@/components/ThreeWays';
import { ListenSection } from '@/components/ListenSection';
import { FilmSection } from '@/components/FilmSection';
import { AlbumScroller } from '@/components/AlbumScroller';
import { BundleSection } from '@/components/BundleSection';
import { PressSection } from '@/components/PressSection';
import { LetterSection } from '@/components/LetterSection';
import { Newsletter } from '@/components/Newsletter';
import { CartDrawer } from '@/components/CartDrawer';
import { MobileBuyBar } from '@/components/MobileBuyBar';
import { SiteFooter } from '@/components/SiteFooter';
import { site } from '@/content/site';

export default function Page() {
  return (
    <Providers>
      <main>
        <SiteHeader />

        <div className="mundo-calido mundo-musica bg-sala text-hueso">
          <Hero />
          <CinemaSection />
          <ThreeWays />
          <ListenSection />
          <FilmSection />

          <div id="discos">
            <AlbumScroller album={site.albums[0]} />
            <AlbumScroller album={site.albums[1]} last />
          </div>

          <BundleSection />
          <PressSection />
          <LetterSection />
          <Newsletter />
          <MobileBuyBar />
        </div>

        <CartDrawer />
      </main>
      <SiteFooter />
    </Providers>
  );
}
