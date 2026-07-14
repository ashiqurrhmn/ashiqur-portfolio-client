"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import ConfirmModal from "./ConfirmModal";

const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") || "http://localhost:5000";

export default function ProjectsManager({ projects: initialProjects }) {
  const [projects, setProjects] = useState(initialProjects || []);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState(null);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/api/projects`)
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data)) {
          setProjects(data);
        } else if (initialProjects) {
          setProjects(initialProjects);
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
  }, [initialProjects]);

  const saveProjectsToDb = async (updatedProjects) => {
    try {
      const res = await fetch(`${API_URL}/api/projects`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProjects),
      });
      if (!res.ok) {
        throw new Error("Failed to save projects to database");
      }
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const handleEdit = (project) => {
    setCurrentProject(project);
    setIsEditing(true);
  };

  const handleAdd = () => {
    const maxSerial = projects.reduce((max, p) => (p.serial && parseInt(p.serial) > max ? parseInt(p.serial) : max), 0);
    setCurrentProject({ 
      id: "", 
      title: "", 
      type: "", 
      serial: maxSerial + 1,
      summary: "",
      description: "", 
      features: [],
      technologies: [],
      liveLink: "", 
      githubLink: "", 
      videoLink: "", 
      photo: null 
    });
    setIsEditing(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    // Use the existing or manually set upload time, fallback to now if empty
    const projectWithTime = {
      ...currentProject,
      uploadTime: currentProject.uploadTime || new Date().toISOString()
    };

    let updatedProjects;
    if (!projectWithTime.id) {
      projectWithTime.id = projectWithTime.title.toLowerCase().replace(/ /g, "-");
      updatedProjects = [...projects, projectWithTime];
    } else {
      updatedProjects = projects.map(p => p.id === projectWithTime.id ? projectWithTime : p);
    }
    
    setProjects(updatedProjects);
    setIsEditing(false);
    setCurrentProject(null);
    
    try {
      await saveProjectsToDb(updatedProjects);
      toast.success("Project saved successfully!");
    } catch (error) {
      toast.error("Saved locally, but failed to save to database.");
    }
  };

  const handleDeleteConfirm = async () => {
    if (!projectToDelete) return;
    const updatedProjects = projects.filter(p => p.id !== projectToDelete);
    setProjects(updatedProjects);
    setProjectToDelete(null);
    
    try {
      await saveProjectsToDb(updatedProjects);
      toast.success("Project deleted successfully!");
    } catch (error) {
      toast.error("Deleted locally, but failed to update database.");
    }
  };

  if (isLoading) return <div className="text-white p-8">Loading...</div>;

  if (isEditing) {
    return (
      <div className="animate-in slide-in-from-right-4 duration-300">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">
              {currentProject?.id ? "Edit Project" : "Add New Project"}
            </h2>
            <p className="text-gray-400">Manage project details and showcasing information.</p>
          </div>
          <button 
            onClick={() => setIsEditing(false)}
            className="px-4 py-2 rounded-xl border border-white/10 text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            Cancel
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Project Title</label>
              <input
                type="text"
                required
                value={currentProject?.title || ""}
                onChange={(e) => setCurrentProject({...currentProject, title: e.target.value})}
                className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Serial Number (Order)</label>
              <input
                type="number"
                required
                value={currentProject?.serial || ""}
                onChange={(e) => setCurrentProject({...currentProject, serial: parseInt(e.target.value) || 0})}
                className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Project Category / Type</label>
              <input
                type="text"
                required
                value={currentProject?.type || ""}
                onChange={(e) => setCurrentProject({...currentProject, type: e.target.value})}
                placeholder="e.g. An E-Commerce Application"
                className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Upload Date</label>
              <input
                type="date"
                value={currentProject?.uploadTime ? new Date(currentProject.uploadTime).toISOString().split('T')[0] : ""}
                onChange={(e) => setCurrentProject({...currentProject, uploadTime: new Date(e.target.value).toISOString()})}
                className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white [color-scheme:dark] focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Short Description</label>
              <input
                type="text"
                required
                value={currentProject?.summary || ""}
                onChange={(e) => setCurrentProject({...currentProject, summary: e.target.value})}
                placeholder="A brief summary of the project"
                className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Project Description</label>
              <textarea
                value={currentProject?.description || ""}
                onChange={(e) => setCurrentProject({...currentProject, description: e.target.value})}
                rows="3"
                placeholder="Detailed description of the project, features, and your role..."
                className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
              />
            </div>

            <div className="space-y-4 md:col-span-2">
              <label className="text-sm font-medium text-gray-300 ml-1 mb-3">Key Features</label>
             
              
              {(Array.isArray(currentProject?.features) ? currentProject.features : []).map((feature, idx) => {
                // Support both old flat string format and new object format
                const isObject = typeof feature === 'object' && feature !== null;
                const featureTitle = isObject ? (feature.title || "") : (typeof feature === 'string' ? feature : "");
                const featurePoints = isObject ? (Array.isArray(feature.points) ? feature.points : []) : [];

                return (
                  <div key={idx} className="bg-[#111113] border border-white/5 rounded-2xl overflow-hidden group/card hover:border-[#00f7ff]/20 transition-all duration-300">
                    {/* Feature Card Header */}
                    <div className="flex items-center gap-3 p-4 border-b border-white/5 bg-white/[0.02]">
                      <div className="flex-1 flex items-center gap-3">
                        <input
                          type="text"
                          value={featureTitle}
                          onChange={(e) => {
                            const newFeatures = [...(currentProject?.features || [])];
                            if (isObject) {
                              newFeatures[idx] = { ...feature, title: e.target.value };
                            } else {
                              newFeatures[idx] = { title: e.target.value, points: [] };
                            }
                            setCurrentProject({ ...currentProject, features: newFeatures });
                          }}
                          placeholder="Feature Title (e.g. Authentication & Authorization)"
                          className="flex-1 bg-transparent border-none text-white font-semibold text-base focus:outline-none placeholder:text-gray-600"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const newFeatures = currentProject.features.filter((_, i) => i !== idx);
                          setCurrentProject({ ...currentProject, features: newFeatures });
                        }}
                        className="p-2 text-red-400/60 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                        title="Remove feature section"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                      </button>
                    </div>

                    {/* Bullet Points */}
                    <div className="p-4 space-y-2">
                      {featurePoints.map((point, pointIdx) => (
                        <div key={pointIdx} className="flex items-start gap-2 group/point">
                          <span className="text-[#00f7ff]/50 mt-3 text-xs select-none">•</span>
                          <input
                            type="text"
                            value={point}
                            onChange={(e) => {
                              const newFeatures = [...(currentProject?.features || [])];
                              const newPoints = [...featurePoints];
                              newPoints[pointIdx] = e.target.value;
                              newFeatures[idx] = { ...newFeatures[idx], title: featureTitle, points: newPoints };
                              setCurrentProject({ ...currentProject, features: newFeatures });
                            }}
                            placeholder="Describe this feature point..."
                            className="flex-1 bg-[#1a1a1c] border border-white/5 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-[#00f7ff]/30 focus:text-white transition-all placeholder:text-gray-600"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const newFeatures = [...(currentProject?.features || [])];
                              const newPoints = featurePoints.filter((_, i) => i !== pointIdx);
                              newFeatures[idx] = { ...newFeatures[idx], title: featureTitle, points: newPoints };
                              setCurrentProject({ ...currentProject, features: newFeatures });
                            }}
                            className="mt-1.5 p-1 text-red-400/40 hover:text-red-400 rounded transition-colors opacity-0 group-hover/point:opacity-100"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          const newFeatures = [...(currentProject?.features || [])];
                          const newPoints = [...featurePoints, ""];
                          if (isObject) {
                            newFeatures[idx] = { ...feature, points: newPoints };
                          } else {
                            newFeatures[idx] = { title: featureTitle, points: newPoints };
                          }
                          setCurrentProject({ ...currentProject, features: newFeatures });
                        }}
                        className="text-[#00f7ff]/60 text-xs hover:text-[#00f7ff] transition-colors flex items-center gap-1.5 mt-1 ml-4"
                      >
                        <span className="text-base leading-none">+</span> Add bullet point
                      </button>
                    </div>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  const currentFeatures = Array.isArray(currentProject?.features) ? currentProject.features : [];
                  setCurrentProject({ ...currentProject, features: [...currentFeatures, { title: "", points: [""] }] });
                }}
                className="w-full py-3 border-2 border-dashed border-white/10 rounded-2xl text-[#00f7ff] text-sm hover:border-[#00f7ff]/30 hover:bg-[#00f7ff]/5 transition-all flex items-center justify-center gap-2"
              >
                <span className="text-lg leading-none">+</span> Add Feature Section
              </button>
            </div>

            <div className="space-y-3 md:col-span-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Technologies Used</label>
              {(Array.isArray(currentProject?.technologies) ? currentProject.technologies : typeof currentProject?.technologies === 'string' ? currentProject.technologies.split(',').map(t => t.trim()) : []).map((tech, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <input
                    type="text"
                    value={tech}
                    onChange={(e) => {
                      const newTech = [...(Array.isArray(currentProject?.technologies) ? currentProject.technologies : typeof currentProject?.technologies === 'string' ? currentProject.technologies.split(',').map(t => t.trim()) : [])];
                      newTech[idx] = e.target.value;
                      setCurrentProject({ ...currentProject, technologies: newTech });
                    }}
                    placeholder="Enter a technology (e.g. React, Node.js)"
                    className="flex-1 bg-[#1a1a1c] border border-white/5 rounded-xl p-3 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const currentTech = Array.isArray(currentProject?.technologies) ? currentProject.technologies : typeof currentProject?.technologies === 'string' ? currentProject.technologies.split(',').map(t => t.trim()) : [];
                      const newTech = currentTech.filter((_, i) => i !== idx);
                      setCurrentProject({ ...currentProject, technologies: newTech });
                    }}
                    className="p-3 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-xl transition-colors"
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => {
                  const currentTech = Array.isArray(currentProject?.technologies) ? currentProject.technologies : typeof currentProject?.technologies === 'string' ? currentProject.technologies.split(',').map(t => t.trim()) : [];
                  setCurrentProject({ ...currentProject, technologies: [...currentTech, ""] });
                }}
                className="text-[#00f7ff] text-sm hover:underline mt-2 inline-block"
              >
                + Add Technology
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Live Link</label>
              <input
                type="url"
                value={currentProject?.liveLink || ""}
                onChange={(e) => setCurrentProject({...currentProject, liveLink: e.target.value})}
                placeholder="https://"
                className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">GitHub Link</label>
              <input
                type="url"
                value={currentProject?.githubLink || ""}
                onChange={(e) => setCurrentProject({...currentProject, githubLink: e.target.value})}
                placeholder="https://github.com/..."
                className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Video Demo Link</label>
              <input
                type="url"
                value={currentProject?.videoLink || ""}
                onChange={(e) => setCurrentProject({...currentProject, videoLink: e.target.value})}
                placeholder="https://youtube.com/..."
                className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Project Photo</label>
              <div className={`w-full h-48 border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center transition-all relative overflow-hidden group bg-[#1a1a1c] ${isUploadingImage ? 'opacity-70 pointer-events-none' : 'hover:border-[#00f7ff]/50 cursor-pointer'}`}>
                <input
                  type="file"
                  name="project_photo"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files[0];
                    if (file) {
                      try {
                        setIsUploadingImage(true);
                        const formData = new FormData();
                        formData.append("image", file);
                        const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMAGEBB_API}`, {
                          method: "POST",
                          body: formData
                        });
                        const data = await res.json();
                        if (data.success) {
                          setCurrentProject({...currentProject, photo: data.data.display_url});
                          toast.success("Photo uploaded successfully!");
                        } else {
                          throw new Error("Failed to upload");
                        }
                      } catch (error) {
                        toast.error("Error uploading image");
                      } finally {
                        setIsUploadingImage(false);
                      }
                    }
                  }}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  disabled={isUploadingImage}
                />
                
                {isUploadingImage ? (
                  <div className="flex flex-col items-center justify-center text-center p-4">
                    <div className="w-8 h-8 border-4 border-[#00f7ff] border-t-transparent rounded-full animate-spin mb-3"></div>
                    <h4 className="text-white font-bold text-sm">Uploading...</h4>
                  </div>
                ) : currentProject?.photo ? (
                  <div className="absolute inset-0 w-full h-full">
                    <img src={currentProject.photo} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
                      <div className="px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-white text-xs border border-white/20">
                        Change Photo
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-4">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:bg-[#00f7ff]/10 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00f7ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                    </div>
                    <h4 className="text-white font-bold text-sm mb-1">Upload Project Photo</h4>
                    <p className="text-gray-500 text-xs">Drag & drop or click to browse</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pt-6 flex justify-end">
            <button
              type="submit"
              disabled={isUploadingImage}
              className={`relative overflow-hidden group bg-gradient-to-r from-[#00f7ff] to-[#00d2ff] text-[#0f0f0f] font-bold px-8 py-3 rounded-xl transition-all duration-300 ${isUploadingImage ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              <span className="relative">{isUploadingImage ? 'Uploading Image...' : 'Save Project'}</span>
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Projects Manager</h2>
          <p className="text-gray-400">Manage your featured works and portfolio items.</p>
        </div>
        <button 
          onClick={handleAdd}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00f7ff]/10 text-[#00f7ff] border border-[#00f7ff]/20 hover:bg-[#00f7ff]/20 transition-colors shadow-[0_0_15px_rgba(0,247,255,0.15)]"
        >
          <span className="text-xl leading-none">+</span> Add Project
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {projects.map((project) => (
          <div key={project.id} className="group bg-[#1a1a1c] border border-white/5 p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between hover:border-[#00f7ff]/30 transition-all duration-300">
            <div className="mb-4 sm:mb-0 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#00f7ff]/10 flex items-center justify-center text-[#00f7ff] font-bold shrink-0">
                {project.serial || "-"}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-[#00f7ff] transition-colors">{project.title}</h3>
                <p className="text-sm text-gray-400 mt-1">{project.type}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => handleEdit(project)}
                className="px-4 py-2 rounded-lg bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                Edit
              </button>
              <button 
                onClick={() => setProjectToDelete(project.id)}
                className="px-4 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmModal
        isOpen={projectToDelete !== null}
        title="Delete Project"
        message="Are you sure you want to delete this project? This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setProjectToDelete(null)}
      />
    </div>
  );
}
