const API_URL = "https://dummyjson.com";

// Reusable fetch function
async function fetchData(endpoint) {
  const response = await fetch(`${API_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  return response.json();
}

// Get all products
export async function getAllProducts() {
  return fetchData("/products");
}

// Get a single product by ID
export async function getProductById(id) {
  return fetchData(`/products/${id}`);
}

// Get products by category
export async function getProductsByCategory(category) {
  return fetchData(
    `/products/category/${encodeURIComponent(category)}`
  );
}

// Search products
export async function searchProducts(query) {
  return fetchData(
    `/products/search?q=${encodeURIComponent(query)}`
  );
}
