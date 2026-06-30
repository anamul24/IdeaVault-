"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/providers/AuthProvider";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { motion } from "motion/react";

export default function MyInteractionsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [interactions, setInteractions] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const fetchInteractions = async () => {
    try {
      const { data } = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/my-interactions`);
      setInteractions(data);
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
      
      fetchInteractions();
    }
  }, [user, loading, router]);
  if (loading || loadingData)
    return (
       <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  return (
     <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      {
         <div className="max-w-4xl mx-auto">
          {
             <div className="mb-12">
              {
                 <h1 className="text-4xl font-heading font-bold text-gray-900 tracking-tight mb-2">
                  My Interactions
                </h1>
              }
              {
                 <p className="text-gray-600">
                  Your recent comments and feedback on community ideas.
                </p>
              }
            </div>
          }
          {interactions.length > 0 ? (
             <div className="space-y-6">
              {interactions.map((interaction, i) => (
                 <motion.div
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: i * 0.05,
                  }}
                  className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow"
                  key={interaction._id}
                >
                  {
                     <div className="flex items-start justify-between">
                      {
                         <div>
                          {
                             <div className="flex items-center space-x-2 mb-2 text-sm text-gray-500">
                              {
                                 <MessageSquare className="w-4 h-4 text-indigo-500" />
                              }
                              { <span>You commented on</span>}
                              {
                                 <Link
                                  href={`/ideas/${interaction.ideaId?._id}`}
                                  className="font-medium text-indigo-600 hover:underline"
                                >
                                  {interaction.ideaId?.title ||
                                    "a deleted idea"}
                                </Link>
                              }
                            </div>
                          }
                          {
                             <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                              {
                                 <p className="text-gray-700 whitespace-pre-wrap text-sm">
                                  {interaction.text}
                                </p>
                              }
                            </div>
                          }
                          {
                             <span className="text-xs text-gray-400 mt-3 inline-block">
                              {new Date(interaction.createdAt).toLocaleString()}
                            </span>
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
                 <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              }
              {
                 <h3 className="text-xl font-bold text-gray-900 mb-2 font-heading">
                  No interactions yet
                </h3>
              }
              {
                 <p className="text-gray-500 max-w-md mx-auto mb-6">
                  Explore the community and share your thoughts to help others
                  build better products.
                </p>
              }
              {
                 <Link
                  href="/ideas"
                  className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors"
                >
                  Explore Ideas
                </Link>
              }
            </div>
          )}
        </div>
      }
    </div>
  );
}
