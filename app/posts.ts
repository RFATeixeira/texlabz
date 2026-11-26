export type PostSlide =
  | { type: "image"; src: string }
  | { type: "video"; src: string; poster?: string };

export type InstagramPost = {
  url?: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  slides?: PostSlide[];
  alt: string;
};



export const examples: InstagramPost[] = [
  { title: "Vaso espiral", category: "Decoração", description: "Geometria torcida e textura em camadas para uma peça decorativa.", alt: "Vaso espiral turquesa", image: "/vaso.webp" },
  { title: "Suporte funcional", category: "Prototipagem", description: "Um exemplo de como a impressão 3D permite testar encaixes e ajustar dimensões.", alt: "Suporte mecânico preto", image: "/suporte.webp" },
  { title: "Dragão articulado", category: "Criativos", description: "Segmentos móveis e detalhes que ganham forma durante a impressão.", alt: "Dragão articulado laranja", image: "/dragao.webp" },
];
