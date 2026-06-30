"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/providers/AuthProvider";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import {
  Lightbulb,
  Calendar,
  User as UserIcon,
  Tag,
  Target,
  Wallet,
  AlertCircle,
  CheckCircle2,
  MessageSquare,
  Send,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "react-hot-toast";

export default function IdeaDetailsPage() {
  const { id } = useParams();
  const { user, loading } = useAuth();
  const router = useRouter();
  const [idea, setIdea] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loadingData, setLoadingData] = useState(true);
  const [submittingComment, setSubmittingComment] = useState(false);
  const fetchIdeaDetails = async () => {
    try {
      const { data } = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/ideas/${id}`);
      setIdea(data);
    } catch (error) {
      toast.error("Idea not found");
      router.push("/ideas");
    } finally {
      setLoadingData(false);
    }
  };
  const fetchComments = async () => {
    try {
      const { data } = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/ideas/${id}/comments`);
      setComments(data);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
      return;
    }
    if (user && id) {
      
      fetchIdeaDetails();
      
      fetchComments();
    }
    
  }, [id, user, loading, router]);
  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setSubmittingComment(true);
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/ideas/${id}/comments`, {
        text: newComment,
        userName: user.name,
        userPhoto: user.image || user.photoUrl,
      });
      setNewComment("");
      fetchComments();
      toast.success("Comment added");
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to add comment");
    } finally {
      setSubmittingComment(false);
    }
  };
  if (loading || loadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        {
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
        }
      </div>
    );
  }
  if (!idea) return null;
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      {
        <div className="max-w-4xl mx-auto space-y-8">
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
              className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden"
            >
              {idea.imageUrl ? (
                <div className="w-full h-64 md:h-96 relative bg-gray-900">
                  {
                    <img
                      src={idea.imageUrl}
                      alt={idea.title}
                      className="w-full h-full object-cover opacity-80"
                    />
                  }
                  {
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
                  }
                  {
                    <div className="absolute bottom-0 left-0 p-8">
                      {
                        <div className="inline-block px-3 py-1 bg-indigo-600 text-white rounded-full text-sm font-medium mb-4">
                          {idea.category}
                        </div>
                      }
                      {
                        <h1 className="text-3xl md:text-5xl font-heading font-bold text-white tracking-tight mb-2">
                          {idea.title}
                        </h1>
                      }
                      {
                        <p className="text-gray-200 text-lg md:text-xl max-w-2xl">
                          {idea.shortDescription}
                        </p>
                      }
                    </div>
                  }
                </div>
              ) : (
                <div className="p-8 bg-gradient-to-br from-indigo-900 to-gray-900 text-white rounded-t-3xl">
                  {
                    <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full text-sm font-medium mb-6">
                      {idea.category}
                    </div>
                  }
                  {
                    <h1 className="text-3xl md:text-5xl font-heading font-bold tracking-tight mb-4">
                      {idea.title}
                    </h1>
                  }
                  {
                    <p className="text-indigo-100 text-xl max-w-2xl">
                      {idea.shortDescription}
                    </p>
                  }
                </div>
              )}
              {
                <div className="p-8">
                  {
                    <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-gray-100 dark:border-gray-800 text-sm text-gray-500 dark:text-gray-400">
                      {
                        <div className="flex items-center">
                          <UserIcon className="w-4 h-4 mr-2" />{" "}
                          By {idea.creatorName}
                        </div>
                      }
                      {
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />{" "}
                          {new Date(idea.createdAt).toLocaleDateString()}
                        </div>
                      }
                      {idea.targetAudience && (
                        <div className="flex items-center">
                          <Target className="w-4 h-4 mr-2" />{" "}
                          {idea.targetAudience}
                        </div>
                      )}
                      {idea.estimatedBudget && (
                        <div className="flex items-center">
                          <Wallet className="w-4 h-4 mr-2" />{" "}
                          {idea.estimatedBudget} budget
                        </div>
                      )}
                    </div>
                  }
                  {
                    <div className="space-y-10">
                      {
                        <section>
                          {
                            <h3 className="text-xl font-bold font-heading text-gray-900 dark:text-white mb-4 flex items-center">
                              {
                                <AlertCircle className="w-5 h-5 mr-2 text-rose-500" />
                              }{" "}
                              The Problem
                            </h3>
                          }
                          {
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-wrap bg-rose-50/50 dark:bg-rose-900/10 p-6 rounded-2xl border border-rose-100/50 dark:border-rose-900/20">
                              {idea.problemStatement}
                            </p>
                          }
                        </section>
                      }
                      {
                        <section>
                          {
                            <h3 className="text-xl font-bold font-heading text-gray-900 dark:text-white mb-4 flex items-center">
                              {
                                <CheckCircle2 className="w-5 h-5 mr-2 text-emerald-500" />
                              }{" "}
                              Proposed Solution
                            </h3>
                          }
                          {
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-wrap bg-emerald-50/50 dark:bg-emerald-900/10 p-6 rounded-2xl border border-emerald-100/50 dark:border-emerald-900/20">
                              {idea.proposedSolution}
                            </p>
                          }
                        </section>
                      }
                      {
                        <section>
                          {
                            <h3 className="text-xl font-bold font-heading text-gray-900 dark:text-white mb-4 flex items-center">
                              {
                                <Lightbulb className="w-5 h-5 mr-2 text-indigo-500" />
                              }{" "}
                              Detailed Description
                            </h3>
                          }
                          {
                            <div className="prose prose-indigo max-w-none text-gray-600 dark:text-gray-300">
                              {
                                <p className="whitespace-pre-wrap leading-relaxed">
                                  {idea.detailedDescription}
                                </p>
                              }
                            </div>
                          }
                        </section>
                      }
                      {idea.tags && idea.tags.length > 0 && (
                        <section>
                          {
                            <div className="flex flex-wrap gap-2">
                              {idea.tags.map((tag) => (
                                <span
                                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
                                  key={tag}
                                >
                                  {
                                    <Tag className="w-3 h-3 mr-1" />
                                  }{" "}
                                  {tag}
                                </span>
                              ))}
                            </div>
                          }
                        </section>
                      )}
                    </div>
                  }
                </div>
              }
            </motion.div>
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
              className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden"
            >
              {
                <div className="p-8">
                  {
                    <h2 className="text-2xl font-bold font-heading text-gray-900 dark:text-white mb-8 flex items-center">
                      {
                        <MessageSquare className="w-6 h-6 mr-3 text-indigo-500" />
                      }{" "}
                      Discussion ({comments.length})
                    </h2>
                  }
                  {
                    <form
                      onSubmit={handleAddComment}
                      className="mb-10 relative"
                    >
                      {
                        <textarea
                          required={true}
                          rows={3}
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          className="w-full px-4 pt-4 pb-12 rounded-2xl border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:bg-white dark:focus:bg-gray-800 resize-none"
                          placeholder="Share your feedback, validate the idea, or ask a question..."
                        />
                      }
                      {
                        <button
                          type="submit"
                          disabled={submittingComment || !newComment.trim()}
                          className="absolute bottom-3 right-3 px-4 py-2 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center text-sm"
                        >
                          {submittingComment ? (
                            "Posting..."
                          ) : (
                            <>
                              <Send className="w-4 h-4 mr-2" />{" "}
                              Post
                            </>
                          )}
                        </button>
                      }
                    </form>
                  }
                  {
                    <div className="space-y-6">
                      {
                        <AnimatePresence>
                          {comments.map((comment) => (
                            <motion.div
                              initial={{
                                opacity: 0,
                                y: 10,
                              }}
                              animate={{
                                opacity: 1,
                                y: 0,
                              }}
                              className="flex space-x-4 bg-gray-50/50 dark:bg-gray-800/30 p-6 rounded-2xl border border-gray-100 dark:border-gray-800"
                              key={comment._id}
                            >
                              {
                                 <div className="flex-shrink-0">
                                  {comment.userPhoto ? (
                                     <img
                                      src={comment.userPhoto}
                                      alt={comment.userName}
                                      className="w-10 h-10 rounded-full object-cover"
                                    />
                                  ) : (
                                     <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                                      {comment.userName?.charAt(0)}
                                    </div>
                                  )}
                                </div>
                              }
                              {
                                 <div className="flex-grow">
                                  {
                                     <div className="flex items-baseline justify-between mb-1">
                                      {
                                         <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                                          {comment.userName}
                                        </h4>
                                      }
                                      {
                                         <span className="text-xs text-gray-500">
                                          {new Date(
                                            comment.createdAt,
                                          ).toLocaleDateString()}
                                        </span>
                                      }
                                    </div>
                                  }
                                  {
                                     <p className="text-gray-600 dark:text-gray-400 text-sm whitespace-pre-wrap">
                                      {comment.text}
                                    </p>
                                  }
                                </div>
                              }
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      }
                      {comments.length === 0 && (
                        <div className="text-center py-10 text-gray-500">
                          No comments yet. Be the first to share your thoughts!
                        </div>
                      )}
                    </div>
                  }
                </div>
              }
            </motion.div>
          }
        </div>
      }
    </div>
  );
}
