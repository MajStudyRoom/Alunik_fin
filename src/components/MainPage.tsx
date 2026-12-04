import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  FaceDivider,
  FloatingDino,
  InteractiveGlassDino,
  PunchedNoteCard,
  RuledNoteCard,
} from './SharedVisuals';

interface MainPageProps {
  onBuyClick: () => void;
}

export function MainPage({ onBuyClick }: MainPageProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-main-gradient text-[#0D294D] overflow-x-clip relative">
      {/* Top coral navigation bar */}
      <header className="w-full bg-[#EA8C8C] h-[72px] sm:h-[84px] md:h-[96px] flex items-center">
        <nav
          aria-label="Головна навігація"
          className="w-full max-w-[1160px] mx-auto px-6 sm:px-10 md:px-14 flex items-center justify-between gap-4"
        >
          <button
            type="button"
            onClick={() => scrollToSection('author')}
            className="font-button nav-fill-main text-[clamp(15px,4.8vw,22px)] sm:text-[26px] md:text-[30px] lg:text-[32px] tracking-[0.04em] bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap shrink-0"
          >
            автор
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('creativity')}
            className="font-button nav-fill-main text-[clamp(15px,4.8vw,22px)] sm:text-[26px] md:text-[30px] lg:text-[32px] tracking-[0.04em] bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap shrink-0"
          >
            творчість
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('contacts')}
            className="font-button nav-fill-main text-[clamp(15px,4.8vw,22px)] sm:text-[26px] md:text-[30px] lg:text-[32px] tracking-[0.04em] bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap shrink-0"
          >
            контакти
          </button>
        </nav>
      </header>

      {/* Hero section: mobile keeps vertical top illustration; tablet & desktop use wide arranged illustration */}
      <section className="relative w-full">
        {/* Mobile (< md) */}
        <div className="md:hidden flex flex-col">
          <div className="w-full">
            <img
              src="assets/aistudio/Top_illustration_1_1ccce555.png"
              alt="Декоративна ілюстрація скляного звіра"
              className="w-full h-auto block select-none"
              draggable={false}
            />
          </div>

          <div className="px-6 sm:px-8 pt-4 sm:pt-6 pb-8 flex justify-end w-full">
            <h1 className="font-brand text-[#97375D] text-[clamp(48px,16.5vw,82px)] sm:text-[96px] tracking-[0.2em] sm:tracking-[0.23em] leading-none font-normal select-none">
              ALUNIK
            </h1>
          </div>
        </div>

        {/* Tablet & Desktop (md+) */}
        <div className="hidden md:block relative w-full">
          <img
            src="assets/top_illustration_desktop_tablet.png"
            alt="Декоративна ілюстрація скляних звірів"
            className="w-full h-auto block select-none pointer-events-none"
            draggable={false}
          />
          <div className="absolute inset-0 flex justify-end items-end pb-[14%] pr-[clamp(16px,2.5vw,40px)] pointer-events-none">
            <h1 className="font-brand text-[#97375D] md:text-[clamp(64px,9.5vw,150px)] md:tracking-[0.2em] lg:tracking-[0.22em] xl:tracking-[0.24em] leading-none font-normal select-none m-0 pointer-events-auto">
              ALUNIK
            </h1>
          </div>
        </div>
      </section>

      {/* Top face divider (terracotta, moves left to right) */}
      <div className="hidden md:block pt-6 md:pt-10">
        <FaceDivider direction="ltr" variant="default" />
      </div>

      {/* Author Section — symmetric container margins & staircase composition */}
      <section
        id="author"
        className="w-full max-w-[1160px] mx-auto px-6 sm:px-10 md:px-10 lg:px-12 xl:px-14 pt-8 pb-8 md:pt-12 md:pb-14 scroll-mt-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
          {/* Portrait column: higher right, with 60% pink decorative rectangle behind it */}
          <div className="order-1 md:order-2 md:col-span-5 flex flex-col items-center md:items-end md:-mt-10 lg:-mt-12">
            <div className="w-full max-w-[354px] pr-3.5 pb-3.5">
              <h2 className="font-subhead text-[#97375D] text-[clamp(24px,7vw,32px)] sm:text-[36px] md:text-[38px] leading-none mb-0.5 sm:mb-1 font-normal">
                meet the artist
              </h2>
              <div className="relative">
                {/* 60% opacity pink decorative rectangle shifted down & right */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#EA8C8C]/60 translate-x-3.5 translate-y-3.5"
                />
                <div className="relative z-10 border-[4px] border-[#EA8C8C] bg-[#B4BF96] overflow-hidden">
                  <img
                    src="assets/artist_portrait.png"
                    alt="Портрет художниці Ал"
                    className="w-full h-auto block object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile-only top face divider between portrait and bio */}
          <div className="order-2 md:hidden -mx-6 sm:-mx-10">
            <FaceDivider direction="ltr" variant="default" />
          </div>

          {/* Notebook Bio column: lower left, green dinos closer to pink vertical margin line */}
          <div className="order-3 md:order-1 md:col-span-7 flex flex-col items-center md:items-start md:mt-36 lg:mt-44">
            <div className="w-[88%] max-w-[340px] sm:max-w-none sm:w-[340px] md:w-[325px] lg:w-[405px] mr-auto md:mr-0">
              <h2 className="font-subhead text-[#0D294D] text-[clamp(21px,6.2vw,28px)] sm:text-[30px] md:text-[34px] leading-none -mb-2 sm:-mb-3 relative z-30 text-right pr-2 sm:pr-4 font-normal">
                два слова про мене
              </h2>

              <div className="relative">
                {/* 3 green dino outlines moved slightly right, closer to the pink vertical line (23.06%) */}
                <div
                  aria-hidden="true"
                  className="absolute left-[6.2%] top-[8%] bottom-[5%] w-[16%] z-20 flex flex-col justify-between items-center pointer-events-none select-none"
                >
                  <img
                    src="assets/aistudio/Round_dino_1_2b329801.png"
                    alt=""
                    className="w-[90%] h-auto object-contain"
                    draggable={false}
                  />
                  <img
                    src="assets/aistudio/Sitting_dino_1_41549255.png"
                    alt=""
                    className="w-[96%] h-auto object-contain"
                    draggable={false}
                  />
                  <img
                    src="assets/aistudio/Bigback_dino_1_95f67bc6.png"
                    alt=""
                    className="w-[92%] h-auto object-contain"
                    draggable={false}
                  />
                </div>

                <RuledNoteCard variant="6-lines">
                  <p className="m-0">
                    привіт! мене звати Ал і я художник та митець. на даний момент
                    я навчаюсь в академії мистецтв на єдиній в Україні кафедрі
                    художнього скла. я люблю малювати, працювати зі склом, і
                    пити хороший чай, і я маю показати світу свої роботи
                  </p>
                </RuledNoteCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom face divider (recolored to pink #97375D, moves right to left) */}
      <FaceDivider direction="rtl" variant="pink" />

      {/* Creativity / Product Showcase Section — symmetric container margins */}
      <section
        id="creativity"
        className="w-full max-w-[1160px] mx-auto px-6 sm:px-10 md:px-10 lg:px-12 xl:px-14 pt-6 md:pt-10 pb-10 scroll-mt-4"
      >
        <h2 className="font-subhead text-[#0D294D] text-[clamp(32px,10.5vw,44px)] sm:text-[56px] md:text-[68px] lg:text-[74px] tracking-[0.06em] text-center mb-6 md:mb-10 font-normal uppercase leading-[1.24]">
          МОЯ ТВОРЧІСТЬ
        </h2>

        <div className="flex flex-col items-center md:flex-row md:items-start md:justify-between md:gap-6 lg:justify-center lg:gap-6 xl:gap-6">
          {/* Left: "зелений динозавр" aligned to RIGHT edge of rectangle + bigger dino & rectangles on desktop */}
          <div className="w-full md:w-[295px] md:shrink-0 lg:w-[445px] xl:w-[495px] lg:-ml-4 xl:-ml-16 flex flex-col items-center md:items-start">
            <div className="w-full max-w-[310px] sm:max-w-[340px] md:max-w-[295px] lg:max-w-none lg:w-[445px] xl:w-[495px] pr-3.5 pb-3.5">
              {/* Subhead aligned to the right edge of the gradient rectangle */}
              <div className="ml-auto w-[68%] lg:w-[340px] xl:w-[385px] mb-0.5 sm:mb-1">
                <h3 className="font-subhead text-[#0D294D] text-[clamp(21px,6.2vw,28px)] sm:text-[29px] md:text-[29px] lg:text-[36px] leading-none text-right font-normal">
                  зелений динозавр
                </h3>
              </div>

              <div className="relative w-full h-[clamp(215px,65vw,270px)] sm:h-[300px] md:h-[275px] lg:h-[460px] xl:h-[510px] flex items-center">
                {/* 40% opacity blue decorative rectangle */}
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-3 bottom-3 sm:top-4 sm:bottom-4 lg:top-5 lg:bottom-5 w-[68%] lg:w-[340px] xl:w-[385px] bg-[#345B8D]/40 translate-x-3 sm:translate-x-3.5 translate-y-3 sm:translate-y-3.5"
                />
                {/* Green gradient rectangle */}
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-3 bottom-3 sm:top-4 sm:bottom-4 lg:top-5 lg:bottom-5 w-[68%] lg:w-[340px] xl:w-[385px] bg-dino-rect"
                />
                {/* Interactive glass dino noticeably bigger on desktop */}
                <InteractiveGlassDino className="relative z-10 shrink-0 -ml-2 sm:-ml-3 md:-ml-2 lg:-ml-10 xl:-ml-14 w-[84%] md:w-[255px] lg:w-[475px] xl:w-[530px]" />
              </div>
            </div>
          </div>

          {/* Right: Second sticky note + buy button grouped together, both aligned to the right edge of the group, closer to center on desktop */}
          <div className="w-full md:w-[353px] md:shrink-0 lg:w-[439px] lg:mr-4 xl:mr-24 flex flex-col items-center md:items-end md:pt-[20px] lg:pt-[36px]">
            <div className="w-[95.5%] max-w-[369px] sm:max-w-none sm:w-[369px] md:w-[353px] lg:w-[439px] flex flex-col items-end">
              <div className="w-[92.16%] self-start lg:self-end">
                <RuledNoteCard
                  variant="4-lines"
                  className="mb-10 sm:mb-11 md:mb-12 lg:mb-9"
                >
                  <p className="m-0">
                    така унікальна декорація відразу додасть родзинки будь-якому
                    простору і перехопить увагу запрошених гістів
                  </p>
                </RuledNoteCard>
              </div>

              <div className="flex flex-col items-end self-end">
                <span className="font-jost-semibold text-[#0D294D] text-[clamp(15px,4.2vw,18px)] sm:text-[18px] md:text-[19px] lg:text-[24px] mb-2.5 sm:mb-3 tracking-tight">
                  звучить цікаво?
                </span>
                <button
                  type="button"
                  onClick={onBuyClick}
                  className="font-button btn-buy-interactive inline-flex items-center justify-center text-center text-[clamp(16px,4.5vw,20px)] sm:text-[20px] md:text-[21px] lg:text-[27px] leading-none px-5 sm:px-6 md:px-7 lg:px-11 py-[12px] sm:py-[13px] md:py-[14px] lg:py-[18px] cursor-pointer border-0"
                >
                  <span className="inline-flex items-baseline leading-none -translate-y-[2px] sm:-translate-y-[3px]">
                    <span>хочу купити</span>
                    <span className="text-[0.75em] leading-none ml-[1px]">
                      !
                    </span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Larger gap below sticky note + buy button; Jumping Dinos start above Punched Details note */}
      <section className="w-full max-w-[1160px] mx-auto px-6 sm:px-10 md:px-10 lg:px-12 xl:px-14 pt-12 pb-6 md:pt-16 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* First note with holes: taller with more space below text, placed lower */}
          <div className="md:col-span-5 flex justify-center md:justify-start md:pl-14 mt-10 md:mt-28">
            <PunchedNoteCard
              title="додаткові деталі:"
              className="max-w-[clamp(185px,54vw,225px)] sm:max-w-[250px] lg:max-w-[270px]"
            >
              <p className="m-0">висота: 10см</p>
              <p className="m-0">матеріал: скло</p>
              <p className="m-0">техніка: гутна</p>
            </PunchedNoteCard>
          </div>

          {/* Blue Dino Group: spaced comfortably below the sticky note & buy button */}
          <div className="md:col-span-7 md:mt-2 relative h-[clamp(200px,56vw,255px)] sm:h-[285px] md:h-[315px] w-full max-w-[510px] mx-auto md:mx-0 md:ml-auto">
            <FloatingDino
              variant="blue"
              flip
              className="absolute left-[78%] top-[0%] w-[clamp(50px,15.5vw,68px)] h-[clamp(46px,14vw,62px)] sm:w-[78px] sm:h-[72px]"
            />
            <FloatingDino
              variant="blue"
              flip
              className="absolute left-[20%] top-[23%] w-[clamp(50px,15.5vw,68px)] h-[clamp(46px,14vw,62px)] sm:w-[78px] sm:h-[72px]"
            />
            <FloatingDino
              variant="blue"
              flip
              className="absolute left-[62%] top-[48%] w-[clamp(50px,15.5vw,68px)] h-[clamp(46px,14vw,62px)] sm:w-[78px] sm:h-[72px]"
            />
            <FloatingDino
              variant="blue"
              flip
              className="absolute left-[2%] top-[72%] w-[clamp(50px,15.5vw,68px)] h-[clamp(46px,14vw,62px)] sm:w-[78px] sm:h-[72px]"
            />
          </div>
        </div>

        {/* Third Sticky Note (прикольно знати): 5-line shorter note, shifted left so text right edge aligns with buy button */}
        <div className="mt-14 md:mt-20 flex justify-center md:justify-end">
          <div className="w-[95.5%] max-w-[369px] sm:max-w-none sm:w-[369px] md:w-[353px] lg:w-[439px] flex flex-col">
            <div className="w-[92.16%]">
              <h3 className="font-subhead text-[#0D294D] text-[clamp(21px,6.2vw,28px)] sm:text-[30px] md:text-[34px] leading-none -mb-2 sm:-mb-3 relative z-30 text-right pr-2 sm:pr-4 font-normal">
                прикольно знати
              </h3>
              <RuledNoteCard variant="5-lines">
                <p className="m-0">
                  перед початком такої роботи, скло нагрівається аж до
                  1200-1300°C. під час ліплення, скло залишається пластичним та
                  м'яким при температурі 700-900°C.
                </p>
              </RuledNoteCard>
            </div>
          </div>
        </div>

        {/* Pink/Burgundy Dino Group: starts slightly higher, exact mirrored composition */}
        <div className="mt-6 md:-mt-2 relative h-[clamp(200px,56vw,255px)] sm:h-[285px] md:h-[315px] w-full max-w-[510px] mx-auto md:mx-0">
          <FloatingDino
            variant="purple"
            className="absolute right-[78%] top-[0%] w-[clamp(50px,15.5vw,68px)] h-[clamp(46px,14vw,62px)] sm:w-[78px] sm:h-[72px]"
          />
          <FloatingDino
            variant="purple"
            className="absolute right-[20%] top-[23%] w-[clamp(50px,15.5vw,68px)] h-[clamp(46px,14vw,62px)] sm:w-[78px] sm:h-[72px]"
          />
          <FloatingDino
            variant="purple"
            className="absolute right-[62%] top-[48%] w-[clamp(50px,15.5vw,68px)] h-[clamp(46px,14vw,62px)] sm:w-[78px] sm:h-[72px]"
          />
          <FloatingDino
            variant="purple"
            className="absolute right-[2%] top-[72%] w-[clamp(50px,15.5vw,68px)] h-[clamp(46px,14vw,62px)] sm:w-[78px] sm:h-[72px]"
          />
        </div>
      </section>

      {/* Contacts & Split Bottom Illustrations Section */}
      <footer
        id="contacts"
        className="relative w-full pt-4 md:pt-8 pb-44 sm:pb-56 md:pb-64 lg:pb-56 overflow-x-clip scroll-mt-4"
      >
        <div className="max-w-[1160px] mx-auto px-6 sm:px-10 md:px-14 relative z-10">
          <h2 className="font-subhead text-[#0D294D] text-[clamp(32px,10.5vw,44px)] sm:text-[56px] md:text-[68px] lg:text-[74px] leading-[1.24] tracking-[0.04em] uppercase font-normal mb-5 md:mb-3">
            ХОЧЕШ
            <br />
            ПОБАЧИТИ
            <br />
            БІЛЬШЕ ?
          </h2>

          {/* Socials slightly bigger PunchedNoteCard */}
          <div className="flex flex-col items-center">
            <PunchedNoteCard
              title="мої соцмережі:"
              className="max-w-[clamp(185px,54vw,225px)] sm:max-w-[250px] lg:max-w-[270px]"
            >
              <ul className="list-none m-0 p-0 space-y-1">
                {(
                  [
                    { label: 'телеграм канал', href: SITE_CONFIG.socials.telegram },
                    { label: 'тікток', href: SITE_CONFIG.socials.tiktok },
                    { label: 'інстаграм', href: SITE_CONFIG.socials.instagram },
                  ] as const
                ).map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-regular text-[#0D294D] text-[inherit] underline underline-offset-4 hover:text-[#345B8D] transition-colors inline-block"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </PunchedNoteCard>
          </div>
        </div>

        {/* Bottom-left spiral detail attached to left edge */}
        <img
          src="assets/bottom_left_spiral.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute left-0 bottom-6 sm:bottom-8 md:bottom-10 w-[clamp(66px,21vw,94px)] sm:w-[84px] md:w-[94px] lg:w-[116px] h-auto pointer-events-none select-none"
        />

        {/* Bottom-right creature + top-right peeking detail attached to right edge */}
        <img
          src="assets/bottom_right_details.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="absolute right-0 bottom-0 w-[clamp(175px,52vw,235px)] sm:w-[235px] md:w-[275px] lg:w-[365px] h-auto pointer-events-none select-none"
        />
      </footer>
    </div>
  );
}
