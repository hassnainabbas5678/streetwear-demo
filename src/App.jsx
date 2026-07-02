import { lazy, Suspense, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {
  FiArrowUpRight,
  FiInstagram,
  FiMinus,
  FiPlus,
  FiSearch,
  FiShoppingBag,
} from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

const CampaignSections = lazy(() => Promise.resolve({ default: CampaignBody }))

const navItems = ['Home', 'Shop', 'Collections', 'Lookbook', 'About', 'Journal', 'Contact']

const products = [
  {
    name: 'Heavyweight Field Coat',
    code: 'OF-01',
    price: '$480',
    palette: 'charcoal / copper',
    image:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1400&q=80',
  },
  {
    name: 'Washed Heavyweight Hoodie',
    code: 'WR-14',
    price: '$260',
    palette: 'olive / smoke',
    image:
      'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=82',
  },
  {
    name: 'Utility Cargo Pant',
    code: 'CD-07',
    price: '$310',
    palette: 'sand / dark plum',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=82',
  },
]

const gallery = [
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=700&q=80',
]

function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.18,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
    })

    const raf = (time) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    const rafId = requestAnimationFrame(raf)
    lenis.on('scroll', ScrollTrigger.update)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])
}

function useGsapReveals() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .from('.nav-piece', { y: -24, autoAlpha: 0, stagger: 0.055, duration: 1 })
        .from('.hero-word', { yPercent: 105, duration: 1.2, stagger: 0.08 }, '-=0.55')
        .from('.hero-media', { clipPath: 'inset(44% 18% 44% 18%)', scale: 1.08, duration: 1.25 }, '-=1')
        .from('.hero-detail', { y: 32, autoAlpha: 0, stagger: 0.08, duration: 0.8 }, '-=0.85')

      gsap.utils.toArray('.reveal').forEach((item) => {
        gsap.to(item, {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 86%',
            once: true,
          },
        })
      })

      gsap.utils.toArray('[data-parallax]').forEach((item) => {
        gsap.to(item, {
          yPercent: Number(item.dataset.parallax),
          ease: 'none',
          scrollTrigger: {
            trigger: item.closest('section') || item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })

    })

    return () => ctx.revert()
  }, [])
}

function useCampaignMotion() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.campaign-body .reveal').forEach((item) => {
        gsap.to(item, {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 86%',
            once: true,
          },
        })
      })

      gsap.utils.toArray('.campaign-body [data-parallax]').forEach((item) => {
        gsap.to(item, {
          yPercent: Number(item.dataset.parallax),
          ease: 'none',
          scrollTrigger: {
            trigger: item.closest('section') || item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })

      gsap.to('.pin-strip', {
        xPercent: -35,
        ease: 'none',
        scrollTrigger: {
          trigger: '.showcase-pin',
          start: 'top top',
          end: '+=1200',
          scrub: true,
          pin: true,
        },
      })
    })

    ScrollTrigger.refresh()

    return () => ctx.revert()
  }, [])
}

