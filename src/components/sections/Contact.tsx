"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { sendSlackNotification } from "@/app/actions";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: "sequin",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
    // Clear error
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: "",
      });
    }
  };

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formState.name.trim()) tempErrors.name = "Name is required.";
    if (formState.email.trim() && !/\S+@\S+\.\S+/.test(formState.email)) {
      tempErrors.email = "Invalid email format.";
    }
    if (!formState.phone.trim()) tempErrors.phone = "Phone number is required.";
    if (!formState.message.trim()) tempErrors.message = "Message is required.";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const result = await sendSlackNotification(formState);
      if (result.success) {
        setIsSubmitted(true);
        setFormState({
          name: "",
          company: "",
          email: "",
          phone: "",
          product: "sequin",
          message: "",
        });
      } else {
        alert(result.error || "Failed to submit inquiry. Please try again later.");
      }
    } catch (error) {
      console.error(error);
      alert("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Contact Information */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 self-start bg-brand-gold/10 px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
                <span className="text-brand-blue text-xs font-semibold uppercase tracking-wider">Get in Touch</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif text-brand-blue font-semibold tracking-tight">
                Request Samples or Get a Custom Quote
              </h2>
              <p className="text-brand-text/75 text-sm sm:text-base leading-relaxed mt-1">
                Interested in testing our threads? Fill out the form or reach out via phone, email, or WhatsApp. We supply custom test reels for multi-head automated evaluations.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-4 p-4 border border-brand-gold/10 rounded bg-brand-blue/5">
                <MapPin size={22} className="text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase font-semibold text-brand-blue tracking-wider">Head Office & Warehouse</h4>
                  <p className="text-xs sm:text-sm text-brand-text/80 mt-1 leading-relaxed">
                    Ground Floor, B-57, Patel Nagar, A. K. Road, Near Bhavani Circle, Surat - 395008
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 border border-brand-gold/10 rounded bg-brand-blue/5">
                <Phone size={22} className="text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase font-semibold text-brand-blue tracking-wider">Phone Helpline</h4>
                  <p className="text-xs sm:text-sm text-brand-text/80 mt-1">
                    <a href="tel:+919664953184" className="hover:text-brand-blue hover:underline">
                      +91 96649 53184
                    </a> (Mon - Sat, 9 AM - 7 PM IST)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 border border-brand-gold/10 rounded bg-brand-blue/5">
                <Mail size={22} className="text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase font-semibold text-brand-blue tracking-wider">Email Inquiry</h4>
                  <p className="text-xs sm:text-sm text-brand-text/80 mt-1">
                    <a href="mailto:sujalkachdiya@gmail.com" className="hover:text-brand-blue hover:underline">
                      sujalkachdiya@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp Direct Link (Highly practical for B2B Indian market) */}
            <a
              href="https://wa.me/919664953184?text=Hi%20Gajanand%20Rayon,%20I%20am%20interested%20in%20your%20embroidery%20threads."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-emerald-500/25 bg-emerald-50 text-emerald-700 text-sm font-semibold px-6 py-3.5 rounded-sm hover:bg-emerald-100 transition-colors"
            >
              <MessageSquare size={18} />
              Chat directly on WhatsApp
            </a>
          </div>

          {/* Right Side: Inquiry Form */}
          <div className="lg:col-span-7 bg-brand-cream border border-brand-gold/15 p-6 sm:p-8 rounded-md shadow-sm">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center py-12 gap-4"
              >
                <div className="bg-emerald-50 text-emerald-500 p-4 rounded-full shadow-sm">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-brand-blue mt-2">
                  Inquiry Submitted Successfully
                </h3>
                <p className="text-brand-text/75 text-sm max-w-sm leading-relaxed">
                  Thank you for contacting Gajanand Rayon. Your inquiry has been successfully received. We will contact you on your email or phone within 24 business hours to arrange sample reels.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand-blue hover:text-brand-gold transition-colors"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3 className="text-xl font-serif font-bold text-brand-blue border-b border-brand-gold/10 pb-4 mb-2">
                  Business Inquiry Form
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs uppercase font-semibold text-brand-text/60 tracking-wider">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      className={`bg-brand-blue/5 border ${
                        errors.name ? "border-red-500" : "border-brand-gold/15"
                      } px-4 py-2.5 rounded-sm text-sm focus:outline-hidden focus:border-brand-gold text-brand-blue`}
                    />
                    {errors.name && <span className="text-[10px] text-red-500 font-medium">{errors.name}</span>}
                  </div>

                  {/* Company Name */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="company" className="text-xs uppercase font-semibold text-brand-text/60 tracking-wider">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formState.company}
                      onChange={handleChange}
                      className="bg-brand-blue/5 border border-brand-gold/15 px-4 py-2.5 rounded-sm text-sm focus:outline-hidden focus:border-brand-gold text-brand-blue"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs uppercase font-semibold text-brand-text/60 tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      className={`bg-brand-blue/5 border ${
                        errors.email ? "border-red-500" : "border-brand-gold/15"
                      } px-4 py-2.5 rounded-sm text-sm focus:outline-hidden focus:border-brand-gold text-brand-blue`}
                    />
                    {errors.email && <span className="text-[10px] text-red-500 font-medium">{errors.email}</span>}
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-xs uppercase font-semibold text-brand-text/60 tracking-wider">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      className={`bg-brand-blue/5 border ${
                        errors.phone ? "border-red-500" : "border-brand-gold/15"
                      } px-4 py-2.5 rounded-sm text-sm focus:outline-hidden focus:border-brand-gold text-brand-blue`}
                    />
                    {errors.phone && <span className="text-[10px] text-red-500 font-medium">{errors.phone}</span>}
                  </div>
                </div>

                {/* Product Select dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="product" className="text-xs uppercase font-semibold text-brand-text/60 tracking-wider">
                    Product Interest
                  </label>
                  <select
                    id="product"
                    name="product"
                    value={formState.product}
                    onChange={handleChange}
                    className="bg-brand-blue/5 border border-brand-gold/15 px-4 py-2.5 rounded-sm text-sm focus:outline-hidden focus:border-brand-gold text-brand-blue"
                  >
                    <option value="sequin">Sequin Thread</option>
                    <option value="leechee">Leechee Thread</option>
                    <option value="polyester">Polyester Thread</option>
                    <option value="all">Interested in All / Custom Request</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs uppercase font-semibold text-brand-text/60 tracking-wider">
                    Message / Specifications Needed <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    className={`bg-brand-blue/5 border ${
                      errors.message ? "border-red-500" : "border-brand-gold/15"
                    } px-4 py-2.5 rounded-sm text-sm focus:outline-hidden focus:border-brand-gold text-brand-blue resize-none`}
                  />
                  {errors.message && <span className="text-[10px] text-red-500 font-medium">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-blue text-brand-cream text-xs font-semibold uppercase tracking-wider py-3.5 rounded-sm hover:bg-brand-gold hover:text-brand-blue transition-colors disabled:opacity-50 mt-2 shadow-sm"
                >
                  {isSubmitting ? (
                    <>Processing Inquiry...</>
                  ) : (
                    <>
                      Submit Inquiry
                      <Send size={14} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
