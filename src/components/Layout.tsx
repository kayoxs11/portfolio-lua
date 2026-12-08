import { NavLink, Link } from 'react-router-dom'
import { Instagram, Mail, MessageCircle, Moon } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { t, contacts, person } from '../data/strings'

export const contactLinks = () => [
  contacts.instagram && { k:'Instagram', href:contacts.instagram, label:contacts.instagram.replace(/^https?:\/\/(www\.)?/,''), Icon:Instagram },
  contacts.email && { k:'E-mail', href:`mailto:${contacts.email}`, label:contacts.email, Icon:Mail },
  contacts.whatsapp && { k:'WhatsApp', href:contacts.whatsapp, label:'WhatsApp', Icon:MessageCircle },
].filter(Boolean) as { k:string; href:string; label:string; Icon:typeof Mail }[]

export function Header() {
  return (<header className="hdr"><Link to="/" className="brand" aria-label="lua — início">lua<Moon size={18} strokeWidth={2} aria-hidden /></Link>
    <nav aria-label="Principal"><ul>{t.nav.map(([to, l]) => <li key={to}><NavLink to={to} end={to==='/'} className={({isActive}) => isActive ? 'on' : ''}>{l}</NavLink></li>)}</ul></nav></header>)
}
export function Footer() {
  const links = contactLinks()
  return (<footer className="ftr"><div className="ftr-g">
    <div><p className="big">{person.name}</p><p>{person.role}</p></div>
    <nav aria-label={t.footNav}><h2>{t.footNav}</h2><ul>{t.nav.map(([to,l]) => <li key={to}><Link to={to}>{l}</Link></li>)}</ul></nav>
    <div><h2>{t.contactTitle}</h2>{links.length ? <ul>{links.map(({k,href,label,Icon}) => <li key={k}><a href={href} rel="noopener"><Icon size={18} aria-hidden/> {k}<span className="sr"> — {label}</span></a></li>)}</ul> : <p>{t.contact.none}</p>}</div></div>
    <div className="ftr-b"><small>© {new Date().getFullYear()} {person.name}. {t.footer}</small>
      <a className="credit" href="https://vyerak.vercel.app" target="_blank" rel="noopener">feito por <b>vyerak</b></a></div></footer>)
}
export function Page({ children }: { children: ReactNode }) {
  return <motion.main id="main" tabIndex={-1} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.25}}>{children}</motion.main>
}
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  // Reduced motion: show content immediately (no fade/slide on scroll).
  if (useReducedMotion()) return <div className={className}>{children}</div>
  return <motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-40px'}} transition={{duration:.5}}>{children}</motion.div>
}
