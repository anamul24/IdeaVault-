"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/providers/AuthProvider";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import axios from "axios";
import {
  Lightbulb,
  Send,
  Image as ImageIcon,
  Briefcase,
  Target,
  AlertCircle,
} from "lucide-react";
import { motion } from "motion/react";

export default function AddIdeaPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    shortDescription: "",
    detailedDescription: "",
    category: "SaaS",
    tags: "",
    imageUrl: "",
    estimatedBudget: "",
    targetAudience: "",
    problemStatement: "",
    proposedSolution: "",
  });
  const categories = [
    "SaaS",
    "FinTech",
    "EdTech",
    "Health & Wellness",
    "E-commerce",
    "AI",
    "Web3",
    "Other",
  ];
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);
  if (loading || !user)
    return (
       <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        creatorName: user.name,
        creatorPhoto: user.photoUrl,
      };
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/ideas`, payload);
      toast.success("Idea submitted successfully!");
      router.push("/ideas");
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to submit idea");
    } finally {
      setSubmitting(false);
    }
  };
  return (
     <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      {
         <div className="max-w-4xl mx-auto">
          {
             <div className="mb-10 text-center">
              {
                 <motion.div
                  initial={{
                    scale: 0.9,
                    opacity: 0,
                  }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                  }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 text-indigo-600 mb-6"
                >
                  { <Lightbulb className="w-8 h-8" />}
                </motion.div>
              }
              {
                 <h1 className="text-4xl font-heading font-bold text-gray-900 mb-4 tracking-tight">
                  Post Your Startup Idea
                </h1>
              }
              {
                 <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Detail your concept, define the problem, and let the community
                  validate your vision.
                </p>
              }
            </div>
          }
          {
             <motion.div
              initial={{
                y: 20,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
              }}
              transition={{
                delay: 0.1,
              }}
              className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
            >
              {
                 <form
                  onSubmit={handleSubmit}
                  className="p-8 sm:p-10 space-y-8"
                >
                  {
                     <div className="space-y-6">
                      {
                         <h2 className="text-xl font-bold font-heading text-gray-900 flex items-center border-b border-gray-100 pb-2">
                          {
                             <Briefcase className="w-5 h-5 mr-2 text-indigo-500" />
                          }{" "}
                          Basic Information
                        </h2>
                      }
                      {
                         <div className="grid grid-cols-1 gap-6">
                          {
                             <div>
                              {
                                 <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Idea Title *
                                </label>
                              }
                              {
                                 <input
                                  type="text"
                                  name="title"
                                  required={true}
                                  value={formData.title}
                                  onChange={handleChange}
                                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 focus:bg-white"
                                  placeholder="e.g. Uber for Dog Walking"
                                />
                              }
                            </div>
                          }
                          {
                             <div>
                              {
                                 <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Short Description *
                                </label>
                              }
                              {
                                 <input
                                  type="text"
                                  name="shortDescription"
                                  required={true}
                                  value={formData.shortDescription}
                                  onChange={handleChange}
                                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 focus:bg-white"
                                  placeholder="A one-sentence summary of your idea"
                                />
                              }
                            </div>
                          }
                          {
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {
                                 <div>
                                  {
                                     <label className="block text-sm font-medium text-gray-700 mb-1">
                                      Category *
                                    </label>
                                  }
                                  {
                                     <select
                                      name="category"
                                      required={true}
                                      value={formData.category}
                                      onChange={handleChange}
                                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 focus:bg-white"
                                    >
                                      {categories.map((c) => (
                                         <option value={c} key={c}>
                                          {c}
                                        </option>
                                      ))}
                                    </select>
                                  }
                                </div>
                              }
                              {
                                 <div>
                                  {
                                     <label className="block text-sm font-medium text-gray-700 mb-1">
                                      Tags (comma separated)
                                    </label>
                                  }
                                  {
                                     <input
                                      type="text"
                                      name="tags"
                                      value={formData.tags}
                                      onChange={handleChange}
                                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 focus:bg-white"
                                      placeholder="e.g. b2b, marketplace, mobile"
                                    />
                                  }
                                </div>
                              }
                            </div>
                          }
                        </div>
                      }
                    </div>
                  }
                  {
                     <div className="space-y-6 pt-4">
                      {
                         <h2 className="text-xl font-bold font-heading text-gray-900 flex items-center border-b border-gray-100 pb-2">
                          {
                             <AlertCircle className="w-5 h-5 mr-2 text-rose-500" />
                          }{" "}
                          Problem & Solution
                        </h2>
                      }
                      {
                         <div className="grid grid-cols-1 gap-6">
                          {
                             <div>
                              {
                                 <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Problem Statement *
                                </label>
                              }
                              {
                                 <textarea
                                  name="problemStatement"
                                  required={true}
                                  rows={3}
                                  value={formData.problemStatement}
                                  onChange={handleChange}
                                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 focus:bg-white resize-none"
                                  placeholder="What pain point are you solving?"
                                />
                              }
                            </div>
                          }
                          {
                             <div>
                              {
                                 <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Proposed Solution *
                                </label>
                              }
                              {
                                 <textarea
                                  name="proposedSolution"
                                  required={true}
                                  rows={3}
                                  value={formData.proposedSolution}
                                  onChange={handleChange}
                                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 focus:bg-white resize-none"
                                  placeholder="How does your idea solve this problem?"
                                />
                              }
                            </div>
                          }
                          {
                             <div>
                              {
                                 <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Detailed Description *
                                </label>
                              }
                              {
                                 <textarea
                                  name="detailedDescription"
                                  required={true}
                                  rows={6}
                                  value={formData.detailedDescription}
                                  onChange={handleChange}
                                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 focus:bg-white resize-y"
                                  placeholder="Explain the full vision, features, and how it works..."
                                />
                              }
                            </div>
                          }
                        </div>
                      }
                    </div>
                  }
                  {
                     <div className="space-y-6 pt-4">
                      {
                         <h2 className="text-xl font-bold font-heading text-gray-900 flex items-center border-b border-gray-100 pb-2">
                          {
                             <Target className="w-5 h-5 mr-2 text-sky-500" />
                          }{" "}
                          Market Details
                        </h2>
                      }
                      {
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {
                             <div>
                              {
                                 <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Target Audience
                                </label>
                              }
                              {
                                 <input
                                  type="text"
                                  name="targetAudience"
                                  value={formData.targetAudience}
                                  onChange={handleChange}
                                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 focus:bg-white"
                                  placeholder="e.g. Freelance designers"
                                />
                              }
                            </div>
                          }
                          {
                             <div>
                              {
                                 <label className="block text-sm font-medium text-gray-700 mb-1">
                                  Estimated Budget to MVP
                                </label>
                              }
                              {
                                 <input
                                  type="text"
                                  name="estimatedBudget"
                                  value={formData.estimatedBudget}
                                  onChange={handleChange}
                                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 focus:bg-white"
                                  placeholder="e.g. $5k - $10k, or Zero"
                                />
                              }
                            </div>
                          }
                        </div>
                      }
                      {
                         <div>
                          {
                             <label className="block text-sm font-medium text-gray-700 mb-1">
                              Cover Image URL (Optional)
                            </label>
                          }
                          {
                             <div className="relative">
                              {
                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                  {
                                     <ImageIcon className="h-5 w-5 text-gray-400" />
                                  }
                                </div>
                              }
                              {
                                 <input
                                  type="url"
                                  name="imageUrl"
                                  value={formData.imageUrl}
                                  onChange={handleChange}
                                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 focus:bg-white"
                                  placeholder="https://example.com/image.jpg"
                                />
                              }
                            </div>
                          }
                        </div>
                      }
                    </div>
                  }
                  {
                     <div className="pt-8">
                      {
                         <button
                          type="submit"
                          disabled={submitting}
                          className="w-full flex justify-center items-center py-4 px-6 border border-transparent rounded-xl shadow-sm text-lg font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                          {submitting ? (
                            "Submitting..."
                          ) : (
                             <>
                              { <Send className="w-5 h-5 mr-2" />}{" "}
                              Publish Idea
                            </>
                          )}
                        </button>
                      }
                    </div>
                  }
                </form>
              }
            </motion.div>
          }
        </div>
      }
    </div>
  );
}
