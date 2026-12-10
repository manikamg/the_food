import { useEffect } from 'react'
import { Link } from '@tanstack/react-router'
import {
  FaArrowUpRightFromSquare,
  FaFacebookF,
  FaInstagram,
} from 'react-icons/fa6'
import { useAppDispatch, useAppSelector } from '#/hooks/redux'
import { fetchFooter } from '#/store/slices/footerSlice'

const footerLinks = {
  explore: [
    { label: 'Home', to: '/' },
    { label: 'All Counters', to: '/#counters' },
    { label: 'Food Categories', to: '/#food-categories' },
    { label: 'Popular Dishes', to: '/#popular-dishes' },
  ],
  information: [
    { label: 'About Us', to: '/#about' },
    { label: 'Contact', to: '/#contact' },
  ],
}

const Footer = () => {
  const dispatch = useAppDispatch()
  const { footerData } = useAppSelector((state) => state.footerReducer)

  useEffect(() => {
    dispatch(fetchFooter())
  }, [dispatch])

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#10100F] text-[#F5F0E6]">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#D5A45E]/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Main footer */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-10 lg:py-20">
          {/* Brand */}
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-block font-serif text-3xl font-semibold tracking-wide text-[#F5D29A]"
            >
              {footerData?.title} <span className="text-[#D5A45E]"></span>
            </Link>

            <p className="mt-5 text-sm leading-7 text-white/55">
              {footerData?.description}
            </p>

            <div className="mt-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D5A45E]">
                Good Food. Great Moments.
              </p>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-serif text-lg text-[#F5D29A]">Explore</h3>

            <ul className="mt-6 space-y-4">
              {footerLinks.explore.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-2 text-sm text-white/55 transition-colors duration-300 hover:text-[#D5A45E]"
                  >
                    {item.label}
                    <FaArrowUpRightFromSquare className="text-[9px] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="font-serif text-lg text-[#F5D29A]">Information</h3>

            <ul className="mt-6 space-y-4">
              {footerLinks.information.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-2 text-sm text-white/55 transition-colors duration-300 hover:text-[#D5A45E]"
                  >
                    {item.label}
                    <FaArrowUpRightFromSquare className="text-[9px] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-serif text-lg text-[#F5D29A]">
              Stay Connected
            </h3>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/55">
              Follow us and stay connected with everything happening at our food
              court.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={footerData?.insta_link}
                target="_blank"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/65 transition-all duration-300 hover:border-[#D5A45E] hover:bg-[#D5A45E] hover:text-[#10100F]"
              >
                <FaInstagram size={16} />
              </a>

              <a
                href={footerData?.fb_link}
                target="_blank"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/65 transition-all duration-300 hover:border-[#D5A45E] hover:bg-[#D5A45E] hover:text-[#10100F]"
              >
                <FaFacebookF size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {footerData?.copywrite}
          </p>

          <p className="text-xs tracking-wide text-white/40">
            GOOD FOOD. GREAT MOMENTS.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
