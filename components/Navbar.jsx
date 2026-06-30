"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "@/providers/ThemeProvider";
import { useAuth } from "@/providers/AuthProvider";
import { Rocket, Moon, Sun } from "lucide-react";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);
  return (
    <nav className="fixed w-full z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      {
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {
            <div className="flex justify-between items-center h-16">
              {
                <Link
                  href="/"
                  className="flex items-center space-x-2"
                >
                  {
                  <Rocket className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                  }
                  {
                    <span className="font-heading font-bold text-xl text-indigo-900 dark:text-indigo-100 tracking-tight">
                      IdeaVault
                    </span>
                  }
                </Link>
              }
              {
                <div className="flex items-center space-x-4">
                  {
                    <Link
                      href="/ideas"
                      className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                      Ideas
                    </Link>
                  }
                  {user ? (
                    <>
                      {
                        <Link
                          href="/my-ideas"
                          className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                          My Ideas
                        </Link>
                      }
                      {
                       <Link
                          href="/my-interactions"
                          className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors hidden md:block"
                        >
                          Interactions
                        </Link>
                      }
                      {
                        <Link
                          href="/profile"
                          className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors hidden md:block"
                        >
                          Profile Management
                        </Link>
                      }
                      {
                        <button
                          onClick={logout}
                          className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                        >
                          Logout
                        </button>
                      }
                      {(user.image || user.photoUrl) && (
                        <img
                          src={user.image || user.photoUrl}
                          alt="User"
                          className="w-8 h-8 rounded-full object-cover"
                        />
                      )}
                    </>
                  ) : (
                    <Link
                      href="/login"
                      className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-full hover:bg-indigo-700 transition-colors"
                    >
                      Login
                    </Link>
                  )}
                  {
                    <button
                      onClick={toggleTheme}
                      className="p-2 rounded-full focus:outline-none hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300"
                      aria-label="Toggle Dark Mode"
                    >
                      {!mounted ? (
                      <div className="w-5 h-5" />
                      ) : theme === "light" ? (
                      <Moon className="w-5 h-5" />
                      ) : (
                      <Sun className="w-5 h-5" />
                      )}
                    </button>
                  }
                </div>
              }
            </div>
          }
        </div>
      }
    </nav>
  );
};
export default Navbar;
