import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaArrowDown, FaArrowUpRightFromSquare, FaStar } from 'react-icons/fa6'

gsap.registerPlugin(ScrollTrigger)

interface HeroSectionProps {
  eyebrow?: string
  titleTop?: string
  titleHighlight?: string
  titleBottom?: string
  description?: string
  image?: string
  imageAlt?: string
  ctaLabel?: string
  ctaTargetId: string
  audienceLabel?: string
}

const HeroSection = ({
  eyebrow,
  titleTop,
  titleHighlight,
  titleBottom,
  description,
  image,
  imageAlt,
  ctaLabel,
  ctaTargetId,
  audienceLabel = 'Something for everyone',
}: HeroSectionProps) => {
  const heroRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        defaults: { ease: 'power4.out' },
      })

      intro
        .fromTo(
          '.hero-eyebrow',
          { y: 25, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8 },
        )
        .fromTo(
          '.hero-title-line',
          { yPercent: 110, rotate: 4 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 1.15,
            stagger: 0.13,
          },
          '-=0.45',
        )
        .fromTo(
          '.hero-description',
          { y: 25, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8 },
          '-=0.55',
        )
        .fromTo(
          '.hero-actions',
          { y: 25, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8 },
          '-=0.5',
        )
        .fromTo(
          '.hero-visual',
          { scale: 0.88, autoAlpha: 0, rotate: 4 },
          {
            scale: 1,
            autoAlpha: 1,
            rotate: 0,
            duration: 1.4,
            ease: 'power3.out',
          },
          '-=1.1',
        )
        .fromTo(
          '.hero-floating-card',
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.15,
          },
          '-=0.7',
        )

      gsap.fromTo(
        '.hero-food-image',
        {
          yPercent: 0,
          scale: 1,
        },
        {
          yPercent: 18,
          scale: 1.5,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top bottom',
            end: 'center top',
            scrub: 0.3,
            invalidateOnRefresh: true,
          },
        },
      )

      gsap.to('.hero-orbit', {
        rotation: 360,
        duration: 35,
        repeat: -1,
        ease: 'none',
      })

      gsap.to('.hero-sticker', {
        rotation: -12,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, hero)

    return () => ctx.revert()
  }, [])

  const handleCtaClick = () => {
    const target = document.getElementById(ctaTargetId)
    if (!target) return

    const offset = 80
    const top = target.getBoundingClientRect().top + window.scrollY - offset

    window.scrollTo({
      top,
      behavior: 'smooth',
    })
  }

  return (
    <section
      ref={heroRef}
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#171511] text-[#f5efe5] lg:min-h-[850px]"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 ">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(184,117,67,0.22),transparent_48%)]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] [background-size:70px_70px]" />
        <div
          className="
        absolute
        top-5
        h-[350px]
        w-[350px]
        rounded-full
        border
        border-[#d5a45e]/10
        sm:left-[5%]
        sm:h-[800px]
        sm:w-[800px]
        "
        />
        <div
          className="
        absolute
        top-16
        left-4
        h-[250px]
        w-[250px]
        rounded-full
        border
        border-[#d5a45e]/10
        sm:left-[7%]
        sm:h-[550px]
        sm:w-[550px]
        sm:top-40
        "
        />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-center px-5 pb-16 pt-24 sm:px-10 lg:min-h-[850px] lg:px-16 lg:pb-20 lg:pt-32">
        <div className="relative grid flex-1 grid-cols-1 items-center lg:grid-cols-[1fr_1.05fr] lg:gap-8">
          {/* Content */}

          <div className="relative z-10 w-full top-[-17%] sm:top-[0%]">
            <div className="hero-eyebrow mb-5 flex items-center gap-3 sm:mb-8">
              <span className="h-px w-8 bg-[#d5a45e] sm:w-10" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#d5a45e] sm:text-[10px] sm:tracking-[0.35em]">
                {eyebrow}
              </span>
            </div>

            <div className="overflow-hidden">
              <h1 className="text-[clamp(3.5rem,13vw,5.3rem)] font-semibold leading-[0.87] tracking-[-0.075em] lg:text-[clamp(4rem,8.5vw,8.5rem)] lg:leading-[0.88]">
                <span className="hero-title-line block">{titleTop}</span>
                <span className="hero-title-line block text-[#d5a45e]">
                  {titleHighlight}
                </span>
                <span className="hero-title-line block">{titleBottom}</span>
              </h1>
            </div>

            <p className="hero-description mt-6 max-w-[290px] text-[12px] leading-[1.8] text-white/65 sm:mt-9 sm:max-w-[430px] sm:text-base sm:leading-8 lg:mt-9">
              {description}
            </p>

            <div className="hero-actions mt-7 flex flex-wrap items-center gap-4 sm:mt-9 sm:gap-5">
              <button
                type="button"
                onClick={handleCtaClick}
                className="group inline-flex items-center gap-5 bg-[#d5a45e] px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#171511] rounded-[7px_7px_7px_7px] transition-colors duration-300 hover:bg-[#f0c17e] sm:gap-8 sm:px-7 sm:py-4 sm:text-xs sm:tracking-[0.15em]"
              >
                {ctaLabel}
                <FaArrowUpRightFromSquare className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>

              <div className="hidden items-center gap-3 sm:flex">
                <div className="flex -space-x-2">
                  <span className="h-8 w-8 rounded-full border-2 border-[#171511] bg-[#b87543]" />
                  <span className="h-8 w-8 rounded-full border-2 border-[#171511] bg-[#d5a45e]" />
                  <span className="h-8 w-8 rounded-full border-2 border-[#171511] bg-[#8c9b70]" />
                </div>
                <span className="text-[10px] uppercase tracking-wider text-white/55">
                  {audienceLabel}
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 sm:hidden">
              <div className="flex -space-x-2">
                <span className="h-6 w-6 rounded-full border-2 border-[#171511] bg-[#b87543]" />
                <span className="h-6 w-6 rounded-full border-2 border-[#171511] bg-[#d5a45e]" />
                <span className="h-6 w-6 rounded-full border-2 border-[#171511] bg-[#8c9b70]" />
              </div>
              <span className="text-[9px] uppercase tracking-wider text-white/50">
                {audienceLabel}
              </span>
            </div>
          </div>

          {/* Visual */}
          <div className="hero-visual absolute right-[-4%] top-[15%] z-0 w-[88%] max-w-[480px] lg:relative lg:right-auto lg:top-auto lg:z-auto lg:mx-auto lg:w-full lg:max-w-[650px]">
            <div className="relative aspect-[1/1.02]">
              <div className="absolute inset-[5%] overflow-hidden rounded-[50%_50%_50%_50%] border border-white/10">
                <img
                  className="hero-food-image h-full w-full object-cover"
                  src={image}
                  alt={imageAlt}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171511]/75 via-[#171511]/10 to-[#171511]/20 lg:from-[#171511]/65 lg:via-transparent lg:to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#171511]/45 via-transparent to-transparent lg:hidden" />
              </div>

              <div className="hero-orbit absolute inset-0 rounded-full border border-dashed border-[#d5a45e]/65" />

              {/* Top card */}
              <div className="hero-floating-card absolute right-[-1%] top-[12%] flex scale-[0.78] origin-right items-center gap-2 rounded-xl border border-white/10 bg-[#24211c]/90 p-2.5 shadow-2xl backdrop-blur-xl sm:scale-100 sm:gap-3 sm:p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d5a45e]/15 text-sm text-[#d5a45e] sm:h-10 sm:w-10 sm:text-base">
                  <FaStar />
                </div>
                <div>
                  <p className="text-[8px] uppercase tracking-wider text-white/45 sm:text-[10px]">
                    The experience
                  </p>
                  <p className="mt-1 whitespace-nowrap text-[11px] font-semibold sm:text-sm">
                    Made to enjoy
                  </p>
                </div>
              </div>

              {/* Bottom card */}
              <div className="hero-floating-card absolute bottom-[-30%] left-[-5%]  rounded-xl border border-white/10 bg-[#24211c]/90 p-3 shadow-2xl backdrop-blur-xl sm:block sm:p-5 sm:bottom-[14%]">
                <p className="text-[9px] uppercase tracking-[0.25em] text-[#d5a45e]">
                  Your food journey
                </p>
                <p className="mt-2 whitespace-nowrap text-base font-semibold tracking-tight sm:text-xl">
                  Explore. Taste. Repeat.
                </p>
                <div className="mt-3 h-[2px] w-full bg-white/10">
                  <div className="h-full w-2/3 bg-[#d5a45e]" />
                </div>
              </div>

              {/* Sticker */}
              <div className="hero-sticker absolute bottom-[-8%] right-[7%] h-20 w-20 items-center justify-center rounded-full bg-[#b87543] text-center text-[8px] font-bold uppercase leading-4 tracking-[0.15em] text-[#171511] shadow-xl sm:flex sm:h-28 sm:w-28 sm:text-[9px] sm:bottom-[4%]">
                <span className="block translate-y-4 sm:translate-y-0">
                  Made with
                  <br />
                  flavour
                  <br />& passion
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 sm:pt-6 lg:mt-16">
          <div className="flex items-center gap-3 text-[8px] uppercase tracking-[0.2em] text-white/35 sm:text-[9px] sm:tracking-[0.25em]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d5a45e]" />
            Find your flavour
          </div>

          <div className="flex items-center gap-3 text-[8px] uppercase tracking-[0.2em] text-white/35 sm:text-[9px] sm:tracking-[0.25em]">
            Scroll to explore
            <FaArrowDown className="animate-bounce text-[#d5a45e]" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
