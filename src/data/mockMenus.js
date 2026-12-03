import burgerImage from '../assets/img-menu/hamburber.png'
import friesImage from '../assets/img-menu/batata.jpg'
import pastelImage from '../assets/img-menu/pastel.png'
import cokeCanImage from '../assets/img-menu/coca-lata.png'
import cokeBottleImage from '../assets/img-menu/coca-garrafinha.png'
import cokeFamilyImage from '../assets/img-menu/coca-2l.png'

export const mockMenus = [
  {
    id: 'mock-burger',
    title: 'Hambúrguer da casa',
    description: 'Hambúrguer artesanal com queijo, salada e molho da casa.',
    price: '29,90',
    category: 'Lanches',
    image: burgerImage,
  },
  {
    id: 'mock-fries',
    title: 'Batata frita',
    description: 'Porção de batatas douradas e crocantes.',
    price: '18,00',
    category: 'Porções',
    image: friesImage,
  },
  {
    id: 'mock-pastel',
    title: 'Pastel',
    description: 'Pastel crocante preparado na hora.',
    price: '12,00',
    category: 'Salgados',
    image: pastelImage,
  },
  {
    id: 'mock-coke-can',
    title: 'Refrigerante lata',
    description: 'Lata gelada de refrigerante.',
    price: '7,00',
    category: 'Bebidas',
    image: cokeCanImage,
  },
  {
    id: 'mock-coke-bottle',
    title: 'Refrigerante garrafinha',
    description: 'Garrafinha individual de refrigerante.',
    price: '9,00',
    category: 'Bebidas',
    image: cokeBottleImage,
  },
  {
    id: 'mock-coke-family',
    title: 'Refrigerante 2 litros',
    description: 'Garrafa para compartilhar.',
    price: '15,00',
    category: 'Bebidas',
    image: cokeFamilyImage,
  },
]
