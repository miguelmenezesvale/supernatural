
import { SHOPIFY_CONFIG } from './constants';
import { Product } from './types';

const GQL_PRODUCTS = `
  query getProducts($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          title
          description
          productType
          availableForSale
          handle
          priceRange {
            minVariantPrice {
              amount
            }
          }
          images(first: 1) {
            edges {
              node {
                url
              }
            }
          }
          variants(first: 1) {
            edges {
              node {
                id
              }
            }
          }
        }
      }
    }
  }
`;

const GQL_SINGLE_PRODUCT = `
  query getProduct($id: ID!) {
    product(id: $id) {
      id
      title
      description
      productType
      availableForSale
      priceRange {
        minVariantPrice {
          amount
        }
      }
      images(first: 4) {
        edges {
          node {
            url
          }
        }
      }
      variants(first: 1) {
        edges {
          node {
            id
          }
        }
      }
    }
  }
`;

function mapShopifyProduct(node: any): Product {
  return {
    id: node.id.split('/').pop(),
    name: node.title,
    category: node.productType || 'Geral',
    price: parseFloat(node.priceRange.minVariantPrice.amount),
    image: node.images.edges[0]?.node.url || 'https://via.placeholder.com/800x1000',
    description: node.description,
    inStock: node.availableForSale,
    variantId: node.variants?.edges[0]?.node.id
  };
}

export async function fetchShopifyProducts(): Promise<Product[]> {
  if (SHOPIFY_CONFIG.storefrontAccessToken === 'COLE_AQUI_O_SEU_TOKEN' || !SHOPIFY_CONFIG.storefrontAccessToken) {
    return [];
  }

  try {
    const response = await fetch(`https://${SHOPIFY_CONFIG.domain}/api/${SHOPIFY_CONFIG.apiVersion}/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': SHOPIFY_CONFIG.storefrontAccessToken,
      },
      body: JSON.stringify({
        query: GQL_PRODUCTS,
        variables: { first: 20 },
      }),
    });

    const { data } = await response.json();
    return data.products.edges.map(({ node }: any) => mapShopifyProduct(node));
  } catch (error) {
    console.error('Erro Shopify:', error);
    return [];
  }
}

export async function fetchShopifyProductById(id: string): Promise<Product | null> {
  try {
    const fullId = id.startsWith('gid://') ? id : `gid://shopify/Product/${id}`;
    const response = await fetch(`https://${SHOPIFY_CONFIG.domain}/api/${SHOPIFY_CONFIG.apiVersion}/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': SHOPIFY_CONFIG.storefrontAccessToken,
      },
      body: JSON.stringify({
        query: GQL_SINGLE_PRODUCT,
        variables: { id: fullId },
      }),
    });

    const { data } = await response.json();
    return data.product ? mapShopifyProduct(data.product) : null;
  } catch (error) {
    console.error('Erro ao buscar produto:', error);
    return null;
  }
}

export async function createCheckout(variantId: string, quantity: number) {
  const query = `
    mutation checkoutCreate($input: CheckoutCreateInput!) {
      checkoutCreate(input: $input) {
        checkout {
          webUrl
        }
      }
    }
  `;

  try {
    const response = await fetch(`https://${SHOPIFY_CONFIG.domain}/api/${SHOPIFY_CONFIG.apiVersion}/graphql.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': SHOPIFY_CONFIG.storefrontAccessToken,
      },
      body: JSON.stringify({
        query,
        variables: {
          input: {
            lineItems: [{ variantId, quantity }]
          }
        },
      }),
    });

    const { data } = await response.json();
    return data.checkoutCreate.checkout.webUrl;
  } catch (error) {
    console.error('Erro ao criar checkout:', error);
    return null;
  }
}
