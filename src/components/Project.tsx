import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project, Slot } from '../types'
import { t } from '../data/strings'

export function SlotImg({ p, slot }: { p: Project; slot: Slot }) {
  const ratio = slot.ratio ?? '4/3'
  return slot.ready
    ? <img className="img" src={`/projects/${p.slug}/${slot.file}`} alt={slot.alt ?? `${slot.label} — ${p.title}`} loading="lazy" style={{aspectRatio:ratio}} />
    : <div className="slot" style={{aspectRatio:ratio, ['--a' as string]:p.accent}} role="img" aria-label={`${t.placeholder}: ${slot.label}`}>
        <b>{slot.label}</b><span>{t.placeholder}</span><code>{t.slotHelp} public/projects/{p.slug}/{slot.file}</code></div>
}
export function Card({ p, tall }: { p: Project; tall?: boolean }) {
  return (<motion.article className="card" whileHover={{y:-6}} transition={{type:'spring',stiffness:300,damping:22}}>
    <Link to={`/projetos/${p.slug}`}><SlotImg p={p} slot={{...p.image, ratio: p.single ? `${p.single.w}/${p.single.h}` : tall ? '4/5' : '1/1'}} />
    <div className="cardf"><div><h3>{p.title}</h3>{p.segment && <p className="tags">{p.segment}</p>}</div><span className="open">{t.open} <ArrowUpRight size={18} aria-hidden/></span></div></Link></motion.article>)
}
