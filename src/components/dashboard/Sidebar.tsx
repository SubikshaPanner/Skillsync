import * as React from 'react';
import { 
  Home, 
  Calendar, 
  Target, 
  Code, 
  Brain, 
  User,
  Users,
  BarChart3,
  Menu,
  X,
  Trophy
} from 'lucide-react';

interface MenuItem {
  id: string;
  icon: React.ComponentType<any>;
  label: string;
  gradient: string;
}

interface SidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  userRole: 'student' | 'faculty' | null;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection, userRole }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [hoveredItem, setHoveredItem] = React.useState<string | null>(null);

  const studentMenuItems: MenuItem[] = [
    { 
      id: 'home', 
      icon: Home,
      label: 'Dashboard', 
      gradient: 'from-pink-400 to-pink-600'
    },
    { 
      id: 'daily-tracker', 
      icon: Target,
      label: 'Daily Tasks', 
      gradient: 'from-purple-400 to-purple-600'
    },
    { 
      id: 'streak', 
      icon: Calendar,
      label: 'Streak Tracker', 
      gradient: 'from-orange-400 to-red-500'
    },
    { 
      id: 'coding', 
      icon: Code,
      label: 'Coding Hub', 
      gradient: 'from-blue-400 to-blue-600'
    },
    { 
      id: 'ai-insights', 
      icon: Brain,
      label: 'AI Insights', 
      gradient: 'from-green-400 to-green-600'
    },
    { 
      id: 'profile', 
      icon: User,
      label: 'Profile', 
      gradient: 'from-indigo-400 to-indigo-600'
    },
  ];

  const facultyMenuItems: MenuItem[] = [
    { 
      id: 'home', 
      icon: Home,
      label: 'Dashboard', 
      gradient: 'from-pink-400 to-pink-600'
    },
    { 
      id: 'students', 
      icon: Users,
      label: 'Students', 
      gradient: 'from-purple-400 to-purple-600'
    },
    { 
      id: 'analytics', 
      icon: BarChart3,
      label: 'Analytics', 
      gradient: 'from-blue-400 to-blue-600'
    },
    { 
      id: 'ai-insights', 
      icon: Brain,
      label: 'AI Reports', 
      gradient: 'from-green-400 to-green-600'
    },
    { 
      id: 'profile', 
      icon: User,
      label: 'Profile', 
      gradient: 'from-indigo-400 to-indigo-600'
    },
  ];

  const toggleSidebar = () => {
    setIsExpanded(!isExpanded);
  };

  const menuItems = userRole === 'faculty' ? facultyMenuItems : studentMenuItems;

  return (
    <>
      {/* Hamburger Menu Button */}
      <button
        onClick={toggleSidebar}
        className={`fixed top-4 left-4 z-50 w-12 h-12 bg-white/90 backdrop-blur-lg border border-pink-200 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center ${
          isExpanded ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white' : 'text-gray-600 hover:text-pink-600'
        }`}
      >
        {isExpanded ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full bg-gradient-to-b from-white/95 to-pink-50/95 backdrop-blur-xl border-r border-pink-200 shadow-2xl transition-all duration-500 z-40 ${
        isExpanded ? 'w-72' : 'w-20'
      }`}>
        {/* Header */}
        <div className="p-6 border-b border-pink-100">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <div className={`transition-all duration-500 overflow-hidden ${
              isExpanded ? 'max-w-full opacity-100' : 'max-w-0 opacity-0'
            }`}>
              <h1 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent whitespace-nowrap">
                SkillSync
              </h1>
              <p className="text-xs text-gray-500 capitalize whitespace-nowrap">{userRole} Dashboard</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id || (activeSection === 'home' && item.id === 'daily-tracker');
            const isHovered = hoveredItem === item.id;
            
            return (
              <div key={item.id} className="relative">
                <button
                  onClick={() => setActiveSection(item.id)}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`w-full flex items-center space-x-4 p-4 rounded-2xl transition-all duration-300 group relative ${
                    isActive 
                      ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg transform scale-105`
                      : 'text-gray-600 hover:bg-white/60 hover:text-gray-800 hover:transform hover:scale-105 hover:shadow-lg'
                  } ${
                    !isExpanded && isHovered ? 'bg-gradient-to-r from-pink-100 to-purple-100 shadow-lg' : ''
                  }`}
                >
                  <div className="w-8 h-8 flex items-center justify-center relative">
                    <Icon className={`h-6 w-6 transition-all duration-300 ${
                      isActive ? 'text-white' : 'group-hover:scale-110'
                    } ${
                      !isExpanded && isHovered ? 'animate-pulse' : ''
                    }`} />
                  </div>
                  
                  {/* Label - Only visible when expanded */}
                  <div className={`transition-all duration-500 overflow-hidden ${
                    isExpanded ? 'max-w-full opacity-100' : 'max-w-0 opacity-0'
                  }`}>
                    <span className={`font-medium whitespace-nowrap ${
                      isActive ? 'text-white' : 'text-gray-700'
                    }`}>
                      {item.label}
                    </span>
                  </div>
                  
                  {/* Active Indicator */}
                  {isActive && isExpanded && (
                    <div className="ml-auto">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    </div>
                  )}
                </button>

                {/* Tooltip for collapsed state */}
                {!isExpanded && isHovered && (
                  <div className="absolute left-full top-1/2 transform -translate-y-1/2 ml-2 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg shadow-lg whitespace-nowrap z-50">
                    {item.label}
                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45"></div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Motivational Card */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className={`bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 ${
            isExpanded ? 'opacity-100' : 'opacity-0'
          }`}>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm font-medium text-gray-700">Keep Going!</p>
              <p className="text-xs text-gray-500">You're doing great</p>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isExpanded && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsExpanded(false)}
        />
      )}
    </>
  );
};

export default Sidebar;