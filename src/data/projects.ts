import type { Project, Slot } from '../types'
// Card cover = one original supplied image from public/projects/<slug>/ (see src/data/cases.ts for the full case studies).
// Texts are pt-BR renderings of the client's confirmed wording; nothing beyond that is stated.
const img = (file: string, alt: string): Slot => ({ file, label: 'Imagem principal do projeto', ready: true, alt })
export const projects: Project[] = [
  { id:'01', slug:'zupilu', title:'Zupilu', accent:'#F9EEC1', segment:'Papelaria infantil',
    concept:'Um mundo onde cada rabisco vira uma aventura!', personality:'Alegre, criativa, espontânea, divertida e acolhedora.',
    audience:'Crianças de 3 a 10 anos e seus pais.', image: img('imagem-principal.jpg', 'Botton com o logotipo ZUPILU') },
  // Segment supported by the artwork: shoe-store mockups and the gift card text "Escolha o seu calçado favorito na DUPEPÉ!".
  { id:'02', slug:'dupepe', title:'Dupepé', accent:'#D8F0EC', segment:'Calçados infantis',
    image: img('mockup-mascote-pelucia.jpg', 'Pelúcia da lagarta colorida, mascote da DUPEPÉ') },
  { id:'03', slug:'fruvili', title:'Fruvili', accent:'#C1DCD7', segment:'Alimentação infantil',
    concept:'Pequenos sabores, grandes sorrisos!', personality:'Divertida, saborosa, colorida, saudável e acolhedora.',
    audience:'Crianças de 3 a 10 anos e suas famílias.', image: img('mockup-uniforme.jpg', 'Atendente com boné e avental verdes da FRUVILI') },
  { id:'04', slug:'mipoki', title:'Mipoki', accent:'#F9E2E8', segment:'Moda infantil',
    concept:'Roupas para vestir a infância de alegria!', personality:'Alegre, carinhosa, espontânea e moderna.',
    audience:'Crianças de 0 a 10 anos e seus responsáveis.', image: img('mockup-sacola.jpg', 'Sacola verde, amarela e coral com o logotipo MIPOKI') },
  // Segment supported by the artwork: "Jardinagem infantil" appears on the storefront and store mockups.
  { id:'05', slug:'plantie', title:'Plantiê', accent:'#E3F1D5', segment:'Jardinagem infantil',
    image: img('mockup-uniforme-jardineira.png', 'Atendente com camisa verde e avental PLANTIÊ') },
  { id:'06', slug:'tumbilu', title:'Tumbilu', accent:'#F9E2E8', segment:'Loja de brinquedos e pelúcias infantis',
    concept:'Um abraço de diversão em cada brincadeira!', personality:'Carinhosa, divertida, acolhedora e encantadora.',
    direction:'Inspiração kawaii, baseada em ursinhos e pelúcias, com aparência comercial moderna.',
    image: img('mockup-uniforme-vendedora.png', 'Vendedora com camisa polo TUMBILU na loja de brinquedos') },
  { id:'07', slug:'papato', title:'Papato', accent:'#EFE6F5', segment:'Calçados infantis',
    concept:'Pequenos passos, grandes aventuras!', personality:'Divertida, acolhedora, carinhosa, criativa e confiável.',
    audience:'Crianças de 1 a 10 anos e seus pais.',
    direction:'Inspiração no universo kawaii e em personagens fofos, especialmente o patinho mascote da Papato.',
    positioning:'Loja de calçados infantis que oferece aos pais opções para acompanhar cada fase da infância, com conforto, estilo e diversão.',
    image: img('mockup-sacola-laco-roxo.png', 'Sacola branca, roxa e amarela com laço roxo e o logotipo PAPATO') },
  // Title/subtitle from the supplied folder name "Direção de Arte - Concepção e Direcionamento Visual".
  { id:'08', slug:'direcao-de-arte', title:'Direção de Arte', accent:'#F9E2E8', segment:'Concepção e direcionamento visual',
    single: { w: 1337, h: 628 },
    image: img('concepcao-visual.png', 'Página inicial do portfólio: título "Transformar ideias em realizações." em rosa e foto de Luane Karine cercada por ícones de design') },
]
