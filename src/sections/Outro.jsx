import { useGSAP } from "@gsap/react"
import gsap from "gsap"

const Outro = () => {
  useGSAP(() => {
    gsap.set('.final-message', { marginTop: '-100vh', opacity: 0 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.final-message',
        start: 'top 30%',
        end: 'top 10%',
        scrub: true,
      }
    })

    tl.to('.final-content', { opacity: 0, duration: 1, ease: 'power1.inOut' })
    tl.to('.final-message', { opacity: 1, duration: 1, ease: 'power1.inOut' })
  })

  return (
    <>
      <section className="final-message">
        <div className="h-full col-center gap-10">
          <img src="/images/logo.webp" alt="logo" className="md:w-72 w-52" />

          <div>
            <h3 className="gradient-title">
              Coming <br /> May 26th <br /> 2026
            </h3>
          </div>

          <div className="flex-center gap-10">
            <img src="/images/ps-logo.svg" className="md:w-32 w-20 platform-badge" alt="PlayStation" />
            <img src="/images/x-logo.svg" className="md:w-52 w-40 platform-badge" alt="Xbox" />
          </div>
        </div>
      </section>

      {/* ── Premium Footer ── */}
      <footer className="site-footer">
        <div className="footer-top">
          {/* Newsletter */}
          <div className="footer-newsletter">
            <h5>Stay Connected</h5>
            <div className="newsletter-input-wrapper">
              <input
                type="email"
                placeholder="Enter your email"
                aria-label="Email for newsletter"
              />
              <button type="button">Subscribe</button>
            </div>
          </div>

          {/* Social Icons */}
          <div className="footer-social">
            {/* X / Twitter */}
            <a href="#" aria-label="Follow on X">
              <svg viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* YouTube */}
            <a href="#" aria-label="Watch on YouTube">
              <svg viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12z" />
              </svg>
            </a>
            {/* Instagram */}
            <a href="#" aria-label="Follow on Instagram">
              <svg viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </a>
            {/* Rockstar Social Club */}
            <a href="#" aria-label="Rockstar Social Club">
              <svg viewBox="0 0 24 24">
                <path d="M5.971 4.021a10.15 10.15 0 0 0-3.457 3.602L6.6 9.095a6.2 6.2 0 0 1 2.148-2.304zm12.058 0l-2.777 2.77a6.2 6.2 0 0 1 2.148 2.304l4.086-1.472a10.15 10.15 0 0 0-3.457-3.602zM12 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm-10 6.2c0-1.095.179-2.147.505-3.132L6.6 10.34A6.2 6.2 0 0 0 5.8 12a6.2 6.2 0 0 0 .8 3.06l-4.095 1.472A10.15 10.15 0 0 1 2 12zm20 0c0 1.095-.179 2.147-.505 3.132l-4.095-1.472a6.2 6.2 0 0 0 .8-3.06 6.2 6.2 0 0 0-.8-3.06l4.095-1.472c.326.985.505 2.037.505 3.132zM5.971 19.979a10.15 10.15 0 0 0 3.457 3.602l2.777-2.77a6.2 6.2 0 0 1-2.148-2.304zm12.058 0l-4.086 1.472a6.2 6.2 0 0 1-2.148 2.304l2.777 2.77a10.15 10.15 0 0 0 3.457-3.602z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          {/* Legal */}
          <div className="footer-legal">
            <p>© 2026 Rockstar Games, Inc. Grand Theft Auto, GTA, and the Rockstar Games logo are trademarks of Take-Two Interactive Software, Inc. All rights reserved.</p>
          </div>

          {/* ESRB */}
          <div className="esrb-badge">
            <div className="esrb-box">M<br />17+</div>
            <div className="esrb-text">
              Mature 17+<br />
              Blood and Gore<br />
              Intense Violence<br />
              Strong Language
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Outro