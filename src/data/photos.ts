export type Photo = { name: string; w: number; h: number; alt: string };

const P = (name: string, w: number, h: number, alt: string): Photo => ({ name, w, h, alt });

/** Fotos reales de Restaurant Min Wah (public/assets/images/real). */
export const photos = {
  chowMein: P("chow-mein", 1080, 1620, "Chow mein crujiente con verduras, camarón y pollo"),
  sopaSilla: P("sopa-silla", 1080, 1620, "Sopa servida en la mesa frente a una silla de madera"),
  sopaCuchara: P("sopa-cuchara", 1080, 1620, "Sopa de huevo con cuchara de porcelana"),
  sopaDetalle: P("sopa-detalle", 1080, 1620, "Detalle de sopa de huevo con cebollín"),
  rollosWontons: P("rollos-wontons", 1080, 1620, "Rollos primavera y wontons fritos con salsa agridulce"),
  playeraBebidas: P("playera-bebidas", 1620, 1080, "Uniforme bordado de Min Wah Ajijic y bebidas con limón"),
  bartender: P("bartender", 1080, 1620, "Bartender preparando un coctel en la barra"),
  coctelServido: P("coctel-servido", 1080, 1620, "Coctel con borde de sal y limón sirviéndose de la coctelera"),
  mesaPlatillos: P("mesa-platillos", 1080, 720, "Mesa giratoria con platillos para compartir, arroz y té helado"),
  muralMesera: P("mural-mesera", 1620, 1080, "Mesera con charola frente a una pintura china"),
  costillasGyozas: P("costillas-gyozas", 1080, 1620, "Costillas glaseadas y gyozas con salsa de soya"),
  gyozaSalsa: P("gyoza-salsa", 1080, 1620, "Gyoza con salsa de soya y ajonjolí"),
  costillasPalillos: P("costillas-palillos", 1080, 1620, "Costillas glaseadas con ajonjolí y cebollín"),
  polloAgridulcePalillos: P("pollo-agridulce-palillos", 1080, 1620, "Pollo agridulce con palillos sobre arroz frito"),
  agridulceSalsa: P("agridulce-salsa", 1080, 1620, "Salsa agridulce sobre pollo con verduras"),
  polloNuezSopa: P("pollo-nuez-sopa", 1080, 1620, "Pollo con nuez de la India, arroz frito, sopa y té helado"),
  lamparaCuadro: P("lampara-cuadro", 1080, 1620, "Lámpara y pintura enmarcada en el interior del restaurante"),
  tazonAcero: P("tazon-acero", 1620, 1080, "Tazón de acero y vajilla tradicional china"),
  fideosMural: P("fideos-mural", 1080, 1620, "Fideos con cuchara frente al mural de paisaje"),
  lamparaMural: P("lampara-mural", 1080, 1620, "Lámpara y mural de paisaje chino"),
  meseraCharola: P("mesera-charola", 1080, 1620, "Mesera con charola de platillos frente al mural"),
  sopaCucharaMujer: P("sopa-cuchara-mujer", 1080, 1620, "Comensal probando sopa con brócoli"),
  tazaTe: P("taza-te", 1620, 1080, "Taza de té humeante con diseño tradicional"),
  arrozBrocoliPollo: P("arroz-brocoli-pollo", 1080, 1620, "Arroz frito con pollo y brócoli"),
  resBrocoli: P("res-brocoli", 1080, 1620, "Res con brócoli sobre arroz frito"),
  koi: P("koi", 1080, 1620, "Carpas koi en el estanque"),
} satisfies Record<string, Photo>;

export const photoUrl = (p: Photo, small = false) => `/assets/images/real/${p.name}${small ? "-sm" : ""}.webp`;
export const photoSrcSet = (p: Photo) => `${photoUrl(p, true)} ${Math.round(p.w * 0.6)}w, ${photoUrl(p)} ${p.w}w`;
