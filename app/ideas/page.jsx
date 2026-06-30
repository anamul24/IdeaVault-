"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import { Search, Filter, Lightbulb } from "lucide-react";
import { motion } from "motion/react";

export default function IdeasPage() {
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const categories = [
    "",
    "SaaS",
    "FinTech",
    "EdTech",
    "Health & Wellness",
    "E-commerce",
    "AI",
    "Web3",
    "Other",
  ];
  const fetchIdeas = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/ideas?search=${search}&category=${category}`,
      );
      setIdeas(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchIdeas();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
    
  }, [search, category]);
  return (
     <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      {
         <div className="max-w-7xl mx-auto">
          {
             <div className="text-center mb-12">
              {
                 <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
                  Explore Ideas
                </h1>
              }
              {
                 <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Discover the next big thing, provide feedback, and find your
                  next venture.
                </p>
              }
            </div>
          }
          {
             <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 mb-12 flex flex-col md:flex-row gap-4">
              {
                 <div className="relative flex-grow">
                  {
                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      {
                         <Search className="h-5 w-5 text-gray-400" />
                      }
                    </div>
                  }
                  {
                     <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-200 dark:border-gray-700 rounded-xl leading-5 bg-gray-50 dark:bg-gray-800 placeholder-gray-400 text-gray-900 dark:text-white focus:outline-none focus:bg-white dark:focus:bg-gray-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                      placeholder="Search by title..."
                    />
                  }
                </div>
              }
              {
                 <div className="relative md:w-64">
                  {
                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      {
                         <Filter className="h-5 w-5 text-gray-400" />
                      }
                    </div>
                  }
                  {
                     <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="block w-full pl-10 pr-8 py-3 border border-gray-200 dark:border-gray-700 rounded-xl leading-5 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors appearance-none"
                    >
                      { <option value="">All Categories</option>}
                      {categories.filter(Boolean).map((c) => (
                         <option value={c} key={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  }
                </div>
              }
            </div>
          }
          {loading ? (
             <div className="flex justify-center items-center py-20">
              {
                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
              }
            </div>
          ) : ideas.length > 0 ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 content-stretch">
              {ideas.map((idea, i) => (
                 <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: i * 0.1,
                  }}
                  className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col items-stretch h-[420px]"
                  key={idea._id}
                >
                  {
                     <div className="h-48 overflow-hidden bg-gray-100 relative shrink-0">
                      {idea.imageUrl ? (
                         <img
                          src={idea.imageUrl}
                          alt={idea.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                         <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-100 to-sky-100">
                          {
                             <Lightbulb className="w-12 h-12 text-indigo-300" />
                          }
                        </div>
                      )}
                      {
                         <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-900 dark:text-gray-100 border border-gray-100 dark:border-gray-800">
                          {idea.category}
                        </div>
                      }
                    </div>
                  }
                  {
                     <div className="p-6 flex flex-col flex-grow">
                      {
                         <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 font-heading tracking-tight line-clamp-1">
                          {idea.title}
                        </h3>
                      }
                      {
                         <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                          {idea.shortDescription}
                        </p>
                      }
                      {
                         <div className="mt-auto">
                          {
                             <div className="flex items-center justify-between pb-4 border-b border-gray-50 dark:border-gray-800 mb-4">
                              {
                                 <div className="flex items-center space-x-2">
                                  {
                                     <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs overflow-hidden shrink-0">
                                      {idea.creatorPhoto ? (
                                         <img
                                          src={idea.creatorPhoto}
                                          alt=""
                                          className="w-full h-full object-cover"
                                        />
                                      ) : (
                                        idea.creatorName?.charAt(0)
                                      )}
                                    </div>
                                  }
                                  {
                                     <span className="text-xs text-gray-500 font-medium truncate max-w-[120px]">
                                      {idea.creatorName}
                                    </span>
                                  }
                                </div>
                              }
                              {
                                 <span className="text-xs text-gray-400">
                                  {new Date(
                                    idea.createdAt,
                                  ).toLocaleDateString()}
                                </span>
                              }
                            </div>
                          }
                          {
                             <Link
                              href={`/ideas/${idea._id}`}
                              className="block w-full text-center py-2.5 bg-gray-50 dark:bg-gray-800 hover:bg-indigo-50 dark:hover:bg-indigo-900/50 text-gray-900 dark:text-gray-100 hover:text-indigo-700 dark:hover:text-indigo-400 font-medium rounded-xl transition-colors text-sm"
                            >
                              View Details
                            </Link>
                          }
                        </div>
                      }
                    </div>
                  }
                </motion.div>
              ))}
            </div>
          ) : (
             <div className="text-center py-24 bg-white rounded-3xl border border-gray-100 border-dashed">
              {
                 <Lightbulb className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              }
              {
                 <h3 className="text-xl font-bold text-gray-900 mb-2 font-heading">
                  No ideas found
                </h3>
              }
              {
                 <p className="text-gray-500 max-w-md mx-auto mb-6">
                  We couldn't find any ideas matching your criteria. Be the
                  first to add one!
                </p>
              }
              {
                 <Link
                  href="/add-idea"
                  className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors"
                >
                  Submit an Idea
                </Link>
              }
            </div>
          )}
        </div>
      }
    </div>
  );
}
