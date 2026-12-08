import type { CSSProperties } from 'react'
import { Reveal } from './Layout'
import type { CaseStudy, Img, Project, Row, Typeface } from '../types'
import { fontMasks, phraseMasks, type Mask } from '../data/specimens'
import { t } from '../data/strings'

// Brand theme → CSS custom properties, scoped to each case-study section.
export const themeVars = (c: CaseStudy) => ({
  '--hero': c.theme.hero, '--stripe': c.theme.stripe, '--gal': c.theme.gal, '--band': c.theme.band, '--ink': c.theme.ink,
  '--info': c.theme.info, '--info-ink': c.theme.infoInk, '--info-acc': c.theme.infoAccent, '--head': c.theme.head ?? c.theme.infoAccent,
}) as CSSProperties

// Full original image: natural proportions, never cropped.
const Fig = ({ i, eager, className = '' }: { i: Img; eager?: boolean; className?: string }) =>
  <Reveal className={`bc-fig ${className}`}><img src={i.src} alt={i.alt} width={i.w} height={i.h} loading={eager ? 'eager' : 'lazy'} decoding="async" /></Reveal>

function GalleryRow({ r, first }: { r: Row; first: boolean }) {
  if (r.kind === 'pair') return (
    <div className={`bc-row bc-${r.align ?? 'center'}`} style={{ ['--cols' as string]: r.cols ?? '1fr 1fr' }}>
      <Fig i={r.a} className={r.drop === 'a' ? 'bc-drop' : ''} /><Fig i={r.b} className={r.drop === 'b' ? 'bc-drop' : ''} />
    </div>)
  if (r.kind === 'band') return <div className="bc-band"><Fig i={r.img} /></div>
  return <Fig i={r.img} eager={first} className={r.kind === 'solo' ? 'bc-solo' : 'bc-wide'} />
}

// ——— Typography ———
// Must match glyph_text() in scripts/type-specimens.py (it is the images' text alternative).
const glyphText = (f: Typeface) => ['ABCDEFGHIJKLM', 'NOPQRSTUVWXYZ', 'abcdefghijklm', 'nopqrstuvwxyz',
  ...(f.digits === false ? [] : ['0123456789']), '!?.,;:&@#%()', ...(f.accents ? ['ÁÂÃÉÊÍÓÔÕÚÇ'] : [])].join('\n')

/** Text set in a font that may not be embedded: an image rendered from the original file, coloured with CSS. */
const MaskText = ({ m, label, className = '' }: { m: Mask; label: string; className?: string }) =>
  <span role="img" aria-label={label} className={`mask ${className}`}
    style={{ aspectRatio: `${m.w}/${m.h}`, ['--w' as string]: `${m.w / 2}px`, maskImage: `url("${m.src}")`, WebkitMaskImage: `url("${m.src}")` }} />

function Spec({ f, part, text, slug }: { f: Typeface; part: 'aa' | 'glyphs' | 'phrase'; text: string; slug: string }) {
  if (f.live) return <span className={`ty-live ty-${part}`} style={{ fontFamily: `${f.live}, var(--sans)` }}>{text}</span>
  const m = part === 'phrase' ? phraseMasks[`${slug}/${f.role}`] : fontMasks[f.key]?.[part]
  return m ? <MaskText m={m} label={text.replace(/\n/g, ' ')} className={`ty-${part}`} /> : null
}

const roleText = { primary: ['Fonte primária', 'Destaques e títulos'], secondary: ['Fonte secundária', 'Textos de apoio'] } as const