function CustomCursor() {
  const shell = useRef(null)
  const core = useRef(null)
  const label = useRef(null)
  const pos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const smooth = useRef({ x: pos.current.x, y: pos.current.y })

  useEffect(() => {
    let frame
    let last = performance.now()

    const move = (event) => {
      pos.current.x = event.clientX
      pos.current.y = event.clientY
    }

    const tick = (now) => {
      const dt = Math.min(32, now - last)
      last = now
      const ease = 1 - Math.pow(0.001, dt / 1000)
      smooth.current.x += (pos.current.x - smooth.current.x) * ease
      smooth.current.y += (pos.current.y - smooth.current.y) * ease

      shell.current?.style.setProperty(
        'transform',
        `translate3d(${smooth.current.x - 27}px, ${smooth.current.y - 27}px, 0)`,
      )
      core.current?.style.setProperty(
        'transform',
        `translate3d(${pos.current.x - 3.5}px, ${pos.current.y - 3.5}px, 0)`,
      )
      label.current?.style.setProperty(
        'transform',
        `translate3d(${pos.current.x + 18}px, ${pos.current.y + 18}px, 0)`,
      )
      frame = requestAnimationFrame(tick)
    }

    const enter = (event) => {
      const text = event.currentTarget.getAttribute('data-cursor') || 'View'
      label.current.textContent = text
      label.current.classList.add('is-visible')
      shell.current.style.width = '82px'
      shell.current.style.height = '82px'
    }

    const leave = () => {
      label.current.classList.remove('is-visible')
      shell.current.style.width = '54px'
      shell.current.style.height = '54px'
    }

    window.addEventListener('pointermove', move, { passive: true })
    document.querySelectorAll('[data-cursor]').forEach((item) => {
      item.addEventListener('pointerenter', enter)
      item.addEventListener('pointerleave', leave)
    })
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.querySelectorAll('[data-cursor]').forEach((item) => {
        item.removeEventListener('pointerenter', enter)
        item.removeEventListener('pointerleave', leave)
      })
    }
  }, [])

  return (
    <>
      <div ref={shell} className="cursor-shell" />
      <div ref={core} className="cursor-core" />
      <div ref={label} className="cursor-label" />
    </>
  )
}

function MagneticButton({ children, className = '', icon = true }) {
  const ref = useRef(null)

  const handleMove = (event) => {
    const bounds = ref.current.getBoundingClientRect()
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.22
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.22
    ref.current.style.setProperty('--mx', `${x}px`)
    ref.current.style.setProperty('--my', `${y}px`)
  }

  const reset = () => {
    ref.current.style.setProperty('--mx', '0px')
    ref.current.style.setProperty('--my', '0px')
  }

  return (
    <button
      ref={ref}
      type="button"
      data-cursor="Hold"
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={`magnetic group relative inline-flex items-center gap-3 overflow-hidden rounded-none border border-[rgba(26,23,18,0.28)] px-6 py-4 text-xs uppercase tracking-[0.24em] text-[#1a1712] ${className}`}
    >
      <span className="absolute inset-0 origin-left scale-x-0 bg-[#1a1712] transition-transform duration-500 ease-out group-hover:scale-x-100" />
      <span className="relative z-10 transition-colors duration-300 group-hover:text-[#efe7d6]">{children}</span>
      {icon && <FiArrowUpRight className="relative z-10 transition-colors duration-300 group-hover:text-[#efe7d6]" />}
    </button>
  )
}

function Navigation() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 md:px-8">
      <nav className="grid grid-cols-[1fr_auto_1fr] items-start gap-3 text-[0.66rem] uppercase tracking-[0.22em] text-[#efe7d6] mix-blend-difference">
        <div className="nav-piece flex flex-col gap-2">
          <button type="button" data-cursor="Index" className="line-link w-fit">
            FLYBOY CLOTHIING
          </button>
          <span className="hidden text-[#b59757] md:block">Independent Streetwear Label</span>
        </div>
        <div className="nav-piece hidden gap-3 rounded-full border border-current/35 px-4 py-3 backdrop-blur-[2px] md:flex">
          {navItems.slice(0, 4).map((item) => (
            <button key={item} type="button" data-cursor="Stay" className="line-link">
              {item}
            </button>
          ))}
        </div>
        <div className="nav-piece flex items-center justify-end gap-3">
          <div className="hidden gap-3 lg:flex">
            {navItems.slice(4).map((item) => (
              <button key={item} type="button" data-cursor="Stay" className="line-link">
                {item}
              </button>
            ))}
          </div>
          <button type="button" aria-label="Search" data-cursor="Search" className="p-2">
            <FiSearch />
          </button>
          <button type="button" aria-label="Cart" data-cursor="Cart" className="p-2">
            <FiShoppingBag />
          </button>
        </div>
      </nav>
    </header>
  )
}

