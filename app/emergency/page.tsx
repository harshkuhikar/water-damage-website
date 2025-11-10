"use client";

import { motion } from "framer-motion";
import { FaPhone, FaClock, FaBolt, FaMapMarkerAlt, FaExclamationTriangle } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const emergencyTypes = [
  {
    title: "Burst Pipes",
    description: "Immediate response for burst or frozen pipes causing flooding",
    response: "15-30 minutes"
  },
  {
    title: "Flooding",
    description: "Natural disasters, storms, or sewage backup flooding",
    response: "30-60 minutes"
  },
  {
    title: "Roof Leaks",
    description: "Storm damage causing water intrusion through the roof",
    response: "1-2 hours"
  },
  {
    title: "Appliance Leaks",
    description: "Water heater, washing machine, or dishwasher failures",
    response: "1-2 hours"
  },
];

const steps = [
  {
    number: "1",
    title: "Call Us Immediately",
    description: "Contact our 24/7 emergency hotline: 1-800-911-9111"
  },
  {
    number: "2",
    title: "Stop the Water",
    description: "If safe, shut off the main water valve to prevent further damage"
  },
  {
    number: "3",
    title: "Document Damage",
    description: "Take photos and videos for insurance claims"
  },
  {
    number: "4",
    title: "Move Valuables",
    description: "Relocate important items to a dry, safe location"
  },
  {
    number: "5",
    title: "Wait for Experts",
    description: "Our team will arrive quickly with professional equipment"
  },
];

export default function EmergencyPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-red-900 to-orange-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="inline-block mb-6"
            >
              <FaExclamationTriangle className="text-6xl text-yellow-300" />
            </motion.div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              24/7 Emergency Response
            </h1>
            <p className="text-xl md:text-2xl text-orange-100 mb-8">
              Water damage doesn't wait. Neither do we. Call now for immediate assistance!
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+18009119111"
              className="inline-flex items-center gap-3 bg-white text-red-600 px-12 py-6 rounded-full text-2xl font-bold shadow-2xl hover:shadow-white/50 transition-all"
              animate={{ boxShadow: ["0 0 0 0 rgba(255,255,255,0.7)", "0 0 0 20px rgba(255,255,255,0)"] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <FaPhone className="animate-pulse" />
              CALL NOW: 1-800-911-9111
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Why Act Fast */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              Why Every Minute Counts
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Water damage spreads rapidly. Quick action can save thousands in repairs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 border-2 border-red-200"
            >
              <div className="text-4xl font-bold text-red-600 mb-4">0-24 Hours</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Critical Period</h3>
              <p className="text-gray-600">Water spreads quickly. Immediate extraction prevents structural damage and mold growth.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-8 border-2 border-orange-200"
            >
              <div className="text-4xl font-bold text-orange-600 mb-4">24-48 Hours</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Mold Begins</h3>
              <p className="text-gray-600">Mold and bacteria start growing. Materials begin to swell and warp.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-yellow-50 to-red-50 rounded-2xl p-8 border-2 border-yellow-200"
            >
              <div className="text-4xl font-bold text-yellow-600 mb-4">48+ Hours</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Severe Damage</h3>
              <p className="text-gray-600">Extensive mold growth, structural damage, and potential health hazards develop.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Emergency Types */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              We Handle All Emergencies
            </h2>
            <p className="text-xl text-gray-600">
              Fast response times for every type of water emergency
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {emergencyTypes.map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all"
              >
                <div className="text-3xl font-bold text-blue-600 mb-3">{type.title}</div>
                <p className="text-gray-600 mb-4">{type.description}</p>
                <div className="flex items-center gap-2 text-green-600 font-bold">
                  <FaClock />
                  <span>{type.response}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What To Do */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
              What To Do Right Now
            </h2>
            <p className="text-xl text-gray-600">
              Follow these steps while waiting for our team
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 items-start bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 shadow-lg"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-2xl font-bold shadow-lg">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">{step.title}</h3>
                  <p className="text-gray-600 text-lg">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-red-900 to-orange-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <FaBolt className="text-6xl mx-auto mb-6 text-yellow-300" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Don't Wait - Call Now!
            </h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
              Our emergency response team is standing by 24/7/365
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+18009119111"
              className="inline-flex items-center gap-3 bg-white text-red-600 px-12 py-6 rounded-full text-2xl font-bold shadow-2xl"
            >
              <FaPhone className="animate-pulse" />
              1-800-911-9111
            </motion.a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
