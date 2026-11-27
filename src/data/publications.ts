export interface PublicationLink {
  label: string;
  href: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  venueShort: string;
  year: string;
  status: 'published' | 'preprint';
  image: string;
  imageAlt: string;
  links: PublicationLink[];
}

export const publications: Publication[] = [
  {
    id: 'diffusion-collision-avoidance',
    title:
      'Dynamic Obstacle Avoidance through Uncertainty-Based Adaptive Planning with Diffusion',
    authors: [
      'V. Punyamoorty',
      'P. Jutras-Dube',
      'R. Zhang',
      'V. Aggarwal',
      'D. Conover',
      'A. Bera',
    ],
    venue: 'IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)',
    venueShort: 'IROS 2025',
    year: '2025',
    status: 'published',
    image: '/images/publication_1.gif',
    imageAlt: 'Adaptive diffusion-based obstacle avoidance trajectory simulation',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2409.16950' },
      { label: 'IEEE Xplore', href: 'https://ieeexplore.ieee.org/abstract/document/11246234' },
    ],
  },
  {
    id: 'kdream-drug-discovery',
    title:
      'Augmenting Generative Models with Biomedical Knowledge Graphs Improves Targeted Drug Discovery',
    authors: ['A. Malusare', 'V. Punyamoorty', 'V. Aggarwal'],
    venue: 'IEEE Transactions on Artificial Intelligence',
    venueShort: 'IEEE TAI 2025',
    year: '2025',
    status: 'published',
    image: '/images/publication_4.png',
    imageAlt: 'K-DREAM biomedical knowledge graph conditioned generative drug discovery framework',
    links: [
      { label: 'IEEE Xplore', href: 'https://ieeexplore.ieee.org/abstract/document/11202948' },
    ],
  },
  {
    id: 'cromotex-ecg-cxr',
    title:
      'Contrastive Cross-Modal Learning for Infusing Chest X-ray Knowledge into ECGs',
    authors: ['V. Punyamoorty', 'A. Malusare', 'V. Aggarwal'],
    venue: 'Under Review',
    venueShort: 'Under Review',
    year: '2025',
    status: 'preprint',
    image: '/images/publication_2.gif',
    imageAlt: 'Cross-modal alignment between chest X-rays and electrocardiogram signals',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2506.19329' }],
  },
  {
    id: 'care-x-cardiomegaly',
    title:
      'CARE-X: ECG-based Prediction of Cardiomegaly Metrics through Alignment with X-rays',
    authors: ['D. Tamboli', 'V. Punyamoorty', 'A. Malusare', 'V. Aggarwal'],
    venue: 'Under Review',
    venueShort: 'Under Review',
    year: '2025',
    status: 'preprint',
    image: '/images/publication_3.gif',
    imageAlt: 'CARE-X cardiothoracic ratio and cardiopulmonary area ratio diagram',
    links: [],
  },
];
