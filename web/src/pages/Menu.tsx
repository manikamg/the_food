//

import { useEffect, useState } from 'react'
import { Link, useParams } from '@tanstack/react-router'
import { FiArrowLeft, FiSearch } from 'react-icons/fi'

import { useAppDispatch, useAppSelector } from '#/hooks/redux'
import { fetchCounters } from '#/store/slices/countersSlice'
import { fetchMenuItems } from '#/store/slices/menuItemsSlice'

function formatPrice(price: string | number) {
  return Number(price).toLocaleString('en-IN', {
    maximumFractionDigits: 0,
  })
}

export default function CounterMenu() {
  const dispatch = useAppDispatch()

  const { slug } = useParams({from: '/counters/menu/$slug/'})

  const { counters, loading: counterLoading, error: counterError } = useAppSelector((state) => state.counters)

  const { menuItems, loading: menuLoading, error: menuError } = useAppSelector((state) => state.menuItems)

  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const counter = counters.find((item) => item.slug === slug)

  // Fetch counters
  useEffect(() => {
    if (!counters.length && !counterLoading && !counterError) {
      dispatch(fetchCounters())
    }
  }, [dispatch, counters.length, counterLoading, counterError])

  // Fetch counter menu
  useEffect(() => {
    if (counter?.id) {
      setSearch('')
      setActiveCategory('All')
      dispatch(fetchMenuItems(counter.id))
    }
  }, [dispatch, counter?.id])

  // Group menu items by category
  const categories = menuItems
    .reduce<
      {
        name: string
        image: string | null
        displayOrder: number
        items: typeof menuItems
      }[]
    >((result, item) => {
      const name = item.category?.name || 'Other'

      let category = result.find((category) => category.name === name)

      if (!category) {
        category = {
          name,
          image: item.category?.image ?? null,
          displayOrder: item.category?.display_order ?? 999,
          items: [],
        }

        result.push(category)
      }

      category.items.push(item)

      return result
    }, [])
    .sort((a, b) => a.displayOrder - b.displayOrder)

  // Search and category filter
  const filteredCategories = categories
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => {
        const matchesSearch = `${item.name} ${item.description ?? ''}`
          .toLowerCase()
          .includes(search.trim().toLowerCase())

        const matchesCategory =
          activeCategory === 'All' || category.name === activeCategory

        return matchesSearch && matchesCategory
      }),
    }))
    .filter((category) => category.items.length > 0)

  const totalVisibleItems = filteredCategories.reduce(
    (total, category) => total + category.items.length,
    0,
  )

  const clearFilters = () => {
    setSearch('')
    setActiveCategory('All')
  }

  // Loading counters
  if (counterLoading && !counters.length) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#090D0B] text-sm text-[#FEEDCB]">
        Loading counters...
      </div>
    )
  }

  // Counter error
  if (counterError && !counters.length) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-[#090D0B] text-center">
        <p className="text-sm text-red-400">{counterError}</p>

        <button
          type="button"
          onClick={() => dispatch(fetchCounters())}
          className="rounded-full bg-[#FE8601] px-5 py-2 text-xs font-bold text-[#090D0B]"
        >
          Retry
        </button>
      </div>
    )
  }

  // Counter not found
  if (!counter) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-[#090D0B] text-center text-[#FEEDCB]">
        <p className="text-base font-bold">Counter not found</p>

        <Link to="/" className="text-sm text-[#FE8601]">
          Back to counters
        </Link>
      </div>
    )
  }

  // Loading menu
  if (menuLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#090D0B] text-sm text-[#FEEDCB]">
        Loading {counter.name} menu...
      </div>
    )
  }

  // Menu error
  if (menuError) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 bg-[#090D0B] text-center">
        <p className="text-sm text-red-400">{menuError}</p>

        <button
          type="button"
          onClick={() => dispatch(fetchMenuItems(counter.id))}
          className="rounded-full bg-[#FE8601] px-5 py-2 text-xs font-bold text-[#090D0B]"
        >
          Retry
        </button>
      </div>
    )
  }

  const counterCategory = counter.category_label || counter.category
  const counterCuisine = counter.cuisine

  return (
    <main
      className="relative min-h-screen overflow-x-clip pb-10 text-[#FEEDCB]"
      style={{
        background:
          'radial-gradient(ellipse at top, rgba(254,134,1,0.10), transparent 38%), #090D0B',
      }}
    >
      {/* Search and Category Navigation */}
      <header className="sticky top-20 z-40 border-b border-white/[0.08] bg-[#090D0B]/95 shadow-[0_8px_24px_rgba(0,0,0,0.28)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1200px] items-center gap-2 px-3 pb-3 pt-3 sm:px-5">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-1 pr-2 text-[13px] text-[#FE8601]"
          >
            <FiArrowLeft size={15} />
            Back
          </Link>

          <label className="flex min-w-0 flex-1 items-center gap-3 rounded-full border border-white/[0.08] bg-[#1C1C1C] px-4 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.28)]">
            <FiSearch className="shrink-0 text-[#FE8601]" size={21} />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={`Search ${counter.name} menu`}
              aria-label="Search menu"
              className="min-w-0 flex-1 bg-transparent text-[14px] text-[#FEEDCB] outline-none placeholder:text-[#A69A87]/60"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="shrink-0 text-xs font-semibold text-[#FE8601]"
              >
                Clear
              </button>
            )}
          </label>
        </div>

        {/* Categories */}
        <nav
          aria-label="Menu categories"
          className="mx-auto flex max-w-[1200px] gap-2 overflow-x-auto px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-3 sm:px-5"
        >
          <button
            type="button"
            onClick={() => setActiveCategory('All')}
            className={`relative flex min-w-[76px] shrink-0 cursor-pointer flex-col items-center gap-2 px-2 pb-3 pt-2 text-center ${
              activeCategory === 'All' ? 'text-[#FE8601]' : 'text-[#A69A87]'
            }`}
          >
            <span
              className={`flex h-10 w-10 items-center justify-center overflow-hidden rounded-[14px] border bg-black ${
                activeCategory === 'All'
                  ? 'border-[#FE8601] shadow-[0_0_20px_rgba(254,134,1,0.13)]'
                  : 'border-white/[0.08] shadow-[0_8px_24px_rgba(0,0,0,0.28)]'
              }`}
            >
              <span className="text-[23px]">🧺</span>
            </span>

            <span className="max-w-[100px] whitespace-nowrap text-[11px] font-bold">
              All
            </span>

            {activeCategory === 'All' && (
              <span className="absolute bottom-0 left-1 right-1 h-[4px] rounded-t-full bg-[#FE8601]" />
            )}
          </button>

          {categories.map((category) => {
            const active = activeCategory === category.name

            return (
              <button
                key={category.name}
                type="button"
                onClick={() => setActiveCategory(category.name)}
                className={`relative flex min-w-[76px] shrink-0 cursor-pointer flex-col items-center gap-2 px-2 pb-3 pt-2 text-center ${
                  active ? 'text-[#FE8601]' : 'text-[#A69A87]'
                }`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center overflow-hidden rounded-[14px] border bg-black ${
                    active
                      ? 'border-[#FE8601] shadow-[0_0_20px_rgba(254,134,1,0.13)]'
                      : 'border-white/[0.08] shadow-[0_8px_24px_rgba(0,0,0,0.28)]'
                  }`}
                >
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain p-1"
                    />
                  ) : (
                    <span className="text-[23px]">🍽️</span>
                  )}
                </span>

                <span className="max-w-[110px] whitespace-nowrap text-[11px] font-semibold">
                  {category.name}
                </span>

                {active && (
                  <span className="absolute bottom-0 left-1 right-1 h-[4px] rounded-t-full bg-[#FE8601]" />
                )}
              </button>
            )
          })}
        </nav>
      </header>

      {/* Menu Content */}
      <div className="mx-auto max-w-[1200px] px-3 pb-10 pt-4 sm:px-5 sm:pt-6">
        <div className="mb-4">
          <h1 className="text-[19px] font-extrabold leading-tight tracking-tight text-[#FEEDCB] sm:text-2xl">
            {counter.name}
          </h1>

          <p className="mt-1 text-[11px] text-[#A69A87] sm:text-sm">
            {counterCategory}
            {counterCategory && counterCuisine && (
              <span className="mx-1">•</span>
            )}
            {counterCuisine}
            {(counterCategory || counterCuisine) && (
              <span className="mx-1">•</span>
            )}
            {menuItems.length} items
          </p>
        </div>

        {menuItems.length > 0 ? (
          totalVisibleItems > 0 ? (
            <div className="space-y-7 sm:space-y-9">
              {filteredCategories.map((category) => (
                <section key={category.name}>
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="text-[17px] font-extrabold tracking-tight text-[#FEEDCB] sm:text-xl">
                      {category.name}
                    </h2>

                    <span className="text-[10px] font-medium text-[#A69A87] sm:text-xs">
                      {category.items.length} items
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-x-2.5 gap-y-5 sm:grid-cols-5 sm:gap-x-4 sm:gap-y-6 lg:grid-cols-6">
                    {category.items.map((item) => (
                      <article key={item.id} className="min-w-0 text-center">
                        <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#1C1C1C] shadow-[0_8px_24px_rgba(0,0,0,0.28)]">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-4xl">
                              🍽️
                            </div>
                          )}

                          {item.is_popular && (
                            <span className="absolute left-1 top-1 rounded-full bg-[#FE8601] px-1.5 py-0.5 text-[7px] font-bold leading-none text-[#090D0B] sm:text-[9px]">
                              POPULAR
                            </span>
                          )}

                          {item.type === 'veg' && (
                            <span className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-sm border border-green-500 bg-white">
                              <span className="h-2 w-2 rounded-full bg-green-600" />
                            </span>
                          )}

                          {item.type === 'non-veg' && (
                            <span className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-sm border border-red-500 bg-white">
                              <span className="h-2 w-2 rounded-full bg-red-600" />
                            </span>
                          )}
                        </div>

                        <h3 className="mt-1.5 line-clamp-2 min-h-[30px] text-[11px] font-medium leading-[1.3] text-[#FEEDCB]/90 sm:mt-2 sm:text-sm">
                          {item.name}
                        </h3>

                        <div className="mt-0.5 flex items-center justify-center gap-1.5">
                          <span className="text-[11px] font-extrabold text-[#FE8601] sm:text-sm">
                            ₹{formatPrice(item.price)}
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <FiSearch size={28} className="mx-auto text-[#A69A87]" />

              <p className="mt-3 text-base font-bold text-[#FEEDCB]">
                No items found
              </p>

              <p className="mt-1 text-xs text-[#A69A87]">
                Try another search or category.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 rounded-full bg-[#FE8601] px-5 py-2.5 text-xs font-bold text-[#090D0B] shadow-[0_8px_24px_rgba(0,0,0,0.28)]"
              >
                Clear filters
              </button>
            </div>
          )
        ) : (
          <div className="py-16 text-center">
            <p className="text-base font-bold text-[#FEEDCB]">
              No menu items available
            </p>

            <p className="mt-1 text-xs text-[#A69A87]">
              Please check back later.
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