function Hero() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 0.22], [0, -150])
  const scale = useTransform(scrollYProgress, [0, 0.22], [1, 1.08])

  return (
    <section className="relative min-h-[104svh] overflow-hidden bg-[#201b17] text-[#efe7d6]">
      <motion.div style={{ y, scale }} className="absolute inset-0 will-change-transform">
        <img
          className="hero-media h-full w-full object-cover opacity-74"
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1800&q=82"
          alt="Editorial streetwear campaign in warm evening light"
          loading="eager"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(32,27,23,0.78),rgba(32,27,23,0.06)_52%,rgba(51,34,48,0.72))]" />
      </motion.div>
      <div className="relative z-10 grid min-h-[104svh] grid-rows-[1fr_auto] px-5 pb-7 pt-28 md:px-10 md:pb-10">
        <div className="grid grid-cols-12 items-center gap-4">
          <div className="col-span-12 md:col-span-8">
            <p className="hero-detail mb-4 max-w-sm text-xs uppercase tracking-[0.28em] text-[#b59757]">
              Drop 04 / waxed canvas / numbered edition
            </p>
            <h1 className="hero-title font-serif-display max-w-[11ch] overflow-hidden">
              <span className="hero-word block">After</span>
              <span className="hero-word block pl-[0.7em] italic">Hours</span>
              <span className="hero-word block">Uniform</span>
            </h1>
          </div>
          <div className="hero-detail col-span-8 col-start-5 hidden self-end md:block lg:col-span-3 lg:col-start-10">
            <div className="border-l border-[#efe7d6]/35 pl-5">
              <p className="text-sm leading-relaxed text-[#efe7d6]/76">
                Waxed canvas, dense fleece, and hardwear built for the hours after closing.
              </p>
            </div>
          </div>
        </div>
        <div className="hero-detail flex flex-wrap items-end justify-between gap-6">
          <MagneticButton className="border-[#efe7d6]/40 text-[#efe7d6]">View The Drop</MagneticButton>
          <div className="flex gap-8 text-[0.65rem] uppercase tracking-[0.24em] text-[#efe7d6]/72">
            <span>Campaign 27.7</span>
            <span>Seoul / Lahore / London</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Manifesto() {
  return (
    <section className="relative overflow-hidden bg-[#efe7d6] px-5 py-24 text-[#1a1712] md:px-10 md:py-36">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-5">
        <p className="reveal col-span-12 text-xs uppercase tracking-[0.24em] text-[#a45d3a] md:col-span-2">
          The Label
        </p>
        <h2 className="reveal font-serif-display col-span-12 text-[clamp(3rem,8vw,8.8rem)] leading-[0.86] md:col-span-8">
          Cut for the city. Built to be worn hard.
        </h2>
        <div className="reveal col-span-12 flex flex-col gap-8 md:col-span-2 md:pt-12">
          <p className="text-sm leading-relaxed text-[#5c554c]">
            FLYBOY CLOTHIING makes streetwear with weight, utility, and a clean line.
            Nothing is added without purpose.
          </p>
          <MagneticButton>About The Label</MagneticButton>
        </div>
      </div>
      <div className="ticker mt-20 flex w-max gap-8 text-[12vw] font-semibold uppercase leading-none text-[#1a1712]/[0.06]">
        {Array.from({ length: 6 }, (_, index) => (
          <span key={index}>Built Without Noise</span>
        ))}
      </div>
    </section>
  )
}

