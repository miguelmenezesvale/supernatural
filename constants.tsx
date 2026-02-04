
import { Product, Collection, BlogPost } from './types';

/**
 * CONFIGURAÇÃO SHOPIFY (HEADLESS)
 * 
 * 1. domain: Encontre em Definições > Domínios (ex: a-sua-loja.myshopify.com)
 * 2. storefrontAccessToken: Encontre no Canal de Vendas "Headless" > Storefront API tokens
 */
export const SHOPIFY_CONFIG = {
  domain: 'supernatural-9555.myshopify.com', 
  storefrontAccessToken: 'e2818b5f50ba09ff15c988d65c204c17', 
  apiVersion: '2024-04'
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'magnesio',
    name: 'Óleo de Magnésio Transdérmico',
    category: 'Bem-estar',
    price: 19.90,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5IgqLy3FVNh6zna2e02FnJyQr-48TcuWjPly0sRMhpa86ndmUOoXr-8t-7i941nEwk24b1WVSPedMYaPiwDZnKn1TBH0BqaHmdmWwSMPO0-ajqWnM-Bndd5GTNM01LqivZG-4VOJljpMgmAYEzjowK7jKA5D3rFgYYUMzsPwbgVojdYuvUjXIMpQn7c_lDu_EszEr1P-jYbyW_pFpJkQsvhHJlD0dcRzJqUzaJvUAxaHfwLwsKL4I51DDX8QJc7_bGGjNWVFYQEhN',
    description: 'Uma solução pura e concentrada para absorção imediata. Formulado para promover um sono profundo e acelerar a recuperação muscular após o esforço físico.',
    tag: 'Pureza Garantida',
    inStock: true
  },
  {
    id: 'vitamina-c',
    name: 'Vitamina C Lipossomal',
    category: 'Imunidade',
    price: 38.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfKFVG7vdZEEgBusAYC0GmFtAuCtsOVbr8jpL0Nxp2GN5q44INeQPQE12w2MvGOnS-wVpIisahxlFEeFzs6EOzMUXGxqe3J4A3hBSWoHfgnlnqVJ7My2uxet4OZ1gBgetNvwIOhgyD3E3gf8g-SzNGdL6ZGgARTVNPB2Q5N5PSrMXuBkEXMNJDzbwkGQYzbbu_7tkC7rJVNNo97d1uE6l1XcenG18RVlAmXA6W3Eyincta0NWfYeTpaqumRI5KaNYoU4zGD1xQn134',
    description: 'Alta biodisponibilidade para suporte imunitário máximo.',
    tag: 'Bestseller',
    inStock: true
  },
  {
    id: 'omega-3',
    name: 'Ómega 3 Ultra Puro',
    category: 'Cardiovascular',
    price: 32.00,
    image: 'https://picsum.photos/seed/omega/800/1000',
    description: 'Ácidos gordos essenciais para a saúde do coração e função cerebral.',
    tag: 'Essencial',
    inStock: true
  },
  {
    id: 'nootropico',
    name: 'Focus Complex Nootrópico',
    category: 'Memória',
    price: 45.00,
    image: 'https://picsum.photos/seed/brain/800/1000',
    description: 'Mistura botânica para clareza mental e concentration prolongada.',
    tag: 'Novo',
    inStock: true
  },
  {
    id: 'zinco',
    name: 'Complexo de Zinco Ativo',
    category: 'Imunidade',
    price: 22.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWbf3qBejXbTZ3-LGWHipJYLRJKVJnrbUCyW1VpGjb5nGh_PopSw5G-0W0XRU5YzZZ9aFw4UluUR4HBM0rKURe0ZoDSSLzm9BD7guM1DSFy-Zt1vwfvBz2vVRSuK4CZ4BnsA8qlarfMFfZFhSwtbRJixmYANL83PuFgJ-33JOu-7FgPVXWe7rborD7FnEHMWV-86SvDAux0jyKQ6-v0nNRhGpEJuQ5Qp9lYYlJpoEYqANGw2ahCgJWfOivY_CkaslcpHsfTClqv1_2',
    description: 'Suporte mineral essencial para a imunidade e metabolismo.',
    tag: 'Novo',
    inStock: true
  },
  {
    id: 'eternal-glow',
    name: 'Óleo Facial Eternal Glow',
    category: 'Cuidados de Pele',
    price: 58.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWbf3qBejXbTZ3-LGWHipJYLRJKVJnrbUCyW1VpGjb5nGh_PopSw5G-0W0XRU5YzZZ9aFw4UluUR4HBM0rKURe0ZoDSSLzm9BD7guM1DSFy-Zt1vwfvBz2vVRSuK4CZ4BnsA8qlarfMFfZFhSwtbRJixmYANL83PuFgJ-33JOu-7FgPVXWe7rborD7FnEHMWV-86SvDAux0jyKQ6-v0nNRhGpEJuQ5Qp9lYYlJpoEYqANGw2ahCgJWfOivY_CkaslcpHsfTClqv1_2',
    description: 'Nutrição botânica profunda para uma pele radiante.',
    inStock: true
  }
];

export const MOCK_COLLECTIONS: Collection[] = [
  {
    id: 'cardiovascular',
    name: 'Saúde Cardiovascular',
    description: 'Fortaleça o seu coração com o poder antioxidante das plantas mais ricas da natureza.',
    image: 'https://picsum.photos/seed/cardio/800/500'
  },
  {
    id: 'imunidade',
    name: 'Imunidade',
    description: 'Escudo natural para enfrentar os desafios de cada estação com resiliência máxima.',
    image: 'https://picsum.photos/seed/immune/800/500'
  },
  {
    id: 'bem-estar',
    name: 'Bem-Estar',
    description: 'Equilíbrio holístico através de rituais diários que nutrem corpo e mente.',
    image: 'https://picsum.photos/seed/wellness/800/500'
  }
];

export const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    id: 'despertar-sensorial',
    title: 'O Despertar Sensorial: Como as ervas adaptogénicas transformam a rotina matinal',
    category: 'Rituais',
    excerpt: 'Descubra como integrar misturas botânicas milenares para encontrar foco e clareza desde o primeiro momento do dia.',
    date: '12 Mai 2024',
    readTime: '8 min',
    image: 'https://picsum.photos/seed/morning/800/600',
    author: 'Catarina Silva'
  },
  {
    id: 'guia-magnesio',
    title: 'Guia do Magnésio: A ciência por trás do relaxamento profundo',
    category: 'Ingredientes',
    excerpt: 'Aprenda tudo sobre este mineral essencial e como ele pode revolucionar o seu descanso.',
    date: '15 Mai 2024',
    readTime: '6 min',
    image: 'https://picsum.photos/seed/mag/800/600',
    author: 'André Santos'
  }
];
