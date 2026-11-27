export const siteConfig = {
  name: 'Vineet Punyamoorty',
  shortName: 'Vineet Punyamoorty',
  monogram: 'VP',
  affiliation: 'Purdue ECE',
  affiliationUrl: 'https://engineering.purdue.edu/ECE',
  domain: 'vineetp.com',
  url: 'https://vineetp.com',
  description:
    'Vineet Punyamoorty — PhD student in Machine Learning at Purdue ECE researching multimodal learning, computer vision, and generative models.',
  // Reversed + base64-encoded email so plain text never appears in HTML or source
  emailToken: 'bW9jLmxpYW1nQHl0cm9vbXB0ZWVuaXY=',
  showCvInNav: false,
  resumePath: '/pdf/Resume_Vineet_Punyamoorty.pdf',
  portraitPath: '/images/vineet_photo.jpg',
  researchAreas: [
    'Multimodal Learning',
    'Computer Vision',
    'Generative Models',
    'AI for Healthcare & Science',
  ],
  socials: [
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?user=JLH9zs8AAAAJ',
      icon: 'scholar' as const,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/vineetpmoorty/',
      icon: 'linkedin' as const,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/vineetpmoorty',
      icon: 'github' as const,
    },
  ],
} as const;
