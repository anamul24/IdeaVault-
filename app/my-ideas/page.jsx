"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/providers/AuthProvider";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import { Lightbulb, Trash2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "motion/react";

export default function MyIdeasPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [ideas, setIdeas] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const fetchMyIdeas = async () => {
    try {
      const { data } = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/my-ideas`);
      setIdeas(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingData(false);
    }
  };
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
    if (user) {
      
      fetchMyIdeas();
    }
  }, [user, loading, router]);
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this idea?")) return;
    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/api/ideas/${id}`);
      setIdeas(ideas.filter((i) => i._id !== id));
      toast.success("Idea deleted");
    } catch (error) {
      toast.error("Failed to delete idea");
    }
  };
  if (loading || loadingData)
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
        Loading...
      </div>
    );
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      {
        <div className="max-w-7xl mx-auto">
          {
            <div className="flex flex-col md:flex-row justify-between items-center mb-12">
              {
                <div>
                  {
                    <h1 className="text-4xl font-heading font-bold text-gray-900 dark:text-white tracking-tight mb-2">
                      My Ideas
                    </h1>
                  }
                  {
                    <p className="text-gray-600 dark:text-gray-400">
                      Manage your submitted concepts.
                    </p>
                  }
                </div>
              }
              {
                <Link
                  href="/add-idea"
                  className="mt-4 md:mt-0 px-6 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors"
                >
                  Post New Idea
                </Link>
              }
            </div>
          }
          {ideas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {
                <AnimatePresence>
                  {ideas.map((idea) => (
                    <motion.div
                      initial={{
                        opacity: 0,
                        scale: 0.95,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.95,
                      }}
                      className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm flex flex-col h-[380px]"
                      key={idea._id}
                    >
                      {
                        <div className="p-6 flex flex-col flex-grow relative">
                          {
                            <div className="absolute top-6 right-6 flex space-x-2">
                              {
                                <button
                                  onClick={() => handleDelete(idea._id)}
                                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                >
                                  <Trash2 className="w-5 h-5" />
                                </button>
                              }
                            </div>
                          }
                          {
                            <div className="inline-block px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-medium mb-4 self-start">
                              {idea.category}
                            </div>
                          }
                          {
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 font-heading tracking-tight pr-12 line-clamp-2">
                              {idea.title}
                            </h3>
                          }
                          {
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                              {idea.shortDescription}
                            </p>
                          }
                          {
                            <div className="mt-auto">
                              {
                                <div className="text-xs text-gray-400 dark:text-gray-500 mb-4">
                                  Posted on{" "}
                                  {new Date(
                                    idea.createdAt,
                                  ).toLocaleDateString()}
                                </div>
                              }
                              {
                                <Link
                                  href={`/ideas/${idea._id}`}
                                  className="block w-full text-center py-2.5 bg-gray-50 dark:bg-gray-800 hover:bg-indigo-50 dark:hover:bg-indigo-900/50 text-gray-900 dark:text-gray-200 hover:text-indigo-700 dark:hover:text-indigo-400 font-medium rounded-xl transition-colors text-sm"
                                >
                                  View Public Page
                                </Link>
                              }
                            </div>
                          }
                        </div>
                      }
                    </motion.div>
                  ))}
                </AnimatePresence>
              }
            </div>
          ) : (
            <div className="text-center py-24 bg-white rounded-3xl border border-gray-100 border-dashed">
              {
                <Lightbulb className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              }
              {
                <h3 className="text-xl font-bold text-gray-900 mb-2 font-heading">
                  You haven't posted any ideas
                </h3>
              }
              {
                <p className="text-gray-500 max-w-md mx-auto mb-6">
                  Share your vision with the community to get feedback and find
                  potential collaborators.
                </p>
              }
            </div>
          )}
        </div>
      }
    </div>
  );
}
