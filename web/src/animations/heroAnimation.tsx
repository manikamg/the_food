import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const heroAnimation = (ref: any) => {
  const page = ref.current

  if (!page) return

  const ctx = gsap.context(() => {
    gsap.fromTo(
      '.counter-heading',
      {
        y: 25,
        autoAlpha: 0,
      },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.counter-heading',
          start: 'top 90%',
          once: true,
        },
      },
    )
  }, page)

  return () => ctx.revert()
}


export const cardScrollRevealedAnimation = (
    {gridRef, animatedCardsRef, revealedCardsRef, loading, counters}: 
    {gridRef: any, animatedCardsRef: any, revealedCardsRef: any, loading: boolean, counters: any[]}) => {
    const grid = gridRef.current

    if (!grid || loading || counters.length === 0) return

    const cards = gsap.utils.toArray<HTMLElement>('.listing-card', grid)

    const newCards = cards.filter((card) => !animatedCardsRef.current.has(card))

    if (newCards.length === 0) return

    newCards.forEach((card) => animatedCardsRef.current.add(card))

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      newCards.forEach((card) => revealedCardsRef.current.add(card))

      gsap.set(newCards, {
        clearProps: 'opacity,visibility,transform',
      })

      return
    }

    const isMobile = window.matchMedia('(max-width: 767px)').matches

    gsap.set(newCards, {
      autoAlpha: 0,
      y: isMobile ? 18 : 24,
      force3D: true,
    })

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)

        if (!entering.length) return

        entering.forEach((card) => {
          observer.unobserve(card)
          revealedCardsRef.current.add(card)
        })

        gsap.to(entering, {
          autoAlpha: 1,
          y: 0,
          duration: isMobile ? 0.52 : 0.62,
          stagger: isMobile ? 0.075 : 0.1,
          ease: 'power2.out',
          overwrite: 'auto',
          force3D: true,
          onComplete: () => {
            gsap.set(entering, {
              clearProps: 'transform,opacity,visibility',
            })
          },
        })
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -4% 0px',
      },
    )

    newCards.forEach((card) => observer.observe(card))

    return () => {
      observer.disconnect()

      newCards.forEach((card) => {
        gsap.killTweensOf(card)

        if (!revealedCardsRef.current.has(card)) {
          animatedCardsRef.current.delete(card)

          gsap.set(card, {
            clearProps: 'opacity,visibility,transform',
          })
        }
      })
    }
}