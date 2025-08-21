import React from 'react';
import { NavLink ,useNavigate} from 'react-router-dom';
import { 
  BarChart3, 
  Users, 
  Calendar, 
  UserCheck, 
  QrCode, 
  Shield,
    LogOut
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';


const Sidebar = ({ activeSection, setActiveSection }) => {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    {
      to: '/dashboard',
      id: 'dashboard',
      label: 'Dashboard',
      icon: BarChart3,
      category: null
    },
    {
      to: '/users',
      id: 'manage-users',
      label: 'Manage Users',
      icon: Users,
      category: 'USER MANAGEMENT'
    },
    {
      to: '/events',
      id: 'event',
      label: 'Event',
      icon: Calendar,
      category: 'EVENT MANAGEMENT'
    },
    {
      to: '/volunteers',
      id: 'view-volunteer',
      label: 'View Volunteer',
      icon: UserCheck,
      category: 'VOLUNTEER MANAGEMENT'
    },
    {
      to: '/scan',
      id: 'start-scanning',
      label: 'Start Scanning',
      icon: QrCode,
      category: 'SCAN'
    },
    {
      to: '/roles',
      id: 'role-permissions',
      label: 'Role and Permissions',
      icon: Shield,
      category: 'ROLE'
    },
    {
      to: '/qr-generator',
      id: 'view-qr',
      label: 'View QR',
      icon: QrCode,
      category: null
    }
    
  ];

  const categories = ['USER MANAGEMENT', 'EVENT MANAGEMENT', 'VOLUNTEER MANAGEMENT', 'SCAN', 'ROLE'];

  const getCategoryItems = (category) => {
    return menuItems.filter(item => item.category === category);
  };

  return (
    <div className="w-64 bg-white shadow-sm border-r border-gray-200 h-screen">
      <div className="p-4">
        <h1 className="text-xl font-bold text-gray-800 mb-6">Event Management</h1>
        
        <nav className="space-y-1">
          {/* Items with no category like Dashboard, QR Generator */}
          {getCategoryItems(null).map(item => (
            <NavLink
              key={item.id}
              to={item.to}
              onClick={() => setActiveSection(item.id)}
              className={({ isActive }) =>
                `w-full flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-500'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </NavLink>
          ))}

          {/* Categorized section-wise items */}
          {categories.map(category => (
            <div key={category} className="pt-4">
              <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                {category}
              </h3>
              {getCategoryItems(category).map(item => (
                <NavLink
                  key={item.id}
                  to={item.to}
                  onClick={() => setActiveSection(item.id)}
                  className={({ isActive }) =>
                    `w-full flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-500'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.label}
                </NavLink>
              ))}
            </div>
          ))}
           <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors"
            >
              <LogOut className="mr-3 h-4 w-4" />
              Logout
            </button>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
