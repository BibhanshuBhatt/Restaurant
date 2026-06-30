import type {
  Dish,
  ChefMember,
  DiningExperience,
  Testimonial,
  GalleryImage,
  WhyChooseUsItem,
  DishCategory,
} from '../types';

export const RESTAURANT = {
  name: 'EMBER & ASH',
  tagline: 'A Tasting House',
  phone: '+1 (212) 555-0194',
  email: 'reservations@emberandash.com',
  address: '214 Hudson Street, Tribeca, New York, NY 10013',
  hours: [
    { day: 'Tuesday — Thursday', time: '5:30 PM – 10:30 PM' },
    { day: 'Friday — Saturday', time: '5:30 PM – 11:30 PM' },
    { day: 'Sunday', time: '5:00 PM – 9:30 PM' },
    { day: 'Monday', time: 'Closed' },
  ],
  social: {
    instagram: '#',
    facebook: '#',
    twitter: '#',
    youtube: '#',
  },
};

export const CATEGORIES: DishCategory[] = [
  'Pizza',
  'Pasta',
  'Burgers',
  'Indian',
  'Chinese',
  'Desserts',
  'Drinks',
];

export const DISHES: Dish[] = [
  {
    id: 'd1',
    name: 'Charred Fig & Burrata Pizza',
    description: 'Smoked mozzarella, honeyed figs, prosciutto di Parma, wild oregano',
    price: 28,
    rating: 4.9,
    category: 'Pizza',
    course: 'I.',
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd2',
    name: 'Black Truffle Tartufo Pizza',
    description: 'Fontina, wild mushroom duxelles, shaved black truffle, thyme oil',
    price: 34,
    rating: 5.0,
    category: 'Pizza',
    course: 'I.',
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd3',
    name: 'Squid Ink Tagliatelle',
    description: 'Seared scallops, chili butter, bottarga, micro fennel',
    price: 36,
    rating: 4.8,
    category: 'Pasta',
    course: 'II.',
    image:
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd4',
    name: 'Wild Boar Pappardelle',
    description: 'Slow-braised ragu, pecorino di fossa, crisped sage',
    price: 32,
    rating: 4.7,
    category: 'Pasta',
    course: 'II.',
    image:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd5',
    name: 'Dry-Aged Wagyu Smash',
    description: '90-day dry-aged beef, smoked gruyère, charred onion jam, brioche',
    price: 30,
    rating: 4.9,
    category: 'Burgers',
    course: 'III.',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd6',
    name: 'Smoked Lamb Burger',
    description: 'Harissa aioli, pickled shallot, goat cheese, rosemary salt fries',
    price: 27,
    rating: 4.6,
    category: 'Burgers',
    course: 'III.',
    image:
      'https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd7',
    name: 'Tandoori Embered Lamb Chops',
    description: 'Charred over open flame, saffron yogurt, pomegranate, mint',
    price: 38,
    rating: 5.0,
    category: 'Indian',
    course: 'IV.',
    image:
      'https://images.unsplash.com/photo-1585937421612-70a008356c36?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd8',
    name: 'Slow Butter Chicken',
    description: 'Smoked tomato, fenugreek cream, charcoal naan',
    price: 26,
    rating: 4.8,
    category: 'Indian',
    course: 'IV.',
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd9',
    name: 'Peking Duck Two Ways',
    description: 'Lacquered breast, confit leg, scallion pancake, hoisin reduction',
    price: 42,
    rating: 4.9,
    category: 'Chinese',
    course: 'V.',
    image:
      'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd10',
    name: 'Charcoal Wok Fried Rice',
    description: 'Smoked jasmine rice, XO sauce, crisp shallot, quail egg',
    price: 22,
    rating: 4.6,
    category: 'Chinese',
    course: 'V.',
    image:
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd11',
    name: 'Burnt Basque Cheesecake',
    description: 'Caramelized crust, vanilla bean, charred citrus compote',
    price: 16,
    rating: 5.0,
    category: 'Desserts',
    course: 'VI.',
    image:
      'https://images.unsplash.com/photo-1567171466295-4afa63d45416?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd12',
    name: 'Dark Chocolate Ember Tart',
    description: '72% Valrhona, smoked sea salt, espresso crémeux',
    price: 17,
    rating: 4.9,
    category: 'Desserts',
    course: 'VI.',
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd13',
    name: 'Smoked Old Fashioned',
    description: 'Applewood bourbon, charred orange, bitters, embered ice',
    price: 19,
    rating: 4.8,
    category: 'Drinks',
    course: 'VII.',
    image:
      'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'd14',
    name: 'Saffron Negroni',
    description: 'Saffron-infused gin, Campari, sweet vermouth, blood orange twist',
    price: 18,
    rating: 4.7,
    category: 'Drinks',
    course: 'VII.',
    image:
      'https://images.unsplash.com/photo-1551751299-1b51cab2694c?auto=format&fit=crop&w=900&q=80',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'w1',
    title: 'Fire-Forward Ingredients',
    description:
      'Produce sourced within 48 hours of harvest, finished over live oak and applewood embers.',
  },
  {
    id: 'w2',
    title: 'Award-Winning Kitchen',
    description:
      'Helmed by chefs trained across three Michelin-starred kitchens in Paris, Tokyo, and New York.',
  },
  {
    id: 'w3',
    title: 'Candlelit Dining Room',
    description:
      'An intimate twenty-eight seat room lit entirely by flame, copper, and low amber light.',
  },
  {
    id: 'w4',
    title: 'Considered Pacing',
    description:
      'Each course arrives precisely timed to the rhythm of the room — never rushed, never delayed.',
  },
  {
    id: 'w5',
    title: 'Organic & Foraged',
    description:
      'Wild mushrooms, herbs, and greens foraged weekly from upstate partner farms.',
  },
  {
    id: 'w6',
    title: 'Live Vinyl & Strings',
    description:
      'A rotating cellist and late-night vinyl set accompany the dining room after 9 PM.',
  },
];

