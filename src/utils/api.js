const BASE_URL = 'https://fakeapi.platzi.com/api';

async function request(url) {
  if (import.meta.env.DEV) {
    return getMockData(url);
  }

  try {
    const response = await fetch(url);
    if (response.ok) {
      return response.json();
    }
  } catch (error) {
    // ignore fetch errors and fall back to mock data
  }

  return getMockData(url);
}

function getMockData(url) {
  const products = [
    {
      id: 1,
      title: 'Mid-Century Modern Wooden Dining Table',
      price: 249.99,
      description: 'Elegant wooden dining table with a polished mid-century finish.',
      category: { name: 'Furniture' },
      image: 'https://i.imgur.com/DMQHGA0.jpeg',
      rating: { rate: 4.8, count: 132 }
    },
    {
      id: 2,
      title: 'Elegant Golden-Base Stone Top Dining Table',
      price: 329.99,
      description: 'Luxury dining table with a stone top and golden metallic legs.',
      category: { name: 'Furniture' },
      image: 'https://i.imgur.com/NWIJKUj.jpeg',
      rating: { rate: 4.7, count: 104 }
    },
    {
      id: 3,
      title: 'Elegant Solid Wood Dining Table',
      price: 289.99,
      description: 'Solid wood dining table designed with a modern finish.',
      category: { name: 'Furniture' },
      image: 'https://i.imgur.com/4lTaHfF.jpeg',
      rating: { rate: 4.6, count: 88 }
    },
    {
      id: 4,
      title: 'Modern Minimalist Workstation Setup',
      price: 159.99,
      description: 'Contemporary workstation setup for focused productivity.',
      category: { name: 'Electronics' },
      image: 'https://i.imgur.com/3oXNBst.jpeg',
      rating: { rate: 4.5, count: 95 }
    },
    {
      id: 5,
      title: 'Modern Ergonomic Office Chair',
      price: 129.99,
      description: 'Comfortable ergonomic chair designed for long work sessions.',
      category: { name: 'Furniture' },
      image: 'https://i.imgur.com/3dU0m72.jpeg',
      rating: { rate: 4.4, count: 76 }
    },
    {
      id: 6,
      title: 'Futuristic Holographic Soccer Cleats',
      price: 89.99,
      description: 'Eye-catching soccer footwear with a holographic finish.',
      category: { name: 'Toys' },
      image: 'https://i.imgur.com/qNOjJje.jpeg',
      rating: { rate: 4.3, count: 61 }
    },
    {
      id: 7,
      title: 'Rainbow Glitter High Heels',
      price: 79.99,
      description: 'Statement heels with glitter accents and a bold silhouette.',
      category: { name: 'Clothes' },
      image: 'https://i.imgur.com/62gGzeF.jpeg',
      rating: { rate: 4.6, count: 103 }
    },
    {
      id: 8,
      title: 'Chic Summer Denim Espadrille Sandals',
      price: 59.99,
      description: 'Casual denim espadrille sandals for warm-weather style.',
      category: { name: 'Clothes' },
      image: 'https://i.imgur.com/9qrmE1b.jpeg',
      rating: { rate: 4.4, count: 82 }
    },
    {
      id: 9,
      title: 'Vibrant Orange & Blue Running Sneakers',
      price: 99.99,
      description: 'Performance sneakers with bold orange and blue accents.',
      category: { name: 'Clothes' },
      image: 'https://i.imgur.com/hKcMNJs.jpeg',
      rating: { rate: 4.5, count: 110 }
    },
    {
      id: 10,
      title: 'Vibrant Pink Classic Sneakers',
      price: 79.99,
      description: 'Classic sneakers updated with a fresh pink colorway.',
      category: { name: 'Clothes' },
      image: 'https://i.imgur.com/mcW42Gi.jpeg',
      rating: { rate: 4.2, count: 49 }
    }
  ];

  const detailMatch = url.match(/\/products\/(\d+)$/);
  if (detailMatch) {
    const id = Number(detailMatch[1]);
    return products.find((product) => product.id === id) || {
      id,
      title: 'Sample Product',
      price: 29.99,
      description: 'This is a sample product',
      category: { name: 'General' },
      image: 'https://i.imgur.com/DMQHGA0.jpeg'
    };
  }

  if (url.endsWith('/products') || url.endsWith('/products/')) {
    return products;
  }
  
  if (url.includes('/categories')) {
    return [
      { id: 1, name: 'Furniture' },
      { id: 2, name: 'Electronics' },
      { id: 3, name: 'Clothes' },
      { id: 4, name: 'Toys' }
    ];
  }
  
  return [];
}

export async function getProducts() {
  return request(`${BASE_URL}/products/`);
}

export async function getProductById(id) {
  return request(`${BASE_URL}/products/${id}`);
}

export async function getCategories() {
  return request(`${BASE_URL}/categories`);
}