export function TypeSection({ c }: { c: CaseStudy }) {
  return (<section className="ty" style={themeVars(c)} aria-labelledby={`ty-${c.slug}`}>
    <Reveal className="bc-head"><p className="bc-eye">Tipografia</p><h2 id={`ty-${c.slug}`}>Famílias tipográficas</h2></Reveal>
    <div className="ty-grid">{c.type.map(f => {
      const glyphs = glyphText(f)
      return (<Reveal key={f.role} className={`ty-card ty-${f.role}`}>
        <p className="ty-role"><b>{roleText[f.role][0]}</b> · {roleText[f.role][1]}</p>
        <h3 className="ty-name">{f.name}</h3>
        <div className="ty-aa-wrap"><Spec f={f} part="aa" text="Aa" slug={c.slug} /></div>
        <Spec f={f} part="glyphs" text={glyphs} slug={c.slug} />
        {f.key === 'nunito' && <p className="ty-weights" style={{ fontFamily: `${f.live}, var(--sans)` }}>
          {[[300, 'Light'], [400, 'Regular'], [700, 'Bold'], [900, 'Black']].map(([w, n]) => <span key={w} style={{ fontWeight: w }}>{n}</span>)}
          <span style={{ fontStyle: 'italic' }}>Italic</span></p>}
        {!f.accents && <p className="ty-note">Esta fonte não possui caracteres acentuados; o espécime usa apenas texto sem acentos.</p>}
        {f.note && <p className="ty-note">{f.note}</p>}
      </Reveal>)
    })}</div>
    <Reveal className="ty-cmp">
      <p className="bc-eye">Comparação</p>
      {c.type.map(f => <div key={f.role} className={`ty-line ty-line-${f.role}`}>
        <p className="ty-lab"><b>{f.name}</b>{roleText[f.role][0]}</p>
        <Spec f={f} part="phrase" text={c.phrase} slug={c.slug} />
      </div>)}
    </Reveal>
  </section>)
}

// ——— Palette ———
const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
  return .2126 * r + .7152 * g + .0722 * b
}
export function PaletteSection({ c }: { c: CaseStudy }) {
  return (<section className="pl" style={themeVars(c)} aria-labelledby={`pl-${c.slug}`}>
    <Reveal className="bc-head"><p className="bc-eye">Cores</p><h2 id={`pl-${c.slug}`}>Paleta de cores</h2></Reveal>
    <div className="pl-g">
      <Reveal><ul className="pl-sw" style={{ ['--n' as string]: c.palette.length }}>{c.palette.map((h, i) =>
        <li key={i} style={{ background: h, color: lum(h) > .2 ?'#1F1D1B' : '#FFFFFF', boxShadow: lum(h) > .85 ? 'inset 0 0 0 2px #E7E2DA' : undefined }}>
          <span className="pl-i">{String(i + 1).padStart(2, '0')}</span><span className="pl-hex">{h}</span></li>)}</ul></Reveal>
      <Reveal className="pl-orig"><figure><img src={c.paletteImg.src} alt={c.paletteImg.alt} width={c.paletteImg.w} height={c.paletteImg.h} loading="lazy" decoding="async" />
        <figcaption>Paleta original</figcaption></figure></Reveal>
    </div>
  </section>)
}

// ——— Short description (confirmed information only) ———
export function InfoSection({ p, c, count }: { p: Project; c: CaseStudy; count: number }) {
  const info: [string, string | undefined][] = [[t.sections.concept, p.concept], [t.sections.personality, p.personality], [t.sections.audience, p.audience], [t.sections.direction, p.direction]]
  const rows = info.filter(([, v]) => v)
  return (<section className="bc-info" style={themeVars(c)} aria-label="Sobre a marca">
    <Reveal>{p.segment && <p className="bc-seg">{p.segment}</p>}<h2>{p.title}</h2></Reveal>
    <Reveal>{rows.length
      ? <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      : <dl><div><dt>Projeto</dt><dd>Identidade visual: logotipo, {count} aplicações, tipografia e paleta de cores.</dd></div></dl>}</Reveal>
  </section>)
}

export default function BrandCase({ p, c }: { p: Project; c: CaseStudy }) {
  const count = c.gallery.reduce((n, r) => n + (r.kind === 'pair' ? 2 : 1), 0)
  return (<div className="bc" style={themeVars(c)}>
    {/* 01 — original main logo */}
    <section className="bc-hero" aria-label="Logotipo principal">
      <h1 className="sr">{p.title}</h1>
      <div className="bc-logo"><img src={c.logo.src} alt={c.logo.alt} width={c.logo.w} height={c.logo.h} fetchPriority="high" /></div>
    </section>
    {/* 02 — complete mockup gallery */}
    <section className="bc-gal" aria-label="Aplicações da marca">{c.gallery.map((r, i) => <GalleryRow key={i} r={r} first={i === 0} />)}</section>
    {/* 03 — typography · 04 — palette · 05 — description */}
    <TypeSection c={c} />
    <PaletteSection c={c} />
    <InfoSection p={p} c={c} count={count} />
  </div>)
}
