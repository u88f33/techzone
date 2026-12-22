const API_URL = "https://dummyjson.com";

// Reusable fetch function
async function fetchData(endpoint) {
  try {
    const response = await fetch(`${API_URL}${endpoint}`);

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    return response.json();
  } catch ( err ) {
    console.log( `Error: ${ err }` );
    return err;
  }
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

// Get all available product categories
export async function getAllCategories() {
  return fetchData("/products/category-list");
}

// Get featured electronics products
export async function getFeaturedProducts() {
  const categories = [
    "smartphones",
    "laptops",
    "tablets",
    "mobile-accessories",
  ];


  const results = await Promise.all(
    categories.map((category) =>
      getProductsByCategory(category)
    )
  );

  return results
    .flatMap((result) => result.products)
    .slice(0, 4);
}
