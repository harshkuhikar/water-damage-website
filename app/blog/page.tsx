"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaClock, FaUser, FaArrowRight } from "react-icons/fa";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const blogPosts = [
  {
    id: 1,
    title: "10 Signs You Have Hidden Water Damage",
    excerpt: "Learn to identify the warning signs of water damage before it becomes a major problem in your home.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop",
    author: "John Smith",
    date: "Nov 5, 2025",
    category: "Prevention",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "How to Prevent Frozen Pipes This Winter",
    excerpt: "Essential tips and tricks to protect your pipes from freezing during cold weather months.",
    image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=600&h=400&fit=crop",
    author: "Sarah Johnson",
    date: "Nov 3, 2025",
    category: "Winter Tips",
    readTime: "7 min read"
  },
  {
    id: 3,
    title: "Water Damage vs. Flood Damage: What's the Difference?",
    excerpt: "Understanding the distinction between water and flood damage is crucial for insurance claims.",
    image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&h=400&fit=crop",
    author: "Mike Davis",
    date: "Oct 28, 2025",
    category: "Insurance",
    readTime: "6 min read"
  },
  {
    id: 4,
    title: "The Complete Guide to Mold Prevention",
    excerpt: "Everything you need to know about preventing mold growth after water damage.",
    image: "https://images.unsplash.com/photo-1628744876497-eb30460be9f6?w=600&h=400&fit=crop",
    author: "Emily Chen",
    date: "Oct 25, 2025",
    category: "Mold",
    readTime: "8 min read"
  },
  {
    id: 5,
    title: "Emergency Water Damage Checklist",
    excerpt: "A step-by-step guide on what to do immediately after discovering water damage.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop",
    author: "David Wilson",
    date: "Oct 20, 2025",
    category: "Emergency",
    readTime: "4 min read"
  },
  {
    id: 6,
    title: "Understanding Your Water Damage Insurance Coverage",
    excerpt: "Navigate the complexities of insurance claims for water damage restoration.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop",
    author: "Lisa Anderson",
    date: "Oct 15, 2025",
    category: "Insurance",
    readTime: "10 min read"
  },
];

const categories = ["All", "Prevention", "Winter Tips", "Insurance", "Mold", "Emergency"];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter posts based on active category
  const filteredPosts = activeCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-blue-900 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Water Damage Blog
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Expert tips, guides, and insights on water damage prevention and restoration
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white shadow-md sticky top-20 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeCategory === category
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-blue-50"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Results count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mb-8"
          >
            <p className="text-gray-600 text-lg">
              Showing <span className="font-bold text-blue-600">{filteredPosts.length}</span> {filteredPosts.length === 1 ? 'article' : 'articles'}
              {activeCategory !== "All" && (
                <span> in <span className="font-bold text-blue-600">{activeCategory}</span></span>
              )}
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all overflow-hidden group"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <FaUser />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaClock />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{post.date}</span>
                    <Link href={`/blog/${post.id}`}>
                      <motion.span
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-2 text-blue-600 font-bold cursor-pointer"
                      >
                        Read More <FaArrowRight />
                      </motion.span>
                    </Link>
                  </div>
                </div>
              </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* No results message */}
          {filteredPosts.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">No articles found</h3>
              <p className="text-gray-600 mb-6">Try selecting a different category</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory("All")}
                className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
              >
                View All Articles
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Stay Informed
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Subscribe to our newsletter for water damage prevention tips and exclusive offers
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full text-gray-800 focus:outline-none focus:ring-4 focus:ring-blue-300"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold shadow-xl hover:shadow-2xl transition-all"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
