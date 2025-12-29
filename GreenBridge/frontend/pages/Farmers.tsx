import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { MapPin, Star, Award, Package } from 'lucide-react';
import { productsAPI } from '../services/api';

interface FarmerData {
  farmer: any;
  productCount: number;
  categories: string[];
}

const Farmers = () => {
  const [searchParams] = useSearchParams();
  const [farmers, setFarmers] = useState<FarmerData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState<string>(searchParams.get('specialty') || 'all');

  useEffect(() => {
    fetchFarmers();
  }, []);

  const fetchFarmers = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getAll({});
      const products = response.data?.products || [];
      
      // Group products by farmer
      const farmerMap = new Map<string, FarmerData>();
      
      products.forEach((product: any) => {
        if (product.farmer) {
          const farmerId = product.farmer._id;
          if (!farmerMap.has(farmerId)) {
            farmerMap.set(farmerId, {
              farmer: product.farmer,
              productCount: 0,
              categories: []
            });
          }
          
          const farmerData = farmerMap.get(farmerId)!;
          farmerData.productCount++;
          if (!farmerData.categories.includes(product.category)) {
            farmerData.categories.push(product.category);
          }
        }
      });
      
      setFarmers(Array.from(farmerMap.values()));
    } catch (error) {
      console.error('Error fetching farmers:', error);
      toast.error('Failed to load farmers');
    } finally {
      setLoading(false);
    }
  };

  const specialties = ["All", "Vegetables", "Fruits", "Dairy & Eggs", "Herbs", "Grains & Legumes"];

  const filteredFarmers = selectedFilter === 'all' 
    ? farmers 
    : farmers.filter(f => f.categories.some(c => c.toLowerCase().includes(selectedFilter.toLowerCase().replace(' & ', ''))));

  if (loading) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 dark:bg-gray-700 rounded-xl h-80" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-green-500 text-text-main py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Meet Our Farmers</h1>
          <p className="text-lg md:text-xl text-text-main/90 max-w-2xl mx-auto">
            Connect directly with local farmers who grow your food with care, passion, and sustainable practices.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex mb-6 text-sm font-medium text-text-muted">
          <ol className="inline-flex items-center space-x-2">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><span className="text-gray-400">/</span></li>
            <li aria-current="page" className="text-text-main dark:text-white font-semibold">Farmers</li>
          </ol>
        </nav>

        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-1">{farmers.length}+</div>
            <div className="text-sm text-text-muted">Local Farmers</div>
          </div>
          <div className="bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-1">280+</div>
            <div className="text-sm text-text-muted">Fresh Products</div>
          </div>
          <div className="bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-1">95%</div>
            <div className="text-sm text-text-muted">Organic Certified</div>
          </div>
          <div className="bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-6 text-center">
            <div className="text-3xl font-bold text-primary mb-1">4.8★</div>
            <div className="text-sm text-text-muted">Average Rating</div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex flex-wrap gap-2">
            {specialties.map((specialty) => (
              <button
                key={specialty}
                onClick={() => setSelectedFilter(specialty.toLowerCase())}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedFilter === specialty.toLowerCase()
                    ? 'bg-primary text-text-main'
                    : 'bg-white dark:bg-surface-dark text-text-main dark:text-white border border-border-light dark:border-border-dark hover:border-primary'
                }`}
              >
                {specialty}
              </button>
            ))}
          </div>
          <div className="text-sm text-text-muted">
            Showing {filteredFarmers.length} farmer{filteredFarmers.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Farmers Grid */}
        {filteredFarmers.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-text-muted text-lg mb-4">No farmers found</p>
            <button
              onClick={() => setSelectedFilter('all')}
              className="px-6 py-2 bg-primary hover:bg-green-500 text-text-main font-semibold rounded-lg transition-colors"
            >
              View All Farmers
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {filteredFarmers.map((farmerData) => {
              const farmer = farmerData.farmer;
              return (
                <div
                  key={farmer._id}
                  className="bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark overflow-hidden hover:shadow-xl transition-all group"
                >
                  <div className="relative h-48 overflow-hidden bg-gray-200">
                    {farmer.profileImage ? (
                      <img
                        src={farmer.profileImage}
                        alt={farmer.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-6xl font-bold text-gray-400">
                        {farmer.name?.charAt(0)}
                      </div>
                    )}
                    <span className="absolute top-4 right-4 px-3 py-1 bg-primary text-text-main text-xs font-bold rounded-full">
                      VERIFIED
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-text-main dark:text-white mb-1">{farmer.name}</h3>
                        <p className="text-sm text-text-muted flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {farmer.location || 'Local Farm'}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 bg-yellow-100 dark:bg-yellow-900/30 px-2 py-1 rounded">
                        <Star className="w-4 h-4 text-yellow-600 fill-current" />
                        <span className="text-sm font-bold text-yellow-700 dark:text-yellow-500">4.8</span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                      {farmer.bio || 'Local farmer providing fresh, quality produce to the community.'}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {farmerData.categories.slice(0, 3).map((category, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded"
                        >
                          {category}
                        </span>
                      ))}
                      {farmerData.categories.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs font-medium rounded">
                          +{farmerData.categories.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border-light dark:border-border-dark">
                      <div className="flex items-center gap-4 text-sm text-text-muted">
                        <div className="flex items-center gap-1">
                          <Package className="w-4 h-4" />
                          <span>{farmerData.productCount} products</span>
                        </div>
                      </div>
                      <Link
                        to={`/farmer/${farmer._id}`}
                        className="flex items-center gap-1 px-4 py-2 bg-primary hover:bg-green-500 text-text-main font-semibold rounded-lg transition-colors text-sm"
                      >
                        View Profile
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Farmers;
