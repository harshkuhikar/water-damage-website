"use client";

import { motion } from "framer-motion";
import { FaWater, FaHome, FaTools, FaShieldAlt, FaSnowflake, FaFire, FaCheckCircle, FaPhone } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    icon: FaWater,
    title: "Emergency Water Extraction",
    description: "Rapid water removal using industrial-grade equipment to prevent further damage and mold growth.",
    features: ["24/7 Emergency Response", "Advanced Extraction Equipment", "Complete Water Removal", "Moisture Detection"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: FaHome,
    title: "Structural Drying & Dehumidification",
    description: "Complete drying of walls, floors, and ceilings with advanced dehumidification technology.",
    features: ["Industrial Dehumidifiers", "Air Movers", "Moisture Monitoring", "Thermal Imaging"],
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: FaTools,
    title: "Complete Restoration & Repair",
    description: "Full restoration services to return your property to pre-damage condition or better.",
    features: ["Drywall Repair", "Flooring Replacement", "Painting", "Reconstruction"],
    color: "from-orange-500 to-red-500"
  },
  {
    icon: FaShieldAlt,
    title: "Mold Remediation & Prevention",
    description: "Professional mold removal and prevention to ensure a healthy environment for your family.",
    features: ["Mold Inspection", "Safe Removal", "Air Quality Testing", "Prevention Treatment"],
    color: "from-green-500 to-teal-500"
  },
  {
    icon: FaSnowflake,
    title: "Freeze & Burst Pipe Repair",
    description: "Expert repair of burst pipes and freeze-related water damage with emergency response.",
    features: ["Pipe Repair", "Insulation", "Damage Assessment", "Prevention Solutions"],
    color: "from-cyan-500 to-blue-500"
  },
  {
    icon: FaFire,
    title: "Fire & Smoke Damage Cleanup",
    description: "Water damage cleanup after fire suppression and comprehensive smoke damage restoration.",
    features: ["Water Extraction", "Smoke Odor Removal", "Soot Cleaning", "Full Restoration"],
    color: "from-red-500 to-orange-500"
  }
];

export default function ServicesPage() {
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
              Our Professional Services
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Comprehensive water damage restoration solutions for residential and commercial properties
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+18009119111"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-bold shadow-2xl"
            >
              <FaPhone className="animate-pulse" />
              Call Now: 1-800-911-9111
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all overflow-hidden"
              >
                <div className={`h-2 bg-gradient-to-r ${service.color}`} />
                <div className="p-8">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center mb-6 shadow-lg`}>
                    <service.icon className="text-3xl text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-800">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-3">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <FaCheckCircle className="text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Need Immediate Assistance?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Our emergency response team is available 24/7 to help you with any water damage situation
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/contact"
              className="inline-block bg-white text-blue-600 px-12 py-5 rounded-full text-xl font-bold shadow-2xl hover:shadow-white/50 transition-all"
            >
              Get Free Estimate
            </motion.a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
