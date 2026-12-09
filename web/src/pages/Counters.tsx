import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { FaArrowUpRightFromSquare, FaStar } from 'react-icons/fa6'
import Hero from '#/components/Hero'
import {
  heroAnimation,
  cardScrollRevealedAnimation,
} from '#/animations/heroAnimation'

import { useAppDispatch, useAppSelector } from '#/hooks/redux'
import { fetchCounters } from '#/store/slices/countersSlice'
import { fetchHome } from '#/store/slices/homeSlice'

export default function Counters() {
  const dispatch = useAppDispatch()

  const { homeData, hLoading } = useAppSelector((state) => state.home)
  const { counters, loading, error } = useAppSelector((state) => state.counters)

  const pageRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const [visibleCount, setVisibleCount] = useState(8)
  const [isLoadingMore, setIsLoadingMore] = useState(false)

  const animatedCardsRef = useRef(new Set<HTMLElement>())
  const revealedCardsRef = useRef(new Set<HTMLElement>())

  // Fetch counters
  useEffect(() => {
    if (counters.length === 0 && !loading && !error) {
      dispatch(fetchHome())
      dispatch(fetchCounters())
    }
    if (localStorage.getItem('counter')) {
      localStorage.removeItem('counter')
    }

    console.log('image hi image ', homeData?.image)
  }, [dispatch, counters.length, loading, error, hLoading])

  // Visible counters
  const visibleCounters = counters.slice(0, visibleCount)

  // Load more counters
  const handleLoadMore = async () => {
    if (isLoadingMore) return

    setIsLoadingMore(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 450))

      setVisibleCount((current) => Math.min(current + 8, counters.length))
    } finally {
      setIsLoadingMore(false)
    }
  }

  // Hero and section animation
  useLayoutEffect(() => {
    heroAnimation(pageRef)
  }, [])

  // Counter cards scroll reveal
  useLayoutEffect(() => {
    cardScrollRevealedAnimation({
      gridRef,
      animatedCardsRef,
      revealedCardsRef,
      loading,
      counters,
    })
  }, [visibleCounters, loading, counters.length])

  // Cleanup
  useLayoutEffect(() => {
    return () => {
      animatedCardsRef.current.clear()
      revealedCardsRef.current.clear()
    }
  }, [])

  return (
    <main ref={pageRef} className="min-h-screen bg-[#171614] text-[#f5f0e8]">
      {/* Hero */}
      <Hero
        eyebrow={homeData?.eyebrow}
        titleTop={homeData?.title_top}
        titleHighlight={homeData?.title_center}
        titleBottom=""
        description="Explore the counters, discover incredible flavours, and find something worth coming back for. Your next favourite meal starts here."
        image={homeData?.image}
        imageAlt="A delicious spread of freshly prepared food"
        ctaLabel="Discover counters"
        ctaTargetId="counter-list"
      />

      {/* Counter Listing */}
      <section
        id="counter-list"
        className="px-3 pt-8 pb-20 min-[420px]:px-4 sm:pt-10 sm:pb-24 md:px-10 md:pb-32"
      >
        <div className="mx-auto max-w-[1500px]">
          {/* Heading */}
          <div className="counter-heading mb-10 flex flex-col justify-between gap-5 border-b border-white/10 pb-7 md:flex-row md:items-end">
            <div>
              <span className="mb-3 block text-[9px] font-bold uppercase tracking-[0.3em] text-[#e5ad62]">
                Explore the collection
              </span>

              <h2 className="text-4xl font-black tracking-[-0.06em] md:text-5xl">
                All counters
                <span className="ml-3 text-lg font-light text-[#9b9183]">
                  / {counters.length.toString().padStart(2, '0')}
                </span>
              </h2>
            </div>

            <p className="max-w-[300px] text-xs leading-6 text-[#b4aa9c] md:text-right">
              {homeData?.counter_head_description}
            </p>
          </div>

          {/* Loading */}
          {loading && counters.length === 0 && (
            <div className="flex min-h-[300px] items-center justify-center">
              <div className="flex flex-col items-center gap-4">
                <span className="h-9 w-9 animate-spin rounded-full border-2 border-[#e5ad62]/20 border-t-[#e5ad62]" />

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b4aa9c]">
                  Loading counters...
                </p>
              </div>
            </div>
          )}

          {/* Error */}
          {!loading && error && counters.length === 0 && (
            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
              <h3 className="text-2xl font-bold">Something went wrong</h3>

              <p className="mt-3 text-sm text-[#b4aa9c]">{error}</p>

              <button
                type="button"
                onClick={() => dispatch(fetchCounters())}
                className="mt-6 rounded-full border border-[#e5ad62]/40 px-7 py-3 text-[10px] font-bold uppercase tracking-widest text-[#e5ad62] transition-all duration-300 hover:bg-[#e5ad62] hover:text-[#191714]"
              >
                Try again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && counters.length === 0 && (
            <div className="flex min-h-[300px] items-center justify-center text-center">
              <div>
                <h3 className="text-2xl font-bold">No counters available</h3>

                <p className="mt-3 text-sm text-[#b4aa9c]">
                  Please check back later.
                </p>
              </div>
            </div>
          )}

          {/* Cards */}
          {counters.length > 0 && (
            <>
              <div
                ref={gridRef}
                className="grid grid-cols-2 gap-3 min-[420px]:gap-3.5 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
              >
                {visibleCounters.map((counter, index) => (
                  <Link
                    key={counter.id}
                    onClick={() =>
                      localStorage.setItem('counter', JSON.stringify(counter))
                    }
                    to="/counters/$counterSlug/menu"
                    params={{ counterSlug: counter.slug }}
                    className="listing-card group relative flex h-[190px] min-w-0 flex-col overflow-hidden rounded-[18px] border border-white/[0.09] bg-[#211f1c] text-[#f7f1e8] shadow-[0_6px_20px_rgba(0,0,0,0.28)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none min-[420px]:h-[198px] sm:h-[308px] sm:rounded-[22px] sm:hover:-translate-y-1 sm:hover:border-[#e5ad62]/45 sm:hover:shadow-[0_18px_38px_rgba(0,0,0,0.4)]"
                  >
                    {/* Image */}
                    <div className="relative h-[94px] shrink-0 overflow-hidden bg-[#302b25] min-[420px]:h-[100px] sm:h-[172px]">
                      <img
                        src={counter.image ?? ''}
                        alt={counter.name}
                        loading={index < 4 ? 'eager' : 'lazy'}
                        decoding="async"
                        fetchPriority={index < 2 ? 'high' : 'auto'}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none sm:group-hover:scale-[1.045]"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-black/20" />

                      {/* Tag */}
                      {counter.tag && (
                        <span className="absolute left-2.5 top-2.5 inline-flex max-w-[calc(100%-48px)] items-center gap-1.5 truncate rounded-full border border-white/25 bg-[#171614]/75 px-2.5 py-1.5 text-[7px] font-extrabold uppercase tracking-[0.11em] text-white shadow-sm backdrop-blur-md min-[420px]:text-[8px] sm:left-3 sm:top-3 sm:px-3 sm:text-[9px]">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{
                              backgroundColor: counter.accent ?? '#e5ad62',
                            }}
                          />

                          <span className="truncate">{counter.tag}</span>
                        </span>
                      )}

                      {/* Counter Number */}
                      <span className="absolute bottom-2 right-2 flex h-6 min-w-6 items-center justify-center rounded-full border border-white/30 bg-black/45 px-1.5 text-[8px] font-bold text-white backdrop-blur-md sm:bottom-3 sm:right-3 sm:h-8 sm:min-w-8 sm:text-[10px]">
                        {/* {String(index + 1).padStart(2, '0')} */}
                        {String(counter.display_order).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Information */}
                    <div className="flex min-h-0 flex-1 flex-col px-2.5 pb-2 pt-2 min-[420px]:px-3 sm:px-4 sm:pb-4 sm:pt-3">
                      {/* Category and Rating */}
                      <div className="flex min-w-0 items-center justify-between gap-1.5">
                        <span
                          className="min-w-0 truncate text-[6.5px] font-extrabold uppercase tracking-[0.10em] min-[420px]:text-[7px] sm:text-[8px] sm:tracking-[0.16em]"
                          style={{
                            color: counter.accent ?? '#e5ad62',
                          }}
                        >
                          {counter.category_label ?? counter.category}
                        </span>

                        {counter.rating != null && (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#393128] px-1.5 py-1 text-[8px] min-[420px]:text-[9px] sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-[10px]">
                            <FaStar className="text-[7px] text-[#e5ad62] sm:text-[9px]" />

                            <span className="font-bold text-[#fff8ed]">
                              {counter.rating}
                            </span>

                            <span className="hidden text-[#b8aa96] sm:inline">
                              ({counter.reviews ?? 0})
                            </span>
                          </span>
                        )}
                      </div>

                      {/* Name */}
                      <div className="mt-1.5 flex min-w-0 shrink-0 items-center justify-between gap-1.5 sm:mt-2">
                        <h3 className="min-w-0 shrink-0 truncate pb-1 text-[12px] font-extrabold leading-tight tracking-[-0.045em] min-[420px]:text-[13px] sm:pb-2 sm:text-[19px] sm:group-hover:text-[#e5ad62]">
                          {counter.name}
                        </h3>
                      </div>

                      {/* Footer Action */}
                      <div className="mt-auto flex min-w-0 items-center justify-between gap-2 border-t border-white/[0.10] pt-2 sm:pt-3">
                        <p className="hidden min-w-0 truncate text-[10px] leading-5 text-[#b4aa9c] sm:block">
                          {counter.description}
                        </p>

                        <span className="ml-auto inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#e5ad62]/35 bg-[#3a3025] px-2.5 py-1.5 text-[7px] font-extrabold uppercase tracking-[0.12em] text-[#f2bd75] transition-all duration-300 min-[420px]:text-[7.5px] sm:gap-2 sm:px-3.5 sm:py-2 sm:text-[9px] sm:group-hover:border-[#e5ad62] sm:group-hover:bg-[#e5ad62] sm:group-hover:text-[#191714]">
                          <span>View menu</span>

                          <FaArrowUpRightFromSquare className="text-[8px] sm:text-[10px]" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Load More */}
              <div className="mt-12 flex flex-col items-center gap-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9b9183]">
                  Showing {visibleCounters.length} of {counters.length} counters
                </p>

                {visibleCount < counters.length && (
                  <button
                    type="button"
                    onClick={handleLoadMore}
                    disabled={isLoadingMore}
                    aria-busy={isLoadingMore}
                    className="inline-flex min-w-[190px] items-center justify-center gap-3 rounded-full border border-white/15 px-8 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#f5f0e8] transition-colors duration-300 hover:border-[#e5ad62] hover:bg-[#e5ad62] hover:text-[#191714] disabled:cursor-wait disabled:opacity-70"
                  >
                    {isLoadingMore ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-r-transparent"
                        />
                        Loading...
                      </>
                    ) : (
                      'Load more counters'
                    )}
                  </button>
                )}
              </div>
            </>
          )}

          {/* Bottom Note */}
          <div className="mt-16 flex items-center gap-5">
            <span className="h-px flex-1 bg-white/10" />

            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#9b9183]">
              {homeData?.counter_footer_title}
            </span>

            <span className="h-px flex-1 bg-white/10" />
          </div>
        </div>
      </section>
    </main>
  )
}