function FeaturedCollection() {
  return (
    <section className="bg-[#3f4731] px-5 py-24 text-[#efe7d6] md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid grid-cols-12 gap-5">
          <h2 className="reveal font-serif-display col-span-12 text-[clamp(2.8rem,7vw,7rem)] leading-[0.9] md:col-span-7">
            Outerwear for late exits.
          </h2>
          <p className="reveal col-span-12 max-w-md self-end text-sm leading-relaxed text-[#efe7d6]/72 md:col-span-4 md:col-start-9">
            Three pieces. Matte finishes, concealed closures, and enough room to move.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.code} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductCard({ product }) {
  const ref = useRef(null)

  const move = (event) => {
    const bounds = ref.current.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    ref.current.style.setProperty('--ry', `${x * 7}deg`)
    ref.current.style.setProperty('--rx', `${y * -7}deg`)
  }

  const reset = () => {
    ref.current.style.setProperty('--ry', '0deg')
    ref.current.style.setProperty('--rx', '0deg')
  }

  return (
    <article
      ref={ref}
      data-cursor={product.price}
      onPointerMove={move}
      onPointerLeave={reset}
      className="reveal product-tilt group relative min-h-[540px] overflow-hidden bg-[#2d3028]"
    >
      <img
        className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-95"
        src={product.image}
        alt={product.name}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.06),rgba(0,0,0,0.72))]" />
      <div className="relative z-10 flex h-full flex-col justify-between p-5">
        <div className="flex justify-between text-xs uppercase tracking-[0.22em] text-[#efe7d6]/76">
          <span>{product.code}</span>
          <span>{product.palette}</span>
        </div>
        <div>
          <h3 className="font-serif-display text-4xl leading-none">{product.name}</h3>
          <div className="mt-5 flex items-center justify-between border-t border-[#efe7d6]/28 pt-4">
            <span className="text-sm text-[#efe7d6]/70">Limited release</span>
            <button type="button" aria-label={`Add ${product.name}`} className="grid h-11 w-11 place-items-center border border-[#efe7d6]/40">
              <FiPlus />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

function CampaignBody() {
  useCampaignMotion()

  return (
    <div className="campaign-body">
      <EditorialCampaign />
      <Showcase />
      <FabricPhilosophy />
      <Lookbook />
      <SocialProof />
      <NewsletterFooter />
    </div>
  )
}

