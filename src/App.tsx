import { useState, useEffect, useRef } from 'react'
import { Copy, Check, ExternalLink } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Lenis from '@studio-freight/lenis'
import './index.css'

const TOKEN = {
  name: 'OBSESSION',
  symbol: '$OBSESSION',
  address: 'Df4wPD9X6sTuckt7ZZCeNv66svRLmh3r8h5gyhiBpump',
  buyUrl: 'https://pump.fun/Df4wPD9X6sTuckt7ZZCeNv66svRLmh3r8h5gyhiBpump',
  chartUrl: 'https://dexscreener.com/solana/Df4wPD9X6sTuckt7ZZCeNv66svRLmh3r8h5gyhiBpump',
  xUrl: 'https://x.com/i/communities/2035431852865937748'
}

function useMarketCap(address: string) {
  const [marketCap, setMarketCap] = useState<string>('---')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMarketCap = async () => {
      try {
        const res = await fetch(`https://frontend-api.pump.fun/coins/${address}`)
        if (res.ok) {
          const data = await res.json()
          if (data?.usd_market_cap) {
            const mc = data.usd_market_cap
            if (mc >= 1e6) setMarketCap(`$${(mc / 1e6).toFixed(2)}M`)
            else if (mc >= 1e3) setMarketCap(`$${(mc / 1e3).toFixed(2)}K`)
            else setMarketCap(`$${mc.toFixed(2)}`)
          }
        }
      } catch (e) {
        console.log('Market cap fetch failed, using fallback')
      }
      setLoading(false)
    }
    fetchMarketCap()
    const interval = setInterval(fetchMarketCap, 15000)
    return () => clearInterval(interval)
  }, [address])

  return { marketCap, loading }
}

function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])
}

function Toast({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="toast show"
        >
          Contract address copied
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ToastCopy({ address }: { address: string }) {
  const [copied, setCopied] = useState(false)
  const [visible, setVisible] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(address)
    setCopied(true)
    setVisible(true)
    setTimeout(() => {
      setCopied(false)
      setTimeout(() => setVisible(false), 300)
    }, 2000)
  }

  return (
    <>
      <button
        onClick={copy}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          background: 'none',
          border: 'none',
          color: 'inherit',
          cursor: 'pointer',
          fontFamily: 'inherit',
        }}
      >
        {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
        <span className="val">{copied ? 'copied' : `${address.slice(0, 8)}...${address.slice(-6)}`}</span>
      </button>
      <Toast visible={visible} />
    </>
  )
}

function Hero() {
  useLenis()

  return (
    <section className="hero">
      <div className="hero-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-eyebrow"
        >
          <span className="label">On Solana</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="hero-art"
        >
          <img src="/hero.gif" alt="OBSESSION" className="hero-gif" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hero-title"
        >
          <span className="glow-text">obsession</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="hero-tagline"
        >
          dark minds. darker markets.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="hero-actions"
        >
          <a href={TOKEN.buyUrl} target="_blank" className="hero-cta">
            <span>Buy on Pump.fun</span>
            <ExternalLink className="h-4 w-4" />
          </a>
          <button className="hero-ca">
            <span className="label">CA</span>
            <ToastCopy address={TOKEN.address} />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

function Stats() {
  const { marketCap } = useMarketCap(TOKEN.address)
  const stats = [
    { value: '---', label: 'holders' },
    { value: marketCap, label: 'market cap' },
    { value: '100%', label: 'community' },
    { value: '24/7', label: 'volume' }
  ]

  return (
    <section id="stats">
      <div className="stats-grid">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="stat-cell"
          >
            <div className="stat-num">{stat.value}</div>
            <div className="stat-lbl">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <div className="section-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="section-tag"
        >
          About
        </motion.div>
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="about-quote"
        >
          A cultural <em>obsession</em>. The film that captured a generation.
          <br />
          <span style={{ fontSize: '0.75em', opacity: 0.7 }}>
            Perfection. Devotion. Madness.
          </span>
        </motion.blockquote>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="about-foot"
        >
          — Viral. Unstoppable. Here.
        </motion.div>
      </div>
    </section>
  )
}

function Buy() {
  const steps = [
    { n: '01', title: 'Get a Wallet', desc: 'Install Phantom or Solflare.' },
    { n: '02', title: 'Fund It', desc: 'Transfer SOL to your wallet.' },
    { n: '03', title: 'Buy $OBSESSION', desc: 'Swap on Pump.fun. No taxes.' },
    { n: '04', title: 'Hold', desc: 'Let the obsession grow.' }
  ]

  return (
    <section id="buy" className="section">
      <div className="section-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-tag"
        >
          How to Buy
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-h"
        >
          Get in early.
        </motion.h2>
        <div className="buy-body">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="buy-step"
            >
              <div className="n">{step.n}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Tokenomics() {
  return (
    <section id="tokenomics" className="section">
      <div className="section-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-tag"
        >
          Box Office
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-h"
          style={{ fontSize: 'clamp(40px, 7vw, 72px)' }}
        >
          Obsessed.<br />
          <span style={{ color: 'var(--crimson-bright)', textShadow: '0 0 60px var(--crimson-glow)' }}>
            everywhere.
          </span>
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="tk-line"
          style={{ marginTop: '48px' }}
        >
          <span className="gold">$5.07M</span>
          <span className="dot"> — </span>
          <span>opening day</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="tk-line"
        >
          <span className="gold">2,781</span>
          <span className="dot"> — </span>
          <span>theaters</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="tk-line"
        >
          <span className="gold">$121.82M</span>
          <span className="dot"> — </span>
          <span>domestic gross</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="tk-line"
        >
          <span className="gold">viral</span>
          <span className="dot"> — </span>
          <span>cultural phenomenon</span>
        </motion.div>
      </div>
    </section>
  )
}

function Community() {
  return (
    <section id="community">
      <div className="section-wrap">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="com-h"
        >
          JOIN THE OBSESSION
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="com-sub"
        >
          The community took over. Now it's onchain.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="com-actions"
        >
          <a href={TOKEN.xUrl} target="_blank" className="com-link-btn">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span>x</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="ft-wrap">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="ft-meta"
        >
          <div>© 2025 OBSESSION</div>
          <div>INSPIRED BY THE FILM</div>
          <div style={{ marginTop: '12px', fontSize: '10px', opacity: 0.5 }}>
            NOT FINANCIAL ADVICE · $OBSESSION
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-wrap">
        <div className="header-logo">
          <span className="glow-text">$OBSESSION</span>
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <a
            href={TOKEN.xUrl}
            target="_blank"
            className="header-btn"
            style={{ background: 'transparent', color: 'var(--ink)', border: '1px solid var(--line)' }}
          >
            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a href={TOKEN.buyUrl} target="_blank" className="header-btn">
            BUY
          </a>
        </div>
      </div>
    </header>
  )
}

export default function App() {
  useLenis()

  return (
    <div className="app">
      <Nav />
      <Hero />
      <Stats />
      <About />
      <Buy />
      <Tokenomics />
      <Community />
      <Footer />
    </div>
  )
}
