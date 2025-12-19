export interface Destination {
  id: string;
  name: string;
  image: string;
  description: string;
  location: string;
  highlights: string[];
  bestTime: string;
  currency: string;
}

export const destinations: Destination[] = [
  {
    id: 'paris',
    name: 'Paris',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop',
    description: 'A capital do amor e da arte. Paris é conhecida pela Torre Eiffel, museus de classe mundial e arquitetura histórica. Passeie pelas ruas charmosas, aproveite a culinária francesa e experiencie a cultura vibrante da cidade.',
    location: 'França',
    highlights: [
      'Torre Eiffel',
      'Museu do Louvre',
      'Catedral de Notre-Dame',
      'Champs-Élysées',
      'Montmartre'
    ],
    bestTime: 'Abril a Junho e Setembro a Outubro',
    currency: 'Euro (EUR)'
  },
  {
    id: 'tokyo',
    name: 'Tóquio',
    image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9cf?w=800&h=600&fit=crop',
    description: 'Uma megacidade futurista onde a tradição encontra a modernidade. Explore templos antigos, aproveite a tecnologia de ponta, desfrute de ótima culinária e experiencie a energia única de Tóquio.',
    location: 'Japão',
    highlights: [
      'Senso-ji Temple',
      'Shibuya Crossing',
      'Tokyo Skytree',
      'Meiji Shrine',
      'Distrito de Shinjuku'
    ],
    bestTime: 'Março a Maio e Setembro a Novembro',
    currency: 'Iene Japonês (JPY)'
  },
  {
    id: 'rio',
    name: 'Rio de Janeiro',
    image: 'https://images.unsplash.com/photo-1483729558449-99ef8a8f17da?w=800&h=600&fit=crop',
    description: 'A cidade maravilhosa do Brasil oferece praias deslumbrantes, montanhas imponentes e uma cultura vibrante. Visite o Cristo Redentor, aproveite a vida noturna animada e desfrute da beleza natural carioca.',
    location: 'Brasil',
    highlights: [
      'Cristo Redentor',
      'Praia de Copacabana',
      'Praia de Ipanema',
      'Montanha do Pão de Açúcar',
      'Floresta da Tijuca'
    ],
    bestTime: 'Dezembro a Março (verão)',
    currency: 'Real Brasileiro (BRL)'
  },
  {
    id: 'dubai',
    name: 'Dubai',
    image: 'https://images.unsplash.com/photo-1512453909285-1c09634b2817?w=800&h=600&fit=crop',
    description: 'Uma cidade de luxo e inovação nos Emirados Árabes Unidos. Explore arranha-céus ultramodernos, desertos dourados, praias pristinas e uma vida noturna de classe mundial.',
    location: 'Emirados Árabes Unidos',
    highlights: [
      'Burj Khalifa',
      'Dubai Mall',
      'Palm Jumeirah',
      'Desert Safari',
      'Gold Souk'
    ],
    bestTime: 'Outubro a Abril',
    currency: 'Dirham dos EAU (AED)'
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    image: 'https://images.unsplash.com/photo-1562883676-8c6fbdf482c2?w=800&h=600&fit=crop',
    description: 'A capital da Catalunha combina arquitetura modernista com cultura mediterrânea. Explore a Sagrada Família, aproveite as praias, e desfrute da gastronomia catalã em um ambiente cosmopolita.',
    location: 'Espanha',
    highlights: [
      'Sagrada Família',
      'Park Güell',
      'Basílica de Montserrat',
      'Las Ramblas',
      'Praia de Barcelona'
    ],
    bestTime: 'Maio a Junho e Setembro a Outubro',
    currency: 'Euro (EUR)'
  },
  {
    id: 'sydney',
    name: 'Sydney',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    description: 'A maior cidade australiana é conhecida pela sua ópera icônica, praias magníficas e vida ao ar livre. Aproveite o clima subtropical e a cultura relaxada da Austrália.',
    location: 'Austrália',
    highlights: [
      'Opera House',
      'Harbour Bridge',
      'Bondi Beach',
      'Royal Botanic Gardens',
      'Blue Mountains'
    ],
    bestTime: 'Dezembro a Fevereiro',
    currency: 'Dólar Australiano (AUD)'
  }
];