function EditorialCampaign() {
  return (
    <section className="relative overflow-hidden bg-[#332230] px-5 py-24 text-[#efe7d6] md:px-10 md:py-36">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-5">
        <div className="reveal col-span-12 md:col-span-5">
          <img
            data-parallax="-12"
            className="clip-slant h-[72vh] min-h-[520px] w-full object-cover"
            src="https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1100&q=82"
            alt="Editorial model wearing layered streetwear"
            loading="lazy"
          />
        </div>
        <div className="col-span-12 flex flex-col justify-center md:col-span-6 md:col-start-7">
          <p className="reveal mb-6 text-xs uppercase tracking-[0.26em] text-[#b59757]">Campaign 04</p>
          <h2 className="reveal font-serif-display text-[clamp(3rem,7vw,7.5rem)] leading-[0.88]">
            City, after closing.
          </h2>
          <div className="reveal mt-10 grid gap-5 text-sm leading-relaxed text-[#efe7d6]/70 md:grid-cols-2">
            <p>Shot between the last train and first light.</p>
            <p>Layered shapes, hard surfaces, no staging.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Showcase() {
  return (
    <section className="showcase-pin relative h-screen overflow-hidden bg-[#1a1712] text-[#efe7d6]">
      <div className="absolute left-5 top-24 z-10 max-w-sm md:left-10">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#b59757]">The Series</p>
        <h2 className="font-serif-display text-5xl leading-none md:text-7xl">One silhouette. Four angles.</h2>
      </div>
      <div className="pin-strip flex h-full w-[230vw] items-center gap-5 pl-[42vw] will-change-transform">
        {gallery.concat(gallery).map((image, index) => (
          <div key={`${image}-${index}`} className="relative h-[62vh] w-[30vw] min-w-[260px] overflow-hidden">
            <img className="h-full w-full object-cover" src={image} alt="Campaign moodboard frame" loading="lazy" />
            <span className="absolute bottom-4 left-4 text-xs uppercase tracking-[0.22em]">Frame 0{(index % 4) + 1}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function FabricPhilosophy() {
  const section = useRef(null)

  const move = (event) => {
    const bounds = section.current.getBoundingClientRect()
    section.current.style.setProperty('--sx', `${((event.clientX - bounds.left) / bounds.width) * 100}%`)
    section.current.style.setProperty('--sy', `${((event.clientY - bounds.top) / bounds.height) * 100}%`)
  }

  return (
    <section ref={section} onPointerMove={move} className="spotlight px-5 py-24 text-[#efe7d6] md:px-10 md:py-36">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-5">
        <h2 className="reveal font-serif-display col-span-12 text-[clamp(3rem,8vw,8rem)] leading-[0.9] md:col-span-7">
          Fabric made for weather.
        </h2>
        <div className="reveal col-span-12 grid gap-3 md:col-span-4 md:col-start-9">
          {['Waxed cotton shell', 'Garment-dyed fleece', 'Smoked nickel hardware', 'Deadstock satin lining'].map((item) => (
            <div key={item} className="flex items-center justify-between border-b border-[#efe7d6]/24 py-5 text-sm uppercase tracking-[0.18em]">
              <span>{item}</span>
              <FiMinus />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Lookbook() {
  return (
    <section className="overflow-hidden bg-[#d8cbb7] px-5 py-24 text-[#1a1712] md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-5">
        <div className="reveal col-span-12 md:col-span-4">
          <p className="mb-5 text-xs uppercase tracking-[0.24em] text-[#a45d3a]">Lookbook 04</p>
          <h2 className="font-serif-display text-6xl leading-none">Outside the line.</h2>
        </div>
        <div className="col-span-12 grid gap-5 md:col-span-8 md:grid-cols-2">
          {gallery.slice(0, 2).map((image, index) => (
            <div key={image} className="reveal image-mask relative min-h-[520px] overflow-hidden bg-[#1a1712]">
              <img data-parallax={index ? '-10' : '-18'} className="h-[115%] w-full object-cover" src={image} alt="Lookbook composition" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SocialProof() {
  return (
    <section className="bg-[#efe7d6] px-5 py-24 text-[#1a1712] md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-5">
        <blockquote className="reveal font-serif-display col-span-12 text-[clamp(2.6rem,6vw,6.8rem)] leading-[0.94] md:col-span-9">
          "The fit is precise. The attitude is not."
        </blockquote>
        <div className="reveal col-span-12 flex flex-col justify-end gap-8 md:col-span-3">
          <p className="text-sm uppercase tracking-[0.22em] text-[#a45d3a]">Field Note</p>
          <p className="text-sm leading-relaxed text-[#5c554c]">
            Designed in small runs. Worn often. Each piece is cut to hold its shape and age with use.
          </p>
        </div>
      </div>
    </section>
  )
}

function NewsletterFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#1a1712] px-5 pb-8 pt-24 text-[#efe7d6] md:px-10 md:pt-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-12 gap-5">
          <h2 className="font-serif-display col-span-12 text-[clamp(4rem,13vw,14rem)] leading-[0.78] md:col-span-9">
            Stay close.
          </h2>
          <form className="col-span-12 self-end md:col-span-3" onSubmit={(event) => event.preventDefault()}>
            <label className="mb-4 block text-xs uppercase tracking-[0.24em] text-[#b59757]" htmlFor="email">
              Mailing list
            </label>
            <div className="flex border-b border-[#efe7d6]/36">
              <input
                id="email"
                type="email"
                placeholder="email address"
                className="min-w-0 flex-1 bg-transparent py-4 text-sm text-[#efe7d6] outline-none placeholder:text-[#efe7d6]/42"
              />
              <button type="submit" aria-label="Join newsletter" className="px-3">
                <FiArrowUpRight />
              </button>
            </div>
          </form>
        </div>
        <div className="mt-20 flex flex-wrap items-end justify-between gap-8 border-t border-[#efe7d6]/18 pt-8 text-xs uppercase tracking-[0.22em] text-[#efe7d6]/58">
          <div className="flex gap-5">
            <FiInstagram />
            <span>FLYBOY CLOTHIING</span>
          </div>
          <span>2026 / FLYBOY CLOTHIING</span>
        </div>
      </div>
    </footer>
  )
}

function App() {
  useLenis()
  useGsapReveals()

  return (
    <main className="grain overflow-hidden">
      <CustomCursor />
      <Navigation />
      <Hero />
      <Manifesto />
      <FeaturedCollection />
      <Suspense fallback={<div className="bg-[#332230] py-24 text-center text-[#efe7d6]">Loading lookbook...</div>}>
        <CampaignSections />
      </Suspense>
    </main>
  )
}

export default App
