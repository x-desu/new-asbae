"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowDown, ArrowRight, ArrowUpRight, Blocks, FileText, Workflow } from "lucide-react"
import BlurText from "@/components/BlurText"
import HeroMountainBackdrop from "@/components/hero-mountain-backdrop"
import PinnedProjectShowcase from "@/components/pinned-project-showcase"
import HomeCapabilities from "@/components/home-capabilities"
import BriefingGallery from "./briefing-gallery"
import styles from "./product-briefing.module.css"

function ProductBriefing() {
  return (
    <section id="work" className={styles.briefing} aria-labelledby="briefing-title">
      <div className={styles.intro}>
        <p className={styles.label}>Product launch and briefing</p>
        <h2 id="briefing-title">Vidhayak <span>Connect</span></h2>
      </div>
      <BriefingGallery/>
      <div className={styles.details}>
        <p>At Bapu Bhawan in Lucknow, our team presented the Vidhayak Connect brochure to Shri Sunil Sharma and introduced the platform for MLA offices.</p>
        <p>Staff can scan a handwritten petition, route it to the right department and use a unique case ID to answer follow-up calls. A live dashboard shows pending requests, resolution rates and trends by ward.</p>
        <div className={styles.actions}>
          <a href="/documents/vidhayak-connect-case-study.pdf" target="_blank" rel="noopener noreferrer">
            Read case study (PDF) <ArrowUpRight size={17} aria-hidden />
          </a>
          <Link href="#product-tour">View walkthrough <ArrowDown size={16} aria-hidden /></Link>
        </div>
      </div>
    </section>
  )
}

export default function SaaSHome() {
  return (
    <>
      <section id="home" className="saas-hero asbae-parallax-hero">
        <HeroMountainBackdrop/>
        <div className="hero-parallax-shade" aria-hidden/>
        <div className="saas-hero-copy"><Link className="asbae-announcement" href="/statements-and-registrations#startup-india"><span>Startup India</span> DPIIT-recognised startup <ArrowUpRight size={12} aria-hidden/></Link><h1 className="hero-heading"><BlurText text="From complex ideas" delay={65} trigger="load" direction="bottom" blur={5} distance={14} stepDuration={0.3} className="hero-heading-line"/><BlurText text="to systems that work." delay={65} trigger="load" direction="bottom" blur={5} distance={14} stepDuration={0.3} className="hero-heading-line"/></h1><p>We build enterprise platforms, technical documentation, and digital governance tools. Explore <Link href="/services#ai-services" className="underline underline-offset-4">AI as a Service</Link> for document automation, workflow agents, and forecasting.</p><div className="saas-hero-actions"><Link href="/contact" className="saas-primary">Build with ASBAE <ArrowUpRight size={15} aria-hidden/></Link><Link href="#work" className="saas-secondary">Explore our work <ArrowRight size={15} aria-hidden/></Link></div></div>
        <div className="saas-capability-strip"><span>Built for real<br/><strong>organizational needs.</strong></span><div><Blocks size={19} aria-hidden/>Enterprise platforms</div><div><FileText size={19} aria-hidden/>Technical documentation</div><div><Workflow size={19} aria-hidden/>Digital governance</div></div>
      </section>
      <ProductBriefing/>
      <PinnedProjectShowcase/>
      <HomeCapabilities/>
      <section id="contact" className="asbae-photo-cta"><Image src="/images/asbae-mountain-hero.webp" alt="" fill sizes="100vw"/><div className="photo-cta-overlay"/><div className="photo-cta-copy"><span className="saas-eyebrow">LET’S BUILD WHAT COMES NEXT</span><h2>Bring your next project<br/>into focus.</h2><p>Tell us what you’re working on. We’ll help you find the structure, technology, and expertise to move it forward.</p><div><Link href="/contact" className="saas-primary">Discuss your project <ArrowUpRight size={16} aria-hidden/></Link><Link href="/services" className="saas-secondary">Explore services <ArrowRight size={15}/></Link></div><small>Direct consultation · NDA-ready processes · Expert-led delivery</small></div></section>
    </>
  )
}
