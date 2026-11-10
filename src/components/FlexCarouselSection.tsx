import React from 'react';
import { Sparkles } from 'lucide-react';
import FlexCarousel, { FlexCarouselItem } from './ui/FlexCarousel';

export const GRAPHIC_DESIGN_ITEMS: FlexCarouselItem[] = [
  {
    src: "/assets/aistudio/DOUBLE_EXPOSURE_EFFECT_40714560.jpg",
    alt: "True Detective Poster Design",
    title: "TRUE DETECTIVE",
    subtitle: "Double Exposure Poster Exploration",
  },
  {
    src: "/assets/aistudio/the_shining_43723b65.jpg",
    alt: "The Shining Film Poster Tribute",
    title: "THE SHINING",
    subtitle: "Stanley Kubrick Film Tribute",
  },
  {
    src: "/assets/aistudio/worldcup_poster_0c0a3e2a.jpg",
    alt: "Global Soccer 2026 Exhibition Poster",
    title: "GLOBAL SOCCER 2026",
    subtitle: "Toy Brick Exhibition Edition",
  },
  {
    src: "/assets/aistudio/MIRROR_6c23ecb5.jpg",
    alt: "Mirror Film Poster",
    title: "MIRROR",
    subtitle: "Andrei Tarkovsky Film Poster",
  },
  {
    src: "/assets/aistudio/SODA_AD_901c5d54.png",
    alt: "Fizz Up Strawberry Soda Campaign",
    title: "FIZZ UP STRAWBERRY SODA",
    subtitle: "Tropical Beverage Campaign",
  },
  {
    src: "/assets/aistudio/yakult_poster_e48511d5.jpg",
    alt: "Yakult Probiotic Editorial Print Ad",
    title: "YAKULT",
    subtitle: "Probiotic Lifestyle Print Ad",
  },
  {
    src: "/assets/aistudio/COMIC_BOOK_COVWER_9d3066a4.png",
    alt: "Angry Birds Commemorative Comic Cover",
    title: "ANGRY BIRDS COMIC",
    subtitle: "Commemorative Cover Art",
  },
  {
    src: "/assets/aistudio/JEWKS_cada5ad7.jpg",
    alt: "Icory Jewels Editorial Campaign",
    title: "ICORY JEWELS",
    subtitle: "Luxury Engagement Campaign",
  },
  // John Lennon Front Cover Only (Magazine spreads removed)
  {
    src: "/assets/magazine/cover.jpg",
    alt: "John Lennon Magazine Front Cover",
    title: "JOHN LENNON MAGAZINE",
    subtitle: "Editorial Front Cover",
  },
  {
    src: "/assets/tissot/watch_artboard_1.png",
    alt: "Tissot Watch Website Design",
    title: "TISSOT WATCH WEBSITE",
    subtitle: "Mastering The Art of Time — Web Design",
  },
  {
    src: "/assets/album/album_artboard_1.jpg",
    alt: "Synthwave Dreams Album Cover",
    title: "SYNTHWAVE DREAMS",
    subtitle: "Album Artwork Design",
  },
  {
    src: "/assets/album/album_artboard_2.jpg",
    alt: "Neon Horizon Album Cover",
    title: "NEON HORIZON",
    subtitle: "Album Artwork Design",
  },
  {
    src: "/assets/album/album_artboard_3.jpg",
    alt: "Chillhop Sessions Album Cover",
    title: "CHILLHOP SESSIONS",
    subtitle: "Album Artwork Design",
  },
  {
    src: "/assets/business-card/visiting_card_front.png",
    alt: "Handpickd Floral Studio Business Card Front",
    title: "HANDPICK'D FLORAL STUDIO",
    subtitle: "3D Business Card Front",
  },
  {
    src: "/assets/business-card/visiting_card_back.png",
    alt: "Handpickd Floral Studio Business Card Back",
    title: "HANDPICK'D FLORAL STUDIO",
    subtitle: "3D Business Card Back",
  },
  {
    src: "/assets/aistudio/BRANBOARD_7ef50a75.png",
    alt: "Noble Bean Artisan Chocolate Brand Board",
    title: "NOBLE BEAN ARTISAN CHOCOLATE",
    subtitle: "Brand Identity Board",
  },
  {
    src: "/assets/aistudio/banner_billboard_ae0f29df.jpg",
    alt: "Urban Outdoor Billboard Display",
    title: "URBAN OUTDOOR BILLBOARD",
    subtitle: "Large Format Billboard",
  },
  {
    src: "/assets/aistudio/billboard_8889944a.jpg",
    alt: "Metropolitan Billboard Campaign",
    title: "METROPOLITAN CAMPAIGN",
    subtitle: "Street Billboard Display",
  },
  {
    src: "/assets/aistudio/movie_poster_e4685282.jpg",
    alt: "After Sun Charlotte Wells Film Poster",
    title: "AFTER SUN",
    subtitle: "Charlotte Wells Film Poster",
  },
  {
    src: "/assets/aistudio/magazine_039affee.jpg",
    alt: "UMAMI — The Bowl Food Issue",
    title: "UMAMI — THE BOWL FOOD ISSUE",
    subtitle: "UMAMI — The Bowl Food Issue",
  },
  {
    src: "/assets/creative_archive/nike.jpg",
    alt: "Nike Air Flex — Product Campaign",
    title: "NIKE AIR FLEX",
    subtitle: "Nike Air Flex — Product Campaign",
  },
  {
    src: "/assets/aistudio/neymar_jr_9f2d0a76.jpg",
    alt: "Neymar Jr Sports Editorial Collage",
    title: "NEYMAR JR.",
    subtitle: "Sports Editorial Collage",
  },
  // Music Flow Mobile UI Showcase Screens
  {
    src: "/assets/mobile-ui/mob1.jpg",
    alt: "Music Flow Mobile UI — Screen 01",
    title: "MUSIC FLOW",
    subtitle: "Mobile UI Screen 01",
  },
  {
    src: "/assets/mobile-ui/mob2.jpg",
    alt: "Music Flow Mobile UI — Screen 02",
    title: "MUSIC FLOW",
    subtitle: "Mobile UI Screen 02",
  },
  {
    src: "/assets/mobile-ui/mob3.jpg",
    alt: "Music Flow Mobile UI — Screen 03",
    title: "MUSIC FLOW",
    subtitle: "Mobile UI Screen 03",
  },
  {
    src: "/assets/mobile-ui/mob4.jpg",
    alt: "Music Flow Mobile UI — Screen 04",
    title: "MUSIC FLOW",
    subtitle: "Mobile UI Screen 04",
  },
  {
    src: "/assets/mobile-ui/mob5.jpg",
    alt: "Music Flow Mobile UI — Screen 05",
    title: "MUSIC FLOW",
    subtitle: "Mobile UI Screen 05",
  },
  {
    src: "/assets/mobile-ui/mob6.jpg",
    alt: "Music Flow Mobile UI — Screen 06",
    title: "MUSIC FLOW",
    subtitle: "Mobile UI Screen 06",
  },
  {
    src: "/assets/mobile-ui/mob7.jpg",
    alt: "Music Flow Mobile UI — Screen 07",
    title: "MUSIC FLOW",
    subtitle: "Mobile UI Screen 07",
  },
];

export const FlexCarouselSection: React.FC = () => {
  return (
    <section id="exhibition-carousel" className="relative z-20 w-full py-6 sm:py-10 border-b border-[#D4CFC3]/60 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 sm:mb-6">
          <div className="flex items-center gap-2 font-mono text-xs text-[#D93632] font-bold tracking-widest uppercase">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Exhibition Highlights · 3D Liquid Lens</span>
          </div>
          <div className="font-mono text-[11px] text-zinc-500">
            Drag to scroll · Click card to focus
          </div>
        </div>

        <div
          style={{ width: '100%', height: '560px', position: 'relative' }}
          className="rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.12)] bg-[#EFECE4]/60 border border-[#D4CFC3]/80"
        >
          <FlexCarousel
            items={GRAPHIC_DESIGN_ITEMS}
            preset="liquid"
            intro="rise"
            cardHeight={0.59}
            gap={15}
            squeeze={0.2}
            focusOnClick
            captions
            radius={8}
            lensHeight={1.16}
            dispersion={1.29}
            liquid={1}
          />
        </div>
      </div>
    </section>
  );
};

export default FlexCarouselSection;
