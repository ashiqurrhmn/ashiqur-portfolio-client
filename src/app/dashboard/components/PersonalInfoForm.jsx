"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function PersonalInfoForm({ data }) {
  const [formData, setFormData] = useState({
    name: data.name || "",
    role: data.role || "",
    birthday: data.birthday || "",
    description_short: data.description_short || "",
    description_long: data.description_long || "",
    experienceYears: data.experienceYears || "",
    clientsWorldwide: data.clientsWorldwide || "",
    totalProjects: data.totalProjects || "",
    email: data.contact?.email || "",
    phone: data.contact?.phone || "",
    location: data.contact?.location || "",
    home_image: "",
    about_image: "",
    social_github: data.socials?.github || "",
    social_linkedin: data.socials?.linkedin || "",
    social_twitter: data.socials?.twitter || "",
    social_facebook: data.socials?.facebook || "",
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/personal-info`);
        if (res.ok) {
          const fetchedData = await res.json();
          if (Object.keys(fetchedData).length > 0) {
            setFormData(prev => ({ ...prev, ...fetchedData, _id: undefined }));
          }
        }
      } catch (error) {
        console.error("Failed to fetch personal info", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchInfo();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      const payload = { ...formData };
      
      if (payload.home_image instanceof File) {
        const formData = new FormData();
        formData.append("image", payload.home_image);
        const imgRes = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMAGEBB_API}`, {
          method: "POST",
          body: formData,
        });
        const imgData = await imgRes.json();
        if (imgData.success) {
          payload.home_image = imgData.data.display_url;
        } else {
          throw new Error("Failed to upload home image");
        }
      }
      if (payload.about_image instanceof File) {
        const formData = new FormData();
        formData.append("image", payload.about_image);
        const imgRes = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMAGEBB_API}`, {
          method: "POST",
          body: formData,
        });
        const imgData = await imgRes.json();
        if (imgData.success) {
          payload.about_image = imgData.data.display_url;
        } else {
          throw new Error("Failed to upload about image");
        }
      }

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/personal-info`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        toast.success("Personal info saved successfully!");
      } else {
        toast.error("Failed to save personal info.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error saving personal info.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <div className="text-white p-8">Loading...</div>;

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Personal Information</h2>
          <p className="text-gray-400">Manage your basic portfolio details and contact info.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Professional Role</label>
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Date of Birth</label>
            <input
              type="date"
              name="birthday"
              value={formData.birthday}
              onChange={handleChange}
              className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all [color-scheme:dark]"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300 ml-1">Short Description</label>
          <textarea
            name="description_short"
            value={formData.description_short}
            onChange={handleChange}
            rows={2}
            className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all resize-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300 ml-1">Long Description</label>
          <textarea
            name="description_long"
            value={formData.description_long}
            onChange={handleChange}
            rows={5}
            className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all resize-none"
          />
        </div>

        <h3 className="text-xl font-semibold text-white mt-8 mb-4 border-b border-white/10 pb-2">Profile Images</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Home Image Upload */}
          <div className="bg-[#1a1a1c] border border-white/5 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
              <span className="font-semibold text-white">Upload Home Image</span>
            </div>
            
            <div className="w-full h-64 border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center hover:border-[#00f7ff]/50 transition-all cursor-pointer relative overflow-hidden group">
              <input
                type="file"
                name="home_image"
                accept="image/*"
                onChange={(e) => setFormData({ ...formData, home_image: e.target.files[0] })}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              {formData.home_image ? (
                <div className="absolute inset-0 w-full h-full">
                  <img 
                    src={formData.home_image instanceof File ? URL.createObjectURL(formData.home_image) : formData.home_image} 
                    alt="Home Preview" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white font-medium">Change Image</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-4">
                  <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-[#00f7ff]/10 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00f7ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 13v8"/><path d="M12 13l-3 3"/><path d="M12 13l3 3"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>
                  </div>
                  <h4 className="text-white font-bold text-lg mb-1">Drag & drop your image</h4>
                  <p className="text-[#00f7ff]/80 text-sm mb-4">or click to browse</p>
                  <p className="text-gray-500 text-xs font-medium">JPG, PNG, WEBP — Max 10MB</p>
                </div>
              )}
            </div>
          </div>

          {/* About Image Upload */}
          <div className="bg-[#1a1a1c] border border-white/5 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
              <span className="font-semibold text-white">Upload About Image</span>
            </div>
            
            <div className="w-full h-64 border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center hover:border-[#00f7ff]/50 transition-all cursor-pointer relative overflow-hidden group">
              <input
                type="file"
                name="about_image"
                accept="image/*"
                onChange={(e) => setFormData({ ...formData, about_image: e.target.files[0] })}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              {formData.about_image ? (
                <div className="absolute inset-0 w-full h-full">
                  <img 
                    src={formData.about_image instanceof File ? URL.createObjectURL(formData.about_image) : formData.about_image} 
                    alt="About Preview" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white font-medium">Change Image</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-4">
                  <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-[#00f7ff]/10 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00f7ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 13v8"/><path d="M12 13l-3 3"/><path d="M12 13l3 3"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>
                  </div>
                  <h4 className="text-white font-bold text-lg mb-1">Drag & drop your image</h4>
                  <p className="text-[#00f7ff]/80 text-sm mb-4">or click to browse</p>
                  <p className="text-gray-500 text-xs font-medium">JPG, PNG, WEBP — Max 10MB</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-white mt-8 mb-4 border-b border-white/10 pb-2">Contact Details</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Phone</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
            />
          </div>
        </div>


        <h3 className="text-xl font-semibold text-white mt-8 mb-4 border-b border-white/10 pb-2">Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Years of Experience</label>
            <input
              type="text"
              name="experienceYears"
              value={formData.experienceYears}
              onChange={handleChange}
              placeholder="e.g. 02"
              className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Clients Worldwide</label>
            <input
              type="text"
              name="clientsWorldwide"
              value={formData.clientsWorldwide}
              onChange={handleChange}
              placeholder="e.g. +5"
              className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Total Projects</label>
            <input
              type="text"
              name="totalProjects"
              value={formData.totalProjects}
              onChange={handleChange}
              placeholder="e.g. +50"
              className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
            />
          </div>
        </div>

        <h3 className="text-xl font-semibold text-white mt-8 mb-4 border-b border-white/10 pb-2">Social Links</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">GitHub URL</label>
            <input
              type="url"
              name="social_github"
              value={formData.social_github}
              onChange={handleChange}
              placeholder="https://github.com/..."
              className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">LinkedIn URL</label>
            <input
              type="url"
              name="social_linkedin"
              value={formData.social_linkedin}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/..."
              className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Twitter URL</label>
            <input
              type="url"
              name="social_twitter"
              value={formData.social_twitter}
              onChange={handleChange}
              placeholder="https://twitter.com/..."
              className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Facebook URL</label>
            <input
              type="url"
              name="social_facebook"
              value={formData.social_facebook}
              onChange={handleChange}
              placeholder="https://facebook.com/..."
              className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
            />
          </div>
        </div>

        <div className="pt-6 flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="relative overflow-hidden group bg-gradient-to-r from-[#00f7ff] to-[#00d2ff] text-[#0f0f0f] font-bold px-8 py-3 rounded-xl transition-all duration-300 disabled:opacity-50"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
            <span className="relative">{isSaving ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
