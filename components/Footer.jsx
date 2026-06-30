import React from "react";
import Link from "next/link";
import { Rocket, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      {
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              {
                <div className="md:col-span-1">
                  {
                    <Link
                      href="/"
                      className="flex items-center space-x-2 mb-4"
                    >
                      {
                        <Rocket className="h-6 w-6 text-indigo-600" />
                      }
                      {
                        <span className="font-heading font-bold text-xl text-gray-900">
                          IdeaVault
                        </span>
                      }
                    </Link>
                  }
                  {
                    <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
                      The premier platform for sharing context, validating
                      concepts, and building the next generation of SaaS
                      startups.
                    </p>
                  }
                </div>
              }
              {
                <div>
                  {
                    <h3 className="font-semibold text-gray-900 mb-4 tracking-tight">
                      Platform
                    </h3>
                  }
                  {
                    <ul className="space-y-3">
                      {
                        <li>
                          {
                            <Link
                              href="/ideas"
                              className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
                            >
                              Explore Ideas
                            </Link>
                          }
                        </li>
                      }
                      {
                        <li>
                          {
                            <Link
                              href="/add-idea"
                              className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
                            >
                              Submit Idea
                            </Link>
                          }
                        </li>
                      }
                      {
                        <li>
                          {
                            <Link
                              href="/"
                              className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
                            >
                              Success Stories
                            </Link>
                          }
                        </li>
                      }
                    </ul>
                  }
                </div>
              }
              {
                <div>
                  {
                    <h3 className="font-semibold text-gray-900 mb-4 tracking-tight">
                      Categories
                    </h3>
                  }
                  {
                    <ul className="space-y-3">
                      {
                        <li>
                          {
                            <Link
                              href="/ideas?category=SaaS"
                              className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
                            >
                              SaaS
                            </Link>
                          }
                        </li>
                      }
                      {
                        <li>
                          {
                            <Link
                              href="/ideas?category=FinTech"
                              className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
                            >
                              FinTech
                            </Link>
                          }
                        </li>
                      }
                      {
                        <li>
                          {
                            <Link
                              href="/ideas?category=EdTech"
                              className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
                            >
                              EdTech
                            </Link>
                          }
                        </li>
                      }
                      {
                        <li>
                          {
                            <Link
                              href="/ideas?category=Health"
                              className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
                            >
                              Health & Wellness
                            </Link>
                          }
                        </li>
                      }
                    </ul>
                  }
                </div>
              }
              {
                <div>
                  {
                    <h3 className="font-semibold text-gray-900 mb-4 tracking-tight">
                      Connect
                    </h3>
                  }
                  {
                    <div className="flex space-x-4 mb-4">
                      {
                        <a
                          href="#"
                          className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-500 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                        >
                          {
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              className="w-5 h-5 fill-current"
                            >
                              {
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 5.976H5.078z" />
                              }
                            </svg>
                          }
                        </a>
                      }
                      {
                        <a
                          href="#"
                          className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                        >
                          <Github className="w-5 h-5" />
                        </a>
                      }
                      {
                        <a
                          href="#"
                          className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          <Linkedin className="w-5 h-5" />
                        </a>
                      }
                    </div>
                  }
                  {
                    <a
                      href="mailto:hello@ideavault.com"
                      className="inline-flex items-center text-sm text-gray-500 hover:text-indigo-600 transition-colors"
                    >
                      <Mail className="w-4 h-4 mr-2" />{" "}
                      hello@ideavault.com
                    </a>
                  }
                </div>
              }
            </div>
          }
          {
            <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center">
              {
                <p className="text-sm text-gray-400 mb-4 md:mb-0">
                  © {new Date().getFullYear()} IdeaVault. All rights reserved.
                </p>
              }
              {
                <div className="flex space-x-6 text-sm text-gray-400">
                  {
                    <Link
                      href="#"
                      className="hover:text-gray-600"
                    >
                      Privacy Policy
                    </Link>
                  }
                  {
                    <Link
                      href="#"
                      className="hover:text-gray-600"
                    >
                      Terms of Service
                    </Link>
                  }
                </div>
              }
            </div>
          }
        </div>
      }
    </footer>
  );
};
export default Footer;
