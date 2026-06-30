"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/providers/AuthProvider";
import { Rocket, Mail, Lock, User as UserIcon } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const { loginWithGoogle } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const validatePassword = (pass) => {
    if (pass.length < 6) return "Password must be at least 6 characters.";
    if (!/[A-Z]/.test(pass)) return "Password must contain uppercase letter.";
    if (!/[a-z]/.test(pass)) return "Password must contain lowercase letter.";
    return null;
  };
  const handleRegister = async (e) => {
    e.preventDefault();
    const pwdError = validatePassword(password);
    if (pwdError) {
      toast.error(pwdError);
      return;
    }
    setLoading(true);
    try {
      await authClient.signUp.email({
        email,
        password,
        name,
        callbackURL: "/",
      });
      toast.success("Account created successfully!");
    } catch (error) {
      toast.error(error.data?.message || "Failed to register");
    } finally {
      setLoading(false);
    }
  };
  return (
     <div className="min-h-[80vh] bg-white dark:bg-gray-950 transition-colors flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-100 dark:bg-indigo-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
      }
      {
         <div className="max-w-md w-full relative z-10">
          {
             <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 dark:border-gray-800 p-8 sm:p-10">
              {
                 <div className="text-center mb-8">
                  {
                     <Rocket className="mx-auto h-12 w-12 text-indigo-600" />
                  }
                  {
                     <h2 className="mt-6 text-3xl font-heading font-bold text-gray-900 dark:text-white tracking-tight">
                      Create an account
                    </h2>
                  }
                  {
                     <p className="mt-2 text-sm text-gray-500">
                      Join the IdeaVault community
                    </p>
                  }
                </div>
              }
              {
                 <form
                  className="space-y-5"
                  onSubmit={handleRegister}
                >
                  {
                     <div>
                      {
                         <div className="relative">
                          {
                             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              {
                                 <UserIcon className="h-5 w-5 text-gray-400" />
                              }
                            </div>
                          }
                          {
                             <input
                              type="text"
                              required={true}
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className="block w-full pl-10 pr-3 py-3 border border-gray-200 dark:border-gray-700 rounded-xl leading-5 bg-white/50 dark:bg-gray-800 placeholder-gray-400 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                              placeholder="Full Name"
                            />
                          }
                        </div>
                      }
                    </div>
                  }
                  {
                     <div>
                      {
                         <div className="relative">
                          {
                             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              {
                                 <Mail className="h-5 w-5 text-gray-400" />
                              }
                            </div>
                          }
                          {
                             <input
                              type="email"
                              required={true}
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="block w-full pl-10 pr-3 py-3 border border-gray-200 dark:border-gray-700 rounded-xl leading-5 bg-white/50 dark:bg-gray-800 placeholder-gray-400 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                              placeholder="Email address"
                            />
                          }
                        </div>
                      }
                    </div>
                  }
                  {
                     <div>
                      {
                         <div className="relative">
                          {
                             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              {
                                 <Lock className="h-5 w-5 text-gray-400" />
                              }
                            </div>
                          }
                          {
                             <input
                              type="password"
                              required={true}
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              className="block w-full pl-10 pr-3 py-3 border border-gray-200 dark:border-gray-700 rounded-xl leading-5 bg-white/50 dark:bg-gray-800 placeholder-gray-400 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                              placeholder="Password (min 6 chars, 1 uppercase, 1 lowercase)"
                            />
                          }
                        </div>
                      }
                    </div>
                  }
                  {
                     <div>
                      {
                         <button
                          type="submit"
                          disabled={loading}
                          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                          {loading ? "Registering..." : "Sign up"}
                        </button>
                      }
                    </div>
                  }
                </form>
              }
              {
                 <div className="mt-8">
                  {
                     <div className="relative">
                      {
                         <div className="absolute inset-0 flex items-center">
                          {
                             <div className="w-full border-t border-gray-200 dark:border-gray-700" />
                          }
                        </div>
                      }
                      {
                         <div className="relative flex justify-center text-sm">
                          {
                             <span className="px-2 bg-white dark:bg-gray-900 text-gray-500">
                              Or continue with
                            </span>
                          }
                        </div>
                      }
                    </div>
                  }
                  {
                     <div className="mt-6">
                      {
                         <button
                          onClick={loginWithGoogle}
                          className="w-full flex justify-center py-3 px-4 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm bg-white dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        >
                          {
                             <svg
                              className="w-5 h-5 mr-2"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              {
                                 <path
                                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                  fill="#4285F4"
                                />
                              }
                              {
                                 <path
                                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                  fill="#34A853"
                                />
                              }
                              {
                                 <path
                                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                  fill="#FBBC05"
                                />
                              }
                              {
                                 <path
                                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                  fill="#EA4335"
                                />
                              }
                            </svg>
                          }
                          Google
                        </button>
                      }
                    </div>
                  }
                </div>
              }
              {
                 <p className="mt-8 text-center text-sm text-gray-600">
                  Already have an account?{" "}
                  {
                     <Link
                      href="/login"
                      className="font-medium text-indigo-600 hover:text-indigo-500"
                    >
                      Sign in
                    </Link>
                  }
                </p>
              }
            </div>
          }
        </div>
      }
    </div>
  );
}
