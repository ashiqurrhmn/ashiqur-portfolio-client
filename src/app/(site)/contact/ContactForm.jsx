"use client";

import { useState } from "react";
import { CheckCircle, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null); // 'loading', 'success', 'error'

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    
    try {
      const res = await fetch(`${apiUrl}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-group">
        <input 
          type="text" 
          name="name" 
          value={formData.name} 
          onChange={handleChange} 
          placeholder="Name *" 
          required 
        />
      </div>
      <div className="input-group">
        <input 
          type="email" 
          name="email" 
          value={formData.email} 
          onChange={handleChange} 
          placeholder="Email *" 
          required 
        />
      </div>
      <div className="input-group">
        <input 
          type="text" 
          name="subject" 
          value={formData.subject} 
          onChange={handleChange} 
          placeholder="Your Subject *" 
        />
      </div>
      <div className="input-group">
        <textarea 
          name="message" 
          value={formData.message} 
          onChange={handleChange} 
          placeholder="Your Message *" 
          required
        ></textarea>
      </div>
      <div className="input-group">
        <button 
          className="theme-btn" 
          type="submit" 
          disabled={status === "loading"}
          style={{ opacity: status === "loading" ? 0.7 : 1, cursor: status === "loading" ? "not-allowed" : "pointer" }}
        >
          {status === "loading" ? "Sending..." : "Send Message"}
        </button>
      </div>
      
      {status === "success" && (
        <div className="mt-6 p-5 bg-gradient-to-r from-emerald-500/10 to-green-500/5 border border-emerald-500/20 rounded-xl flex items-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <CheckCircle className="text-emerald-500 w-5 h-5" />
          </div>
          <div>
            <h4 className="text-emerald-500 font-medium mb-0.5">Message Sent!</h4>
            <p className="text-sm text-emerald-500/80 m-0">I will reply to you as soon as possible.</p>
          </div>
        </div>
      )}
      {status === "error" && (
        <div className="mt-6 p-5 bg-gradient-to-r from-rose-500/10 to-red-500/5 border border-rose-500/20 rounded-xl flex items-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center">
            <AlertCircle className="text-rose-500 w-5 h-5" />
          </div>
          <div>
            <h4 className="text-rose-500 font-medium mb-0.5">Oops!</h4>
            <p className="text-sm text-rose-500/80 m-0">Failed to send message. Please try again later.</p>
          </div>
        </div>
      )}
    </form>
  );
}
