const API_URL = 'https://fakestoreapi.com/products';

export async function getProducts(signal) {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}