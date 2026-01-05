import { useEffect, useState } from 'react';
import { supabase, Restaurant } from '../lib/supabase';
import { Star, Clock, DollarSign } from 'lucide-react';

interface RestaurantListProps {
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

export default function RestaurantList({ onSelectRestaurant }: RestaurantListProps) {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const { data, error } = await supabase
        .from('restaurants')
        .select('*')
        .order('rating', { ascending: false });

      if (error) throw error;
      setRestaurants(data || []);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {restaurants.map((restaurant) => (
        <div
          key={restaurant.id}
          onClick={() => onSelectRestaurant(restaurant)}
          className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden transform hover:-translate-y-1"
        >
          <div className="relative h-48 overflow-hidden">
            <img
              src={restaurant.image_url}
              alt={restaurant.name}
              className="w-full h-full object-cover"
            />
            {!restaurant.is_open && (
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <span className="text-white font-semibold text-lg">Closed</span>
              </div>
            )}
          </div>

          <div className="p-5">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{restaurant.name}</h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{restaurant.description}</p>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1 text-yellow-500">
                <Star size={16} fill="currentColor" />
                <span className="font-semibold text-gray-800">{restaurant.rating}</span>
              </div>

              <div className="flex items-center gap-1 text-gray-600">
                <Clock size={16} />
                <span>{restaurant.delivery_time}</span>
              </div>

              <div className="flex items-center gap-1 text-gray-600">
                <DollarSign size={16} />
                <span>${restaurant.delivery_fee}</span>
              </div>
            </div>

            {restaurant.min_order > 0 && (
              <div className="mt-3 pt-3 border-t border-gray-100">
                <span className="text-xs text-gray-500">
                  Min. order: ${restaurant.min_order}
                </span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}