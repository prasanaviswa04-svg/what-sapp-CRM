import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Search, Bell, Sparkles, Building, Shield, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../common/Button';

export const Navbar = ({ onOpenMobile, onOpenSimulator, onOpenSearch, onOpenNotifications }) => {
  const { user, logout } = useAuth();
  const [userDropdown, setUserDropdown] = useState(false);

  return (
    <header className="h-14 bg-white/95 backdrop-blur-xs border-b border-orange-200/60 sticky top-0 z-20 px-4 lg:px-6 flex items-center justify-between relative shadow-2xs">
      {/* Left: Mobile Toggle, App Name & Global Search */}
      <div className="flex items-center gap-2.5 sm:gap-3.5">
        <button
          onClick={onOpenMobile}
          className="lg:hidden p-1.5 rounded-md text-zinc-600 hover:text-orange-950 hover:bg-orange-50/60 transition"
          aria-label="Open Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* App Name in Top Navigation with True Gold Accent */}
        <Link
          to="/dashboard"
          className="flex items-center gap-1.5 group select-none"
          title="EstateFlow CRM Home"
        >
          <span className="font-extrabold text-base sm:text-lg text-zinc-950 tracking-tight font-sans">
            Estate<span className="text-[#f58428] group-hover:text-[#ff9e43] transition-colors">Flow</span>
          </span>
          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#fff7ed] text-[#7c2d12] border border-[#ff9e43] uppercase shadow-2xs group-hover:bg-[#ffedd5] transition">
            CRM
          </span>
        </Link>

        {/* Global Search trigger */}
        <button
          onClick={onOpenSearch}
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-orange-200/60 bg-orange-50/20 hover:bg-orange-50/50 hover:border-orange-300 text-zinc-600 text-xs transition w-52 lg:w-60 group ml-1"
        >
          <Search className="w-3.5 h-3.5 text-zinc-400 group-hover:text-orange-700 transition" />
          <span className="flex-1 text-left tracking-tight">Search CRM...</span>
          <kbd className="text-[10px] bg-white border border-orange-200 px-1.5 py-0.2 rounded text-zinc-400 font-mono">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right: Actions, Notifications, Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* WhatsApp Webhook Simulator Button */}
        <Button
          onClick={onOpenSimulator}
          size="sm"
          variant="outline"
          icon={Sparkles}
          className="hidden sm:inline-flex bg-orange-50/40 border-orange-200/80 text-orange-900 hover:bg-orange-100/60"
        >
          WhatsApp Simulator
        </Button>

        {/* Notification Bell */}
        <button
          onClick={onOpenNotifications}
          className="relative p-2 rounded-lg text-zinc-600 hover:text-[#9a3412] hover:bg-[#fff7ed] transition"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ff9e43] rounded-full ring-2 ring-white" />
        </button>

        <div className="h-4 w-px bg-[#fed7aa] hidden sm:block" />

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setUserDropdown(!userDropdown)}
            className="flex items-center gap-2 p-1 rounded-lg hover:bg-[#fff7ed] transition border border-transparent hover:border-[#ff9e43]"
          >
            <div className="w-7 h-7 rounded-full bg-[#ffedd5] border border-[#ff9e43] text-[#7c2d12] font-bold flex items-center justify-center text-xs overflow-hidden shrink-0 shadow-2xs">
              {user?.avatar ? (
                <img src={user.avatar} alt={user?.firstName} className="w-full h-full object-cover" />
              ) : (
                `${user?.firstName?.[0] || 'A'}${user?.lastName?.[0] || 'S'}`
              )}
            </div>
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-semibold text-zinc-900 leading-tight tracking-tight">
                {user?.firstName} {user?.lastName}
              </span>
              <span className="text-[10px] text-zinc-500 font-medium">
                {user?.role || 'Company Admin'}
              </span>
            </div>
            <ChevronDown className="w-3 h-3 text-zinc-400" />
          </button>

          {userDropdown && (
            <div
              className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-zinc-200 py-1 z-50 animate-in fade-in zoom-in-95 duration-100"
              onClick={() => setUserDropdown(false)}
            >
              <div className="px-3.5 py-2.5 border-b border-zinc-100 text-xs">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-300 text-zinc-900 font-bold flex items-center justify-center text-xs overflow-hidden shrink-0">
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user?.firstName} className="w-full h-full object-cover" />
                    ) : (
                      `${user?.firstName?.[0] || 'A'}${user?.lastName?.[0] || 'S'}`
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-zinc-900 truncate">{user?.name || `${user?.firstName} ${user?.lastName}`}</p>
                    <p className="text-zinc-500 truncate text-[11px]">{user?.email}</p>
                  </div>
                </div>
                <div className="mt-1 flex items-center gap-1 text-[10px] text-zinc-700 font-medium bg-zinc-50 px-2 py-0.5 rounded border border-zinc-200">
                  <Shield className="w-3 h-3 text-zinc-500" /> {user?.role}
                </div>
              </div>

              <a
                href="/settings"
                className="flex items-center gap-2 px-3.5 py-2 text-xs text-zinc-700 hover:bg-zinc-50 transition"
              >
                <Building className="w-3.5 h-3.5 text-zinc-400" /> Profile & Settings
              </a>

              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-3.5 py-2 text-xs text-zinc-900 hover:bg-zinc-50 transition text-left border-t border-zinc-100"
              >
                <LogOut className="w-3.5 h-3.5 text-zinc-400" /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
