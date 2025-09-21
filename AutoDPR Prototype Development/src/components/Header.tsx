import React from 'react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { 
  FileText, 
  Upload, 
  BarChart3, 
  BookOpen, 
  Settings,
  User,
  LogOut,
  Bell,
  Shield
} from 'lucide-react';

interface HeaderProps {
  selectedLanguage: string;
  onLanguageChange: (language: string) => void;
  currentPage: string;
  onNavigate: (page: string) => void;
  user: any;
  translations: any;
}

export const Header: React.FC<HeaderProps> = ({
  selectedLanguage,
  onLanguageChange,
  currentPage,
  onNavigate,
  user,
  translations: t
}) => {
  const navigationItems = [
    { id: 'home', label: t.home, icon: null },
    { id: 'upload', label: t.upload, icon: Upload },
    { id: 'dashboard', label: t.dashboard, icon: BarChart3 },
    { id: 'guidelines', label: t.guidelines, icon: BookOpen },
    { id: 'admin', label: t.admin, icon: Settings },
  ];

  return (
    <header className="bg-white shadow-sm border-b border-blue-100 sticky top-0 z-50">
      {/* Government Top Bar */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <img 
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiIGZpbGw9IiNGRkZGRkYiLz4KPHN2ZyB4PSI0IiB5PSI0IiB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSI+CjxwYXRoIGQ9Ik04IDJMMTAgNkg2TDggMloiIGZpbGw9IiNGRjY2MDAiLz4KPHN0cmlwZSB4MT0iMCIgeTE9IjYiIHgyPSIxNiIgeTI9IjYiIHN0cm9rZT0iI0ZGRkZGRiIgc3Ryb2tlLXdpZHRoPSIyIi8+CjxzdHJpcGUgeDE9IjAiIHkxPSIxMCIgeDI9IjE2IiB5Mj0iMTAiIHN0cm9rZT0iIzAwN0Y0NyIgc3Ryb2tlLXdpZHRoPSIyIi8+Cjwvc3ZnPgo8L3N2Zz4K" 
                  alt="India Flag" 
                  className="w-5 h-5"
                />
                Ministry of Development of North Eastern Region
              </span>
              <Badge variant="secondary" className="bg-green-600 text-white border-0">
                Digital India Initiative
              </Badge>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span>Government of India</span>
              <span>|</span>
              <span>भारत सरकार</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div 
            className="flex items-center gap-4 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl text-white">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                {t.title}
              </h1>
              <p className="text-sm text-gray-600 max-w-md">
                {t.tagline}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={currentPage === item.id ? "default" : "ghost"}
                  className={`flex items-center gap-2 ${
                    currentPage === item.id 
                      ? "bg-blue-600 text-white shadow-md" 
                      : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                  }`}
                  onClick={() => onNavigate(item.id)}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {item.label}
                </Button>
              );
            })}
          </nav>

          {/* User Actions */}
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <LanguageSwitcher
              selectedLanguage={selectedLanguage}
              onLanguageChange={onLanguageChange}
            />

            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
            </Button>

            {/* User Menu */}
            {user.isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 p-2">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src="/placeholder-avatar.jpg" />
                      <AvatarFallback className="bg-blue-600 text-white">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-left hidden md:block">
                      <p className="text-sm font-medium">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.role}</p>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Profile Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="flex items-center gap-2"
                    onClick={() => onNavigate('admin')}
                  >
                    <Shield className="w-4 h-4" />
                    Admin Panel
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="flex items-center gap-2 text-red-600">
                    <LogOut className="w-4 h-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  {t.login}
                </Button>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  {t.register}
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="lg:hidden mt-4 flex items-center gap-1 overflow-x-auto pb-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.id}
                variant={currentPage === item.id ? "default" : "ghost"}
                size="sm"
                className={`flex items-center gap-2 whitespace-nowrap ${
                  currentPage === item.id 
                    ? "bg-blue-600 text-white" 
                    : "text-gray-700"
                }`}
                onClick={() => onNavigate(item.id)}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {item.label}
              </Button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};