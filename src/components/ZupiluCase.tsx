import { Reveal } from './Layout'
import { zupiluLogo, zupiluMockups as m } from '../data/zupilu'
import type { Project } from '../types'
import { t } from '../data/strings'
import { cases } from '../data/cases'
import { TypeSection, PaletteSection } from './Case'

type Img = { src: string; w: number; h: number; alt: string }
// Full original image: natural proportions, never cropped (no object-fit: cover).
const Fig = ({ i, eager, className = '' }: { i: Img; eager?: boolean; className?: string }) =>
  <Reveal className={`zp-fig ${className}`}><img src={i.src} alt={i.alt} width={i.w} height={i.h} loading={eager ? 'eager' : 'lazy'} decoding="async" /></Reveal>

export default function ZupiluCase({ p }: { p: Project }) {
  const info: [string, string | undefined][] = [[t.sections.concept, p.concept], [t.sections.personality, p.personality], [t.sections.audience, p.audience]]
  return (<div className="zp">
    {/* 01 — original main logo (file supplied separately, untouched) */}
    <section className="zp-hero" aria-label="Logotipo principal">
      <h1 className="sr">{p.title}</h1>
      <div className="zp-logo"><img src={zupiluLogo.src} alt={zupiluLogo.alt} width={zupiluLogo.w} height={zupiluLogo.h} fetchPriority="high" /></div>
    </section>

    {/* 02 — complete mockup gallery */}
    <section className="zp-gal" aria-label="Aplicações da marca">
      <Fig i={m.store} eager className="zp-wide" />
      <div className="zp-row zp-a"><Fig i={m.book} /><Fig i={m.button} className="zp-drop" /></div>
      <div className="zp-row zp-b"><Fig i={m.mascot} /><Fig i={m.palette} className="zp-pal" /></div>
      <div className="zp-yellow"><Fig i={m.cards} className="zp-wide" /></div>
      <div className="zp-row zp-c"><Fig i={m.bag} /><Fig i={m.uniform} /></div>
    </section>

    {/* 03 — typography · 04 — colour palette (shared with the other case studies) */}
    <TypeSection c={cases.zupilu} />
    <PaletteSection c={cases.zupilu} />

    {/* 05 — short brand description */}
    <section className="zp-info" aria-label="Sobre a marca">
      <Reveal><p className="zp-seg">{p.segment}</p><h2>{p.title}</h2></Reveal>
      <Reveal><dl>{info.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></Reveal>
    </section>
  </div>)
}
