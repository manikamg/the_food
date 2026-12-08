import { useLayoutEffect, useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { FiArrowLeft, FiClock, FiStar } from 'react-icons/fi'
import gsap from 'gsap'
import { counters } from '#/pages/Menu'
// import type { MenuItem } from '#/web/pages/Menu'

type MenuItemDetailProps = {
  slug: string
  itemSlug: string
}

const createSlug = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export default function MenuItemDetail({
  slug,
  itemSlug,
}: MenuItemDetailProps) {
  const heroImageRef = useRef<HTMLImageElement>(null)
  const heroShadowRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const counter = counters[slug]
  const matched = counter?.categories.flatMap((category) =>
    category.items
      .filter((item) => createSlug(item.name) === itemSlug)
      .map((item) => ({ item, category: category.name })),
  )[0]

  useLayoutEffect(() => {
    if (!matched || !heroImageRef.current) return

    const image = heroImageRef.current
    const shadow = heroShadowRef.current
    const content = contentRef.current

    const context = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      const isMobile = window.matchMedia('(max-width: 640px)').matches

      if (reduceMotion) {
        gsap.set(image, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotation: 0,
        })

        if (content) {
          gsap.set(content, { autoAlpha: 1, y: 0 })
        }

        return
      }

      const intro = gsap.timeline()

      // 1. Initial entrance bounce
      intro.fromTo(
        image,
        {
          autoAlpha: 0,
          y: isMobile ? 45 : 100,
          scale: isMobile ? 0.82 : 0.65,
          rotation: -5,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          rotation: 0,
          duration: isMobile ? 1.1 : 1.4,
          ease: 'bounce.out',
        },
      )

      // 2. Content entrance
      if (content) {
        intro.fromTo(
          content,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
          },
          '-=0.5',
        )
      }

      // 3. Normal floating animation after intro
      intro.to(
        image,
        {
          y: isMobile ? -7 : -13,
          rotation: isMobile ? 0 : 1.2,
          duration: isMobile ? 3.2 : 2.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        },
        '+=0.1',
      )

      // 4. Shadow animation (desktop only)
      if (shadow) {
        if (isMobile) {
          gsap.set(shadow, {
            scaleX: 0.9,
            autoAlpha: 0.5,
          })
        } else {
          intro.to(
            shadow,
            {
              scaleX: 0.78,
              autoAlpha: 0.48,
              duration: 2.5,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1,
            },
            '<',
          )
        }
      }
    })

    return () => context.revert()
  }, [slug, itemSlug, matched])

  if (!counter || !matched) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#090d0b] px-5 text-[#f4f7f5]">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-emerald-400">
            Item unavailable
          </p>
          <h1 className="mt-3 text-2xl font-extrabold">Dish not found</h1>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#E3B36F] px-5 py-3 text-sm font-bold text-[#17120b]"
          >
            <FiArrowLeft /> Go back
          </button>
        </div>
      </main>
    )
  }

  const { item, category } = matched
  const foodLabel = item.type === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_top,rgba(16,92,58,0.22),transparent_42%),#090d0b] pb-12 text-[#f4f7f5]">
      <div className="mx-auto max-w-[1100px] px-4 pb-10 pt-5 sm:px-6 sm:pt-8">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-[#E3B36F] transition-colors hover:bg-white/[0.08]"
          >
            <FiArrowLeft size={16} /> Back to menu
          </button>

          <span className="max-w-[48%] truncate text-right text-[11px] font-medium text-white/40">
            {counter.name}
          </span>
        </div>

        {/* Animated food hero */}
        <section className="relative mt-7 grid items-center gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-10">
          <div className="relative mx-auto flex min-h-[300px] w-full max-w-[470px] items-center justify-center sm:min-h-[430px]">
            <div className="absolute inset-[8%] rounded-full bg-emerald-500/[0.09] blur-[55px]" />
            <div className="absolute inset-[17%] rounded-full border border-white/[0.045]" />
            <div className="absolute inset-[24%] rounded-full border border-white/[0.035]" />

            <img
              ref={heroImageRef}
              src={item.image}
              alt={item.name}
              fetchPriority="high"
              decoding="async"
              className="relative z-10 h-[270px] w-[270px] rounded-full object-cover shadow-[0_24px_70px_rgba(0,0,0,0.48)] ring-1 ring-white/10 sm:h-[390px] sm:w-[390px]"
              style={{ opacity: 0 }}
            />

            <div
              ref={heroShadowRef}
              className="absolute bottom-[5%] h-5 w-[48%] rounded-[50%] bg-black/60 blur-xl"
            />
          </div>

          <div
            ref={contentRef}
            className="relative z-10 pb-2 sm:py-8"
            style={{ opacity: 0 }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] ${
                  item.type === 'veg'
                    ? 'border-green-500/30 bg-green-500/10 text-green-300'
                    : 'border-red-500/30 bg-red-500/10 text-red-300'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    item.type === 'veg' ? 'bg-green-400' : 'bg-red-400'
                  }`}
                />
                {foodLabel}
              </span>

              {item.popular && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E3B36F]/25 bg-[#E3B36F]/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#E3B36F]">
                  <FiStar size={11} /> Popular choice
                </span>
              )}
            </div>

            <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.25em] text-emerald-300/75">
              {category}
            </p>

            <h1 className="mt-2 text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
              {item.name}
            </h1>

            <p className="mt-4 max-w-[480px] text-sm leading-7 text-white/55 sm:text-base">
              {item.description}
            </p>

            <div className="mt-7 flex items-center gap-4 border-y border-white/[0.08] py-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
                  Price
                </p>
                <p className="mt-1 text-3xl font-extrabold text-emerald-300">
                  ₹{item.price}
                </p>
              </div>

              <span className="h-10 w-px bg-white/10" />

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
                  Prepared fresh
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-white/80">
                  <FiClock className="text-[#E3B36F]" /> Made to order
                </p>
              </div>
            </div>

            <p className="mt-5 text-xs leading-6 text-white/35">
              Freshly prepared by {counter.name}. Enjoy every bite.
            </p>
          </div>
        </section>

        <div className="mt-8 border-t border-white/[0.08] pt-5 text-center sm:mt-12">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/30">
            Crafted with flavour
          </p>
          <p className="mt-2 text-sm text-white/55">
            Explore more dishes from{' '}
            <span className="font-semibold text-[#E3B36F]">{counter.name}</span>
          </p>
        </div>
      </div>
    </main>
  )
}