export const DINING_EXPERIENCES: DiningExperience[] = [
  {
    id: 'e1',
    title: 'Family Dining',
    description: 'Warm, generous tables built for sharing platters and long evenings together.',
    capacity: 'Up to 8 guests',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'e2',
    title: 'Romantic Dining',
    description: 'Candlelit corner tables beneath low amber light, reserved for two.',
    capacity: 'Up to 2 guests',
    image:
      'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'e3',
    title: 'Outdoor Terrace',
    description: 'Heated stone terrace overlooking the herb garden and open fire pit.',
    capacity: 'Up to 40 guests',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'e4',
    title: 'The Ember Lounge (VIP)',
    description: 'A private smoked-glass lounge with its own hearth and sommelier service.',
    capacity: 'Up to 12 guests',
    image:
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'e5',
    title: 'Private Chef\u2019s Table',
    description: 'Seated at the pass, watching the brigade plate your tasting menu live.',
    capacity: 'Up to 6 guests',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
  },
];

export const CHEFS: ChefMember[] = [
  {
    id: 'c1',
    name: 'Julien Marchetti',
    position: 'Executive Chef',
    experience: '19 years',
    bio: 'Formerly of L\u2019Atelier in Lyon, Julien built Ember & Ash\u2019s live-fire philosophy from the ground up.',
    image:
      'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80',
    social: { instagram: '#', twitter: '#', linkedin: '#' },
  },
  {
    id: 'c2',
    name: 'Hana Watanabe',
    position: 'Head Pastry Chef',
    experience: '12 years',
    bio: 'Trained in Tokyo and Copenhagen, Hana brings precision and restraint to every plated dessert.',
    image:
      'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=600&q=80',
    social: { instagram: '#', linkedin: '#' },
  },
  {
    id: 'c3',
    name: 'Marcus Bellweather',
    position: 'Sous Chef',
    experience: '9 years',
    bio: 'Marcus oversees the open hearth, where every protein on the menu meets live oak and ash.',
    image:
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80',
    social: { instagram: '#', twitter: '#' },
  },
  {
    id: 'c4',
    name: 'Priya Nair',
    position: 'Chef de Cuisine',
    experience: '14 years',
    bio: 'Priya leads the Indian and South Asian-inspired courses, rooted in family recipes from Kerala.',
    image:
      'https://images.unsplash.com/photo-1595257841889-4b1da0a82731?auto=format&fit=crop&w=600&q=80',
    social: { instagram: '#', linkedin: '#' },
  },
];

export const GALLERY: GalleryImage[] = [
  {
    id: 'g1',
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
    alt: 'Candlelit dining room',
    span: 'tall',
  },
  {
    id: 'g2',
    src: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80',
    alt: 'Plated tasting course',
    span: 'normal',
  },
  {
    id: 'g3',
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80',
    alt: 'Outdoor terrace at dusk',
    span: 'wide',
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=900&q=80',
    alt: 'Chef plating at the pass',
    span: 'normal',
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&w=900&q=80',
    alt: 'Open flame grill',
    span: 'tall',
  },
  {
    id: 'g6',
    src: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80',
    alt: 'Wine cellar selection',
    span: 'normal',
  },
  {
    id: 'g7',
    src: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80',
    alt: 'Intimate table for two',
    span: 'wide',
  },
  {
    id: 'g8',
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
    alt: 'Dining room ambiance',
    span: 'normal',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Eleanor Whitfield',
    role: 'Food & Wine Magazine',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review:
      'Every course felt like it had been considered for hours. The lamb chops alone are worth crossing the city for.',
  },
  {
    id: 't2',
    name: 'David Okafor',
    role: 'Regular Guest',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review:
      'The Ember Lounge is the most romantic room in Tribeca. We celebrate every anniversary here now.',
  },
  {
    id: 't3',
    name: 'Sophia Lindqvist',
    role: 'Private Dining Client',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review:
      'We hosted our entire engagement dinner at the chef\u2019s table. Watching the brigade work live is unforgettable.',
  },
  {
    id: 't4',
    name: 'Marcus Tan',
    role: 'Local Critic',
    image:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    review:
      'Restraint is rare in fine dining right now. Ember & Ash knows exactly when to stop seasoning.',
  },
];
