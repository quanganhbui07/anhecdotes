export const chapters = [
  {
    name: 'Prelude',
    href: '/index.html',
    number: '00',
    subject: 'Photography, engineering and community work',
    cover: '/assets/images/prelude/cover.jpg',
    thumbnail: '/assets/images/gallery/film-poster.jpg',
    subtitle: 'Photographer & Software Engineer',
  },
  {
    name: 'Kinetic',
    href: '/engineering.html',
    number: '01',
    subject: 'Engineering',
    cover: '/assets/images/engineering/1.JPG',
    thumbnail: '/assets/images/engineering/1.JPG',
    subtitle: '(adj.) relating to motion and energy',
  },
  {
    name: 'Elysian',
    href: '/gallery.html',
    number: '02',
    subject: 'Photography',
    cover: '/assets/images/gallery/cover.jpg',
    thumbnail: '/assets/images/gallery/purpose.jpg',
    subtitle: '(adj.) beautiful and creative; divinely inspired',
  },
  {
    name: 'Sentient',
    href: '/volunteer.html',
    number: '03',
    subject: 'Community',
    cover: '/assets/images/community/cover.jpg',
    thumbnail: '/assets/images/community/3.JPG',
    subtitle: '(adj.) possessing the ability to feel and empathize',
  },
] as const;

export type Chapter = (typeof chapters)[number];
