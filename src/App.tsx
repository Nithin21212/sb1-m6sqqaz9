import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Auth from './components/Auth';
import Header from './components/Header';
import RestaurantList from './components/RestaurantList';
import Menu from './components/Menu';
import Cart from './components/Cart';
import Orders from './components/Orders';
import { Restaurant } from './lib/supabase';

function MainApp() {
  const { user, loading } = useAuth();
  const [currentView, setCurrentView] = useState<'restaurants' | 'menu' | 'cart' | 'orders'>('restaurants');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);

  const handleSelectRestaurant = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
    setCurrentView('menu');
  };

  const handleViewCart = () => {
    setCurrentView('cart');
  };

  const handleBackToRestaurants = () => {
    setCurrentView('restaurants');
    setSelectedRestaurant(null);
  };

  const handleBackToMenu = () => {
    if (selectedRestaurant) {
      setCurrentView('menu');
    } else {
      setCurrentView('restaurants');
    }
  };

  const handleOrderPlaced = () => {
    setCurrentView('orders');
    setSelectedRestaurant(null);
  };

  const handleViewChange = (view: 'restaurants' | 'orders' | 'cart') => {
    setCurrentView(view);
    if (view === 'restaurants') {
      setSelectedRestaurant(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentView={currentView === 'menu' ? 'restaurants' : currentView} onViewChange={handleViewChange} />

      <main className="py-8">
        {currentView === 'restaurants' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">Order Food Delivery</h1>
              <p className="text-gray-600">Delicious meals delivered to your doorstep</p>
            </div>
            <RestaurantList onSelectRestaurant={handleSelectRestaurant} />
          </div>
        )}

        {currentView === 'menu' && selectedRestaurant && (
          <Menu
            restaurant={selectedRestaurant}
            onBack={handleBackToRestaurants}
            onViewCart={handleViewCart}
          />
        )}

        {currentView === 'cart' && (
          <Cart
            onBack={selectedRestaurant ? handleBackToMenu : handleBackToRestaurants}
            onOrderPlaced={handleOrderPlaced}
            deliveryFee={selectedRestaurant?.delivery_fee || 2.99}
          />
        )}

        {currentView === 'orders' && <Orders />}
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <MainApp />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
