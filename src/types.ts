export interface Slot { file: string; label: string; ratio?: string; ready?: boolean; alt?: string }
export interface Project {
  id: string; slug: string; title: string; accent: string;
  segment?: string; concept?: string; personality?: string; audience?: string; direction?: string; positioning?: string;
  // Card cover: an original supplied image in public/projects/<slug>/.
  image: Slot
  /** Single-image project (no brand case study): full-width card at the image's natural ratio. */
  single?: { w: number; h: number }
}

/** An original supplied image, shown at its natural proportions. */
export type Img = { src: string; w: number; h: number; alt: string }
/** One row of a case-study gallery. */
export type Row =
  | { kind: 'wide' | 'band' | 'solo'; img: Img }
  | { kind: 'pair'; a: Img; b: Img; cols?: string; drop?: 'a' | 'b'; align?: 'start' | 'center' | 'end' }

/** A specimen is either set live in an embedded web font, or shown as a mask image rendered from the original font file. */
export interface Typeface {
  role: 'primary' | 'secondary'
  name: string
  /** CSS family when the font may legally be embedded; otherwise specimens come from public/type/<key>/. */
  live?: string
  key: string
  accents: boolean
  /** false when the supplied file has no usable digits (e.g. a demo version). */
  digits?: boolean
  /** Short, factual note about a limitation of the supplied font file. */
  note?: string
}
export interface Theme {
  hero: string; stripe: string; gal: string; band: string; ink: string
  info: string; infoInk: string; infoAccent: string; head?: string
}
export interface CaseStudy {
  slug: string
  logo: Img
  gallery: Row[]
  type: [Typeface, Typeface]
  /** Text set in both typefaces: a confirmed concept or text that appears on the supplied artwork. */
  phrase: string
  palette: string[]
  paletteImg: Img
  theme: Theme
}
