export type Photo = {
  id: string;
  imageUrl: string;
  caption: string;
  order: number;
};

export type Trip = {
  id: string;
  slug: string;
  title: string;
  location: string;
  completedDate: string;
  summary: string;
  description: string;
  coverImage: string;
  gallery: Photo[];
};

export const trips: Trip[] = [
  {
    id: 'trip-jericoacoara',
    slug: 'jericoacoara',
    title: 'Jericoacoara Adventure',
    location: 'Jericoacoara, CE',
    completedDate: 'Abril 2026',
    summary: 'Praias de areia branca, dunas e pores do sol lendários na vila do litoral cearense.',
    description:
      'Jericoacoara é uma vila entre lagoas e dunas, famosa por suas paisagens serenas e vento constante. Passeios de buggy levaram ao pôr do sol da Pedra Furada, e as águas calmas da Lagoa do Paraíso permitiram relaxar sob coqueiros. A cultura local, feira de artesanato e a cozinha de frutos do mar completaram a experiência.',
    coverImage:
      'https://upload.wikimedia.org/wikipedia/commons/7/79/Jericoacoara_YP.jpg',
    gallery: [
      {
        id: 'jicao-1',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/28/Duna_em_Jericoacoara_%2855586821382%29.jpg',
        caption: 'Dunas douradas de Jericoacoara ao entardecer.',
        order: 1
      },
      {
        id: 'jicao-2',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/16/Parque_Nacional_de_Jericoacoara.jpg',
        caption: 'A famosa Pedra Furada vista da praia.',
        order: 2
      },
      {
        id: 'jicao-3',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/83/Lagoa_do_Para%C3%ADso.jpg',
        caption: 'Lagoa do Paraíso com redes sobre a água.',
        order: 3
      }
    ]
  },
  {
    id: 'trip-porto-de-galinhas',
    slug: 'porto-de-galinhas',
    title: 'Porto de Galinhas Escapade',
    location: 'Porto de Galinhas, PE',
    completedDate: 'Março 2026',
    summary: 'Piscinas naturais cristalinas e praias recortadas em um dos destinos mais vibrantes de Pernambuco.',
    description:
      'Porto de Galinhas é conhecida por suas piscinas naturais em mar azul, recifes e coqueiros. Exploramos o litoral em jangadas e caminhadas pela vila, provando tapioca e frutos do mar frescos. O passeio pelas piscinas naturais e o mergulho com snorkel foram os pontos altos da viagem.',
    coverImage:
      'https://upload.wikimedia.org/wikipedia/commons/b/b1/Porto_de_Galinhas_-_PE_%2870567555680%29.jpg',
    gallery: [
      {
        id: 'porto-1',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/86/Porto_de_Galinhas_BRA_%2817395364838%29.jpg',
        caption: 'Piscinas naturais protegidas pela barreira de corais.',
        order: 1
      },
      {
        id: 'porto-2',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Porto_de_Galinhas_%2817579726054%29.jpg',
        caption: 'Caminhadas pela vila com artesanato regional.',
        order: 2
      },
      {
        id: 'porto-3',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/77/Porto_de_Galinhas_%2814909114414%29.jpg',
        caption: 'Barcos coloridos no mar raso da praia.',
        order: 3
      }
    ]
  },
  {
    id: 'trip-lencois-maranhenses',
    slug: 'lencois-maranhenses',
    title: 'Lençóis Maranhenses Expedition',
    location: 'Lençóis Maranhenses, MA',
    completedDate: 'Fevereiro 2026',
    summary: 'Vastos lençóis de areia branca e lagoas azuis criam um cenário único no interior do Nordeste.',
    description:
      'O Parque Nacional dos Lençóis Maranhenses oferece uma paisagem quase lunar de dunas e lagoas. Caminhadas pelas dunas e mergulhos nas lagoas de água doce são experiências inesquecíveis. A visita incluiu o nascer do sol no alto da duna e a imensidão silenciosa do deserto-selvagem.',
    coverImage:
      'https://upload.wikimedia.org/wikipedia/commons/e/ec/Lencois_Maranhenses_-_Maranhao.JPG',
    gallery: [
      {
        id: 'lencois-1',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Lencois_Maranhenses_2.jpg',
        caption: 'Lagoas cristalinas entre dunas brancas.',
        order: 1
      },
      {
        id: 'lencois-2',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Lencois_Maranhenses_duas.jpg',
        caption: 'Trilhos de areia iluminados pelo sol.',
        order: 2
      },
      {
        id: 'lencois-3',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c2/Lencois_Maranhenses_3.jpg',
        caption: 'Caminhada entre lagoas azul-turquesa.',
        order: 3
      }
    ]
  },
  {
    id: 'trip-chapada-diamantina',
    slug: 'chapada-diamantina',
    title: 'Chapada Diamantina Hiking',
    location: 'Chapada Diamantina, BA',
    completedDate: 'Janeiro 2026',
    summary: 'Cachoeiras escondidas e trilhas em um parque nacional de beleza selvagem.',
    description:
      'A Chapada Diamantina presenteia com cachoeiras, mirantes e vales profundos. A trilha até a Cachoeira da Fumaça e os mirantes panorâmicos mostraram a força e a tradição da região. A aventura também incluiu cavernas, poços naturais e comunidades locais acolhedoras.',
    coverImage:
      'https://upload.wikimedia.org/wikipedia/commons/e/e8/Cachoeira_da_Fumaca_-_Chapada_Diamantina.jpg',
    gallery: [
      {
        id: 'chapada-1',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/Cachoeira_da_Fuma%C3%A7a_1.jpg',
        caption: 'Cachoeira da Fumaça vista do mirante.',
        order: 1
      },
      {
        id: 'chapada-2',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Chapada_Diamantina_Brazil.jpg',
        caption: 'Trilhas e formações rochosas da Chapada.',
        order: 2
      },
      {
        id: 'chapada-3',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/55/Cachoeira_da_Fuma%C3%A7a_2.jpg',
        caption: 'Poços naturais ideais para banho refrescante.',
        order: 3
      }
    ]
  }
];
