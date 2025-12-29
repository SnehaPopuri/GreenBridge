import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ShoppingCart,
  Heart,
  Truck,
  Shield,
  Plus,
  Minus,
  Star,
} from "lucide-react";
import { productsAPI } from "../services/api";
import { useCart } from "../contexts/CartContext";
import { useFavorites } from "../contexts/FavoritesContext";
import ImageCarousel from "../components/ImageCarousel";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cart, addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [product, setProduct] = useState<any>(null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getById(id!);
      setProduct(response.data.product);

      // Fetch related products
      const relatedResponse = await productsAPI.getAll({
        category: response.data.product.category,
        limit: 4,
      });
      setRelatedProducts(
        relatedResponse.data?.products?.filter((p: any) => p._id !== id) || []
      );
    } catch (error) {
      console.error("Error fetching product:", error);
      toast.error("Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  const isInCart = () => {
    return cart.some((item) => item.product._id === product?._id);
  };

  const handleAddToCart = async () => {
    if (!product) return;

    try {
      await addToCart(product._id, quantity);
      toast.success(`${quantity} ${product.name} added to cart!`);
    } catch (error) {
      toast.error("Failed to add to cart");
    }
  };

  const handleBuyNow = async () => {
    if (!product) return;

    try {
      if (!isInCart()) {
        await addToCart(product._id, quantity);
        toast.success(`${quantity} ${product.name} added to cart!`);
      }
      navigate("/cart");
    } catch (error) {
      toast.error("Failed to process");
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="animate-pulse">
          <div className="lg:grid lg:grid-cols-2 lg:gap-x-12">
            <div className="bg-gray-200 dark:bg-gray-700 rounded-xl h-96" />
            <div className="mt-8 lg:mt-0 space-y-4">
              <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
              <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-text-main dark:text-white mb-4">
          Product Not Found
        </h1>
        <Link
          to="/shop"
          className="text-primary hover:text-green-400 font-medium"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const productImages =
    product.images?.length > 0 ? product.images : ["/placeholder.png"];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-8 flex">
        <ol className="flex items-center space-x-2 text-sm text-text-muted">
          <li>
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/shop" className="hover:text-primary">
              {product.category}
            </Link>
          </li>
          <li>/</li>
          <li
            className="font-medium text-text-main dark:text-white"
            aria-current="page"
          >
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
        {/* Product Gallery */}
        <ImageCarousel
          images={productImages}
          productName={product.name}
          isOrganic={product.isOrganic}
        />

        {/* Product Info */}
        <div className="mt-10 px-0 sm:mt-16 sm:px-0 lg:mt-0">
          <div className="mb-6 border-b border-border-light dark:border-border-dark pb-6">
            <h1 className="text-3xl font-bold tracking-tight text-text-main dark:text-white sm:text-4xl">
              {product.name}
            </h1>
            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center gap-1 text-primary">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-5 h-5 fill-current" />
                ))}
                <span className="ml-2 text-sm font-medium text-text-main dark:text-gray-300">
                  4.8 (124 reviews)
                </span>
              </div>
              <div className="h-4 w-px bg-gray-300 dark:bg-gray-700"></div>
              {product.stock > 0 ? (
                <span className="text-sm font-medium text-green-600 dark:text-green-400">
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="text-sm font-medium text-red-600 dark:text-red-400">
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-baseline gap-3">
              <p className="text-3xl font-bold tracking-tight text-text-main dark:text-white">
                ${product.price.toFixed(2)}
              </p>
              <p className="text-lg text-gray-500 dark:text-gray-400">
                / {product.unit}
              </p>
              {product.isOrganic && (
                <span className="ml-2 rounded-md bg-green-50 dark:bg-green-900/20 px-2 py-1 text-sm font-medium text-green-700 dark:text-green-300">
                  Organic
                </span>
              )}
              {product.isLocal && (
                <span className="ml-2 rounded-md bg-blue-50 dark:bg-blue-900/20 px-2 py-1 text-sm font-medium text-blue-700 dark:text-blue-300">
                  Local
                </span>
              )}
            </div>
            <p className="mt-4 text-base text-gray-600 dark:text-gray-300">
              {product.description ||
                "Fresh produce directly from the farm to your table."}
            </p>
          </div>

          {/* Quality Badges */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2 rounded-lg border border-border-light dark:border-border-dark p-3">
              <Truck className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs font-medium text-text-main dark:text-white">
                  Fast Delivery
                </p>
                <p className="text-xs text-text-muted">24-48 hours</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border-light dark:border-border-dark p-3">
              <Shield className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs font-medium text-text-main dark:text-white">
                  Quality Guarantee
                </p>
                <p className="text-xs text-text-muted">Farm fresh</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center rounded-lg border border-border-light dark:border-border-dark">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-gray-600 dark:text-gray-300 hover:text-primary"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="number"
                  readOnly
                  value={quantity}
                  className="w-12 border-0 bg-transparent text-center font-medium text-text-main dark:text-white focus:ring-0"
                />
                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  className="px-4 py-3 text-gray-600 dark:text-gray-300 hover:text-primary"
                  disabled={quantity >= product.stock}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={() => toggleFavorite(product._id, product.name)}
                className={`rounded-lg border px-4 py-3 transition-all ${
                  isFavorite(product._id)
                    ? 'border-red-300 bg-red-50 dark:bg-red-900/30 dark:border-red-700'
                    : 'border-border-light dark:border-border-dark hover:bg-surface-light dark:hover:bg-surface-dark'
                }`}
              >
                <Heart 
                  className={`w-5 h-5 transition-colors ${
                    isFavorite(product._id)
                      ? 'text-red-500 fill-red-500'
                      : 'text-gray-600 dark:text-gray-300'
                  }`}
                />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {isInCart() ? (
                <button
                  disabled
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-8 py-3 text-base font-bold cursor-not-allowed"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Already in Cart
                </button>
              ) : (
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-surface-light dark:bg-surface-dark border-2 border-primary px-8 py-3 text-base font-bold text-primary hover:bg-primary hover:text-text-main transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
              )}
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 text-base font-bold text-text-main shadow-sm hover:bg-green-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-5 h-5" />
                Buy Now
              </button>
            </div>
          </div>

          {/* Farmer Info */}
          {product.farmer && (
            <div className="mt-8 rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark p-4 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center text-xl overflow-hidden">
                  {product.farmer.profileImage ? (
                    <img
                      src={product.farmer.profileImage}
                      alt={product.farmer.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl">
                      {product.farmer.name?.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-text-main dark:text-white">
                    {product.farmer.name || "Farm"}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {product.farmer.location || "Local Farmer"}
                  </p>
                </div>
                <Link
                  to={`/farmers?farmer=${product.farmer._id}`}
                  className="text-sm font-medium text-primary hover:text-green-400"
                >
                  View Profile
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-16 sm:mt-24">
        <div className="border-b border-border-light dark:border-border-dark">
          <nav className="-mb-px flex space-x-8">
            {["Description", "Nutritional Info", "Shipping Policy"].map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase())}
                  className={`border-b-2 py-4 px-1 text-sm font-medium ${
                    activeTab === tab.toLowerCase()
                      ? "border-primary text-primary"
                      : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400"
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </nav>
        </div>
        <div className="py-8 text-gray-600 dark:text-gray-300">
          {activeTab === "description" && (
            <>
              <h3 className="text-lg font-bold text-text-main dark:text-white mb-4">
                About {product.name}
              </h3>
              <p className="mb-4">
                {product.description ||
                  "Fresh, high-quality produce from local farms."}
              </p>
              <p>
                Harvested at peak ripeness to ensure maximum flavor and
                nutrition.
              </p>
            </>
          )}
          {activeTab === "nutritional info" && (
            <>
              <h3 className="text-lg font-bold text-text-main dark:text-white mb-4">
                Nutritional Information
              </h3>
              <p>
                Rich in vitamins, minerals, and natural goodness. Perfect for a
                healthy lifestyle.
              </p>
            </>
          )}
          {activeTab === "shipping policy" && (
            <>
              <h3 className="text-lg font-bold text-text-main dark:text-white mb-4">
                Shipping & Delivery
              </h3>
              <p className="mb-2">• Free shipping on orders over $50</p>
              <p className="mb-2">• Delivery within 24-48 hours</p>
              <p>• Fresh produce guarantee or your money back</p>
            </>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6">
            Related Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <Link
                key={p._id}
                to={`/product/${p._id}`}
                className="group bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl overflow-hidden hover:shadow-md transition-all"
              >
                <div className="aspect-[4/3] relative overflow-hidden bg-gray-200">
                  <img
                    src={p.images?.[0] || "/placeholder.png"}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-text-main dark:text-white line-clamp-1">
                    {p.name}
                  </h3>
                  <div className="mt-2 flex justify-between items-center">
                    <span className="font-bold">${p.price.toFixed(2)}</span>
                    <div className="rounded-full bg-primary/20 p-2 text-primary hover:bg-primary hover:text-text-main transition-colors">
                      <Plus className="w-4 h-4 font-bold" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
