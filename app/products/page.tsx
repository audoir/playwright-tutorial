'use client';

import Link from 'next/link';
import { useState } from 'react';

const products = [
  { id: 1, name: 'Wireless Headphones', price: 99.99, category: 'Electronics', image: '🎧', inStock: true },
  { id: 2, name: 'Smart Watch', price: 199.99, category: 'Electronics', image: '⌚', inStock: true },
  { id: 3, name: 'Coffee Maker', price: 79.99, category: 'Home', image: '☕', inStock: false },
  { id: 4, name: 'Running Shoes', price: 129.99, category: 'Sports', image: '👟', inStock: true },
  { id: 5, name: 'Laptop Stand', price: 49.99, category: 'Office', image: '💻', inStock: true },
  { id: 6, name: 'Water Bottle', price: 24.99, category: 'Sports', image: '🍶', inStock: true },
];

const categories = ['All', 'Electronics', 'Home', 'Sports', 'Office'];

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [cart, setCart] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = searchTerm === '' || product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price') return a.price - b.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  const addToCart = (productId: number) => {
    setCart([...cart, productId]);
  };

  const removeFromCart = (productId: number) => {
    setCart(cart.filter(id => id !== productId));
  };

  const isInCart = (productId: number) => cart.includes(productId);

  const handleSearch = () => {
    // Search is handled automatically through the searchTerm state
    // This function can be used for additional search logic if needed
  };

  const clearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="text-2xl font-bold text-indigo-600" data-testid="logo">
              TestShop
            </Link>
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-indigo-600" data-testid="nav-home">
                Home
              </Link>
              <Link href="/products" className="text-indigo-600 font-semibold" data-testid="nav-products">
                Products
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-indigo-600" data-testid="nav-about">
                About
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-indigo-600" data-testid="nav-contact">
                Contact
              </Link>
              <Link href="/login" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700" data-testid="nav-login">
                Login
              </Link>
              <div className="relative">
                <span className="bg-red-500 text-white rounded-full px-2 py-1 text-xs" data-testid="cart-count">
                  {cart.length}
                </span>
                <span className="ml-2" data-testid="cart-icon">🛒</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8" data-testid="page-title">
          Our Products
        </h1>

        {/* Filters and Sort */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            <span className="text-gray-700 font-medium">Category:</span>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedCategory === category
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
                data-testid={`category-${category.toLowerCase()}`}
              >
                {category}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="text-gray-700 font-medium">Sort by:</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              data-testid="sort-select"
            >
              <option value="name">Name</option>
              <option value="price">Price</option>
            </select>
          </div>
        </div>

        {/* Search Results Info */}
        {searchTerm && (
          <div className="mb-4 text-gray-600" data-testid="search-results-info">
            Found {sortedProducts.length} product{sortedProducts.length !== 1 ? 's' : ''} matching "{searchTerm}"
          </div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="product-grid">
          {sortedProducts.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden" data-testid={`product-${product.id}`}>
              <div className="p-6">
                <div className="text-6xl text-center mb-4">{product.image}</div>
                <h3 className="text-xl font-semibold mb-2" data-testid={`product-name-${product.id}`}>
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-2" data-testid={`product-category-${product.id}`}>
                  {product.category}
                </p>
                <p className="text-2xl font-bold text-indigo-600 mb-4" data-testid={`product-price-${product.id}`}>
                  ${product.price}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    product.inStock 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`} data-testid={`product-stock-${product.id}`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                  
                  {product.inStock && (
                    <button
                      onClick={() => isInCart(product.id) ? removeFromCart(product.id) : addToCart(product.id)}
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        isInCart(product.id)
                          ? 'bg-red-600 text-white hover:bg-red-700'
                          : 'bg-indigo-600 text-white hover:bg-indigo-700'
                      }`}
                      data-testid={`add-to-cart-${product.id}`}
                    >
                      {isInCart(product.id) ? 'Remove' : 'Add to Cart'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-12" data-testid="no-products">
            <p className="text-gray-500 text-lg">No products found in this category.</p>
          </div>
        )}

        {/* Search Section */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4" data-testid="search-title">
            Search Products
          </h2>
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              data-testid="search-input"
            />
            <button
              onClick={handleSearch}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              data-testid="search-button"
            >
              Search
            </button>
            {searchTerm && (
              <button
                onClick={clearSearch}
                className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                data-testid="clear-search-button"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
