'use client';

import React, { useState, useEffect } from "react";
import Link from "next/link";
import axios from 'axios';
import {
  Lightbulb,
  Users,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

const slides = [
  {
    id: 1,
    title: "Share, Validate, and Build Your Next Best Idea",
    description: "IdeaVault is a community of makers, investors, and enthusiasts. Discover trending startup ideas or share your own to get instant feedback.",
    cta: "Explore Ideas",
    link: "/ideas"
  },
  {
    id: 2,
    title: "Connect with Like-minded Founders",
    description: "Join discussions, provide valuable feedback, and find your next co-founder in our growing community.",
    cta: "Join Discussion",
    link: "/login"
  },
  {
    id: 3,
    title: "Turn Concepts into Reality",
    description: "Get the validation you need to start building. Share your problem statement and proposed solution today.",
    cta: "Share an Idea",
    link: "/add-idea"
  }
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [trendingIdeas, setTrendingIdeas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const { data } = await axios.get('/api/ideas/trending');
        setTrendingIdeas(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrending();
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div className="min-h-screen transition-colors">
      {/* Banner Section */}
      <section className="relative pt-20 pb-32 overflow-hidden min-h-[600px] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-white dark:from-gray-800 dark:to-gray-900 z-0" />
        
        {slides.map((slide, index) => (
          <div 
            key={slide.id}
            className={`absolute inset-0 w-full h-full flex flex-col justify-center transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="inline-flex items-center space-x-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-4 py-2 rounded-full mb-8 animate-pulse">
                <Zap className="w-4 h-4" />
                <span className="text-sm font-medium">The #1 Network for Founders - We are Live!</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold font-heading text-gray-900 dark:text-white tracking-tight mb-6">
                {slide.title.split(' ').map((word, i, arr) => 
                   i >= arr.length - 3 ? <span key={i} className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">{word} </span> : word + ' '
                )}
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
                {slide.description}
              </p>
              <div className="flex justify-center">
                <Link
                  href={slide.link}
                  className="px-8 py-4 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition text-lg flex items-center justify-center shadow-lg"
                >
                  {slide.cta} <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slider Controls */}
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-md transition">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-md transition">
          <ChevronRight className="w-6 h-6" />
        </button>
        <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-2 z-20">
           {slides.map((_, i) => (
             <button key={i} onClick={() => setCurrentSlide(i)} className={`w-3 h-3 rounded-full transition-colors ${i === currentSlide ? 'bg-indigo-600' : 'bg-indigo-200'}`} />
           ))}
        </div>
      </section>

      {/* Features/Stats Section */}
      <section className="py-20 border-y border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 text-center">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lightbulb className="w-7 h-7" />
              </div>
              <h3 className="text-4xl font-bold font-heading text-gray-900 dark:text-white mb-2">10k+</h3>
              <p className="text-gray-500 dark:text-gray-400">Startup Ideas Shared</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 text-center">
              <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-4xl font-bold font-heading text-gray-900 dark:text-white mb-2">50k+</h3>
              <p className="text-gray-500 dark:text-gray-400">Active Founders & Builders</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 text-center">
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-4xl font-bold font-heading text-gray-900 dark:text-white mb-2">100%</h3>
              <p className="text-gray-500 dark:text-gray-400">Authentic Feedback</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section (Extra Section 2) */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-heading text-gray-900 dark:text-white mb-4">How IdeaVault Works</h2>
            <p className="text-gray-600 dark:text-gray-300">A simple process to turn your thoughts into the next big thing.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">1</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Share Your Concept</h3>
              <p className="text-gray-600 dark:text-gray-400">Post your startup idea with a clear problem statement and proposed solution.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">2</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Gather Feedback</h3>
              <p className="text-gray-600 dark:text-gray-400">Let the community of builders and investors review and validate your concept.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">3</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Start Building</h3>
              <p className="text-gray-600 dark:text-gray-400">Use the insights gained to iterate, find co-founders, and launch your product.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Ideas Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold font-heading text-gray-900 dark:text-white mb-4">Trending Ideas</h2>
              <p className="text-gray-600 dark:text-gray-300">Discover what the community is actively discussing.</p>
            </div>
            <Link href="/ideas" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline hidden sm:block">
              View all ideas →
            </Link>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div></div>
          ) : trendingIdeas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {trendingIdeas.map((idea) => (
                <div key={idea._id} className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-xl transition flex flex-col h-full">
                  <div className="h-48 bg-gray-200 dark:bg-gray-700 relative overflow-hidden shrink-0">
                    {idea.imageUrl ? (
                       <img src={idea.imageUrl} alt={idea.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                    ) : (
                       <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-100 to-sky-100">
                         <Lightbulb className="w-12 h-12 text-indigo-300" />
                       </div>
                    )}
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex items-center space-x-2 mb-4">
                      <span className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 rounded-full text-xs font-semibold tracking-wide uppercase">
                        {idea.category}
                      </span>
                      <span className="text-gray-400 dark:text-gray-500 text-sm flex items-center">
                        <TrendingUp className="w-3 h-3 mr-1" /> Trending
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white line-clamp-1">{idea.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow line-clamp-2">
                      {idea.shortDescription}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs overflow-hidden shrink-0">
                          {idea.creatorPhoto ? <img src={idea.creatorPhoto} alt="" className="w-full h-full object-cover" /> : idea.creatorName?.charAt(0)}
                        </div>
                        <span className="text-xs text-gray-500 font-medium truncate max-w-[120px]">{idea.creatorName}</span>
                      </div>
                      <Link href={`/ideas/${idea._id}`} className="text-indigo-600 dark:text-indigo-400 font-medium text-sm hover:underline">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
             <div className="text-center py-12 text-gray-500">No trending ideas found.</div>
          )}
          
          <div className="mt-10 text-center sm:hidden">
            <Link href="/ideas" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
              View all ideas →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}