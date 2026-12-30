export type Film = {
  code: string
  series: "AK" | "BK"
  /** Luz visible transmitida, en % (número para cálculos) */
  vlt: number
  visibleLight: string
  irRejection: string
  uvRejection: string
  tser: string
  thickness: string
  summary: string
  scratchResistant?: string
  sc?: string
}

export type Product = {
  slug: string
  name: string
  description: string
  group: string
  image: string
  imageAlt: string
  /** Recorte para sacar del cuadro marcas de agua del archivo original */
  crop?: string
}

export const films: Film[] = [
  { code: "AK05", series: "AK", vlt: 5, visibleLight: "5%", irRejection: "73%", uvRejection: "100%", tser: "85.6%", thickness: "4 MIL", summary: "Máxima privacidad" },
  { code: "AK20", series: "AK", vlt: 15, visibleLight: "15%", irRejection: "56%", uvRejection: "100%", tser: "72.6%", thickness: "4 MIL", summary: "Balance entre privacidad y visibilidad" },
  { code: "AK35", series: "AK", vlt: 34, visibleLight: "34%", irRejection: "44%", uvRejection: "99%", tser: "61%", thickness: "4 MIL", summary: "Mayor claridad" },
  { code: "BK05", series: "BK", vlt: 5, visibleLight: "5%", irRejection: "69%", uvRejection: "98.7%", tser: "85.3%", thickness: "4 MIL", summary: "Alta definición con máxima privacidad", scratchResistant: "3H", sc: "0.169" },
  { code: "BK20", series: "BK", vlt: 17.1, visibleLight: "17.1%", irRejection: "52.2%", uvRejection: "95.1%", tser: "71.9%", thickness: "4 MIL", summary: "Alta definición, visibilidad óptima", scratchResistant: "3H", sc: "0.323" },
  { code: "BK35", series: "BK", vlt: 30.4, visibleLight: "30.4%", irRejection: "39.5%", uvRejection: "89.2%", tser: "59.3%", thickness: "4 MIL", summary: "Alta definición, claridad máxima", scratchResistant: "3H", sc: "0.468" },
]

export const installationProducts: Product[] = [
  { slug: "espatula-moldeado", name: "Espátula de moldeado", group: "Instalación", description: "Herramienta profesional para instalar películas y láminas. Moldeado preciso sin dañar la superficie.", image: "/images/espatula-moldeado.jpg", crop: "origin-top-left scale-[1.1]", imageAlt: "Espátula de moldeado para instalar láminas de control solar" },
  { slug: "espatula-tela-antirayas", name: "Espátula rectangular con tela antirayas", group: "Instalación", description: "Espátula compacta con recubrimiento de tela especial para evitar rayaduras durante la instalación.", image: "/images/espatula-tela.jpg", crop: "origin-top-left scale-[1.1]", imageAlt: "Espátula rectangular con tela antirayas para láminas" },
  { slug: "espatulas-escurridoras", name: "Espátulas escurridoras de agua", group: "Instalación", description: "En versión simple y doble filo: la doble cubre más área en cada pasada; la simple llega a bordes y curvas. Venta individual.", image: "/images/escurridores-recorte.jpg", imageAlt: "Espátulas escurridoras de agua de filo simple y doble" },
  { slug: "espatula-grande-moldeado", name: "Espátula grande de moldeado interno", group: "Instalación", description: "Para moldear películas en superficies amplias del interior. Más presión uniforme y menos pasadas.", image: "/images/espatulas-grandes.jpg", crop: "origin-top-left scale-[1.1]", imageAlt: "Espátula grande de moldeado interno para películas vehiculares" },
  { slug: "espatula-limpiadora-mango", name: "Espátula limpiadora de láminas con mango", group: "Instalación", description: "Mango ergonómico para limpiar láminas instaladas sin rayarlas y retirar suciedad del filo de los vidrios.", image: "/images/espatula-mango.jpg", crop: "origin-top-left scale-[1.1]", imageAlt: "Espátula limpiadora de láminas con mango" },
  { slug: "espatula-limpiadora-rectangular", name: "Espátula limpiadora de láminas rectangular", group: "Instalación", description: "Borde recto para limpiar superficies planas en una sola pasada. Retira agua y polvo sin dañar la lámina.", image: "/images/espatula-horizontal.jpg", imageAlt: "Espátula limpiadora rectangular de borde recto" },
  { slug: "cinta-nano-estribo", name: "Cinta nano antideslizante para estribo", group: "Protección", description: "Protección adhesiva para estribos. Superficie nano antideslizante que resiste el desgaste diario.", image: "/images/nano-estribo.jpg", crop: "origin-top-left scale-[1.1]", imageAlt: "Cinta nano antideslizante instalada en estribo de vehículo" },
  { slug: "nano-carbon-filo-puerta", name: "Nano carbón transparente para filo de puerta", group: "Protección", description: "Lámina protectora transparente para el filo de las puertas. Evita rayones y golpes sin cambiar la apariencia.", image: "/images/nano-filos.jpg", crop: "origin-top-left scale-[1.1]", imageAlt: "Protector nano carbón transparente en filo de puerta" },
  { slug: "cinta-lija-estribo", name: "Cinta antideslizante tipo lija para estribo", group: "Protección", description: "Rollo de 7 cm × 5 m con textura tipo lija. Adhesivo permanente resistente al agua, polvo y sol intenso.", image: "/images/cinta-lija.jpg", crop: "origin-top-left scale-[1.1]", imageAlt: "Rollo de cinta antideslizante tipo lija de 7 cm por 5 metros" },
]

export const securityProducts: Product[] = [
  { slug: "seguro-brazo", name: "Seguro para brazo", group: "Seguridad", description: "Fijación para brazos y computadoras de vehículo. Instalación segura y desmontaje rápido.", image: "/images/seguros-computadoras.jpg", crop: "origin-top-left scale-[1.3]", imageAlt: "Seguro antirrobo para brazo de pantalla vehicular" },
  { slug: "seguro-computadora", name: "Seguro para computadora vehicular", group: "Seguridad", description: "Mecanismo antirrobo para computadoras y equipos electrónicos instalados en vehículos.", image: "/images/seguro-computador.jpg", imageAlt: "Tuercas de seguridad antirrobo para computadora vehicular" },
  { slug: "tuercas-conicas", name: "Tuercas cónicas para computadora y brazos", group: "Fijación", description: "Tuercas cónicas de alta resistencia para asegurar computadoras y brazos de pluma universales.", image: "/images/tuerca.jpg", imageAlt: "Tuercas cónicas de seguridad para fijación vehicular" },
  { slug: "pernos-seguridad", name: "Pernos de seguridad para computadoras", group: "Seguridad", description: "Pernos de acero de alta resistencia en dos medidas (largo y corto) para fijar paneles, soportes y computadoras.", image: "/images/pernos-aseguradores-recorte.jpg", imageAlt: "Pernos de seguridad de acero en medida larga y corta" },
]

export const productCount = films.length + installationProducts.length + securityProducts.length
