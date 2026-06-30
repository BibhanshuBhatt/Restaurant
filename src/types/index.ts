export type DishCategory =
  | 'Pizza'
  | 'Pasta'
  | 'Burgers'
  | 'Indian'
  | 'Chinese'
  | 'Desserts'
  | 'Drinks';

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  category: DishCategory;
  image: string;
  course: string;
}

export interface ChefMember {
  id: string;
  name: string;
  position: string;
  experience: string;
  image: string;
  bio: string;
  social: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface DiningExperience {
  id: string;
  title: string;
  description: string;
  capacity: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  review: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  span: 'tall' | 'wide' | 'normal';
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
}
