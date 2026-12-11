import { Link, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import { Page, Reveal, contactLinks } from '../components/Layout'
import { Card } from '../components/Project'
import ZupiluCase from '../components/ZupiluCase'
import BrandCase from '../components/Case'
import { cases } from '../data/cases'
import type { Project } from '../types'
import { projects } from '../data/projects'
import { t, bio, interests, person } from '../data/strings'

const useTitle = (s: string) => useEffect(() => { document.title = `${s} · ${person.name}` }, [s])
const tints = ['var(--green)','var(--pink)','var(--green)','var(--pink)','var(--green)']

export function Home() {
  useTitle('Portfólio')
  return (<Page>
    <section className="hero">
      <div><p className="kick">{t.hero.kicker}</p>        <h1>{t.hero.title.map((l,i) => <span key={i} className="ln" style={{animationDelay:`${i*.12}s`}}>{l}</span>)}</h1>
        <p className="lead">{t.hero.intro}</p></div>
      <div className="herovis"><img className="hphoto" src="/img/luane.jpg" alt={t.hero.photoAlt} width="1449" height="1476" fetchPriority="high"/></div>
    </section>
    <section className="sec bio"><Reveal><h2>{t.know}</h2></Reveal>
      <div className="biog"><Reveal><p className="drop">{bio[0]}</p></Reveal><Reveal><p className="pull">{bio[1]}</p></Reveal></div></section>
    <section className="sec"><Reveal><h2>{t.interests}</h2></Reveal>
      <ul className="ints">{interests.map((x,i) => <li key={x} style={{background:tints[i],transform:`rotate(${[-2,1.5,-1,2,-1.5][i]}deg)`}}>{x}</li>)}</ul></section>
    <section className="sec band" style={{background:'var(--green)'}}><div className="two"><div><h2>{t.port.title}</h2><p className="lead">{t.port.text}</p>
      <Link className="btn" to="/projetos">{t.port.link} <ArrowRight size={18}/></Link></div>
      <ul className="names">{projects.map(p => <li key={p.id}><Link to={`/projetos/${p.slug}`}><small>{p.id}</small> {p.title}</Link></li>)}</ul></div></section>
  </Page>)
}

export function Projects() {
  useTitle('Projetos')
  return (<Page><section className="sec"><h1 className="h1">{t.pageProjects}</h1><p className="lead">{t.pageIntro}</p>
    <div className="mosaic">{projects.map((p,i) => {
      // A card left without its row partner (next is a full-width single, or nothing) takes the offset wide slot.
      const k = !p.single && i%2===0 && (!projects[i+1] || projects[i+1].single) ? 3 : i%4
      return <Reveal key={p.id} className={p.single ? 'mw' : `m${k}`}><Card p={p} tall={k===1||k===2}/></Reveal>})}</div></section></Page>)
}

export function ProjectPage() {
  const { slug } = useParams()
  const i = projects.findIndex(p => p.slug === slug), p = projects[i]
  useTitle(p?.title ?? 'Projeto')
  if (!p) return <NotFound />
  const prev = projects[(i - 1 + projects.length) % projects.length], next = projects[(i + 1) % projects.length]
  const c = cases[p.slug]
  if (!c && !p.single) return <NotFound />
  return (<Page>
    {p.single ? <SingleCase p={p} /> : p.slug === 'zupilu' ? <ZupiluCase p={p} /> : <BrandCase p={p} c={c!} />}
    <nav className="pn" aria-label="Projetos"><Link to={`/projetos/${prev.slug}`}><ArrowLeft size={18}/> {t.prev}: {prev.title}</Link><Link to={`/projetos/${next.slug}`}>{t.next}: {next.title} <ArrowRight size={18}/></Link></nav>
  </Page>)
}

// Single-image project: title, original image at natural proportions, nothing invented.
function SingleCase({ p }: { p: Project }) {
  const s = p.single!
  return (<div className="sc">
    <section className="sc-head"><p className="kick">Projeto {p.id}</p><h1 className="h1">{p.title}</h1>{p.segment && <p className="lead">{p.segment}</p>}</section>
    <section className="sc-img"><Reveal><img src={`/projects/${p.slug}/${p.image.file}`} alt={p.image.alt} width={s.w} height={s.h} fetchPriority="high" /></Reveal></section>
  </div>)
}

export function About() {
  useTitle('Sobre')
  const a = t.about
  return (<Page><section className="sec two"><div className="herovis"><img className="hphoto" src="/img/luane.jpg" alt={t.hero.photoAlt} width="1449" height="1476" loading="lazy"/></div>
    <div><h1 className="h1">{a.title}</h1><p className="lead">{bio[2]}</p>
      <p className="muted">Mais sobre mim está em <Link to="/">Início</Link>.</p>
      <div className="abl">{a.blocks.map(b => <div key={b}><h2>{b}</h2><p className="muted">{a.pending}</p></div>)}</div></div></section></Page>)
}

export function Contact() {
  useTitle('Contato')
  const links = contactLinks()
  return (<Page><section className="sec narrow"><h1 className="h1">{t.contact.title}</h1>
    {links.length ? <><p className="lead">{t.contact.text}</p><ul className="cl">{links.map(({k,href,label}) => <li key={k}><a href={href} rel="noopener"><span>{k}</span><b>{label}</b></a></li>)}</ul></>
      : <p className="lead">{t.contact.none}</p>}</section></Page>)
}

export function NotFound() {
  useTitle('404')
  return (<Page><section className="sec nf"><p className="ph-t big">404</p><h1 className="h1">{t.notFound.title}</h1><p className="lead">{t.notFound.text}</p><Link className="btn" to="/">{t.notFound.back}</Link></section></Page>)
}
