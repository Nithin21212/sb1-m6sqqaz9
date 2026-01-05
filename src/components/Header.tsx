import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { UtensilsCrossed, ShoppingCart, Package, LogOut } from 'lucide-react';

interface HeaderProps {
  currentView: 'restaurants' | 'orders' | 'cart';
  onViewChange: (view: 'restaurants' | 'orders' | 'cart') => void;
}

export default function Header({ currentView, onViewChange }: HeaderProps) {
  const { user, signOut } = useAuth();
  const { getItemCount } = useCart();

  const itemCount = getItemCount();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div
            onClick={() => onViewChange('restaurants')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="bg-orange-500 p-2 rounded-lg">
              <UtensilsCrossed className="text-white" size={24} />
            </div>
            <span className="text-2xl font-bold text-gray-800">FoodExpress</span>
          </div>

          <nav className="flex items-center gap-6">
            <button
              onClick={() => onViewChange('restaurants')}
              className={`font-medium transition ${
                currentView === 'restaurants'
                  ? 'text-orange-500'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Restaurants
            </button>

            <button
              onClick={() => onViewChange('orders')}
              className={`flex items-center gap-2 font-medium transition ${
                currentView === 'orders'
                  ? 'text-orange-500'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Package size={20} />
              <span>Orders</span>
            </button>

            <button
              onClick={() => onViewChange('cart')}
              className={`flex items-center gap-2 font-medium transition relative ${
                currentView === 'cart'
                  ? 'text-orange-500'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <ShoppingCart size={20} />
              <span>Cart</span>
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            <button
              onClick={signOut}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 font-medium transition"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}