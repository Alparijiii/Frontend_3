export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

export const dummyProducts: Product[] = [
  {
    id: 1,
    name: "Mie Ayam",
    price: 10000,
    image: "src/public/mie ayam.jpg",
    description: "Mie Ayam Thok."
  },
  {
    id: 2,
    name: "Bakso",
    price: 15000,
    image: "src/public/bakso.jpg",
    description: "Bakso Thok."
  },
  {
    id: 3,
    name: "Es Teh",
    price: 4000,
    image: "src/public/es teh.jpg",
    description: "Es Teh Maniezzz."
  }
];
