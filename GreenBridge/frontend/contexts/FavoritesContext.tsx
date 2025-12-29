import React, { createContext, useState, useContext, useEffect } from 'react';
import { favoritesAPI } from '../services/api';
import toast from 'react-hot-toast';

interface Favorite {
  _id: string;
  product: any;
  createdAt: string;
}

interface FavoritesContextType {
  favorites: Favorite[];
  loading: boolean;
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (productId: string, productName: string) => Promise<void>;
  refreshFavorites: () => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchFavorites();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchFavorites = async () => {
    try {
      const response = await favoritesAPI.getAll();
      setFavorites(response.data?.data?.favorites || []);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const isFavorite = (productId: string): boolean => {
    return favorites.some(fav => fav.product?._id === productId);
  };

  const toggleFavorite = async (productId: string, productName: string) => {
    try {
      if (isFavorite(productId)) {
        await favoritesAPI.remove(productId);
        setFavorites(prev => prev.filter(fav => fav.product?._id !== productId));
        toast.success(`${productName} removed from favorites`);
      } else {
        const response = await favoritesAPI.add(productId);
        const newFavorite = response.data?.data?.favorite;
        if (newFavorite) {
          setFavorites(prev => [newFavorite, ...prev]);
        }
        toast.success(`${productName} added to favorites`);
      }
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to update favorites';
      toast.error(message);
    }
  };

  const refreshFavorites = async () => {
    setLoading(true);
    await fetchFavorites();
  };

  return (
    <FavoritesContext.Provider value={{ favorites, loading, isFavorite, toggleFavorite, refreshFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
