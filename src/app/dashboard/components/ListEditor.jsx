"use client";

import { useState } from "react";
import { Plus, Trash2, Edit2, Check, X } from "lucide-react";
import toast from "react-hot-toast";
import ConfirmModal from "./ConfirmModal";

export default function ListEditor({
  items,
  schema,
  onSave,
  title,
  subtitle,
}) {
  const [list, setList] = useState(items || []);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [itemToDelete, setItemToDelete] = useState(null);

  const handleEditClick = (index) => {
    setEditingIndex(index);
    setEditFormData(list[index]);
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditFormData({});
  };

  const handleChange = (e, field) => {
    setEditFormData({
      ...editFormData,
      [field]: e.target.value,
    });
  };

  const handleSaveEdit = (index) => {
    const newList = [...list];
    newList[index] = editFormData;
    setList(newList);
    setEditingIndex(null);
    setEditFormData({});
    onSave(newList);
  };

  const handleDeleteConfirm = () => {
    if (itemToDelete === null) return;
    const index = itemToDelete;
    const newList = list.filter((_, i) => i !== index);
    setList(newList);
    if (editingIndex === index) {
      handleCancelEdit();
    }
    onSave(newList);
    setItemToDelete(null);
  };

  const handleAddNew = () => {
    const emptyItem = schema.reduce((acc, field) => {
      acc[field.name] = "";
      return acc;
    }, {});
    
    const newList = [emptyItem, ...list];
    setList(newList);
    setEditingIndex(0);
    setEditFormData(emptyItem);
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">{title}</h2>
          <p className="text-gray-400 text-sm">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={handleAddNew}
          className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-[#00f7ff] px-4 py-2 rounded-lg border border-white/10 transition-colors text-sm font-medium"
        >
          <Plus size={16} />
          Add New
        </button>
      </div>

      <div className="space-y-4">
        {list.length === 0 && (
          <div className="text-center py-10 bg-white/5 rounded-xl border border-white/5 border-dashed">
            <p className="text-gray-400">No items found. Click "Add New" to get started.</p>
          </div>
        )}

        {list.map((item, index) => {
          const isEditing = editingIndex === index;

          if (isEditing) {
            return (
              <div key={index} className="bg-[#1a1a1c] border border-[#00f7ff]/30 shadow-[0_0_15px_rgba(0,247,255,0.05)] rounded-xl p-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {schema.map((field) => (
                    <div key={field.name} className={`space-y-1 ${field.type === "textarea" ? "md:col-span-2" : ""}`}>
                      <label className="text-xs font-medium text-gray-400 uppercase tracking-wider ml-1">
                        {field.label}
                      </label>
                      {field.type === "textarea" ? (
                        <textarea
                          value={editFormData[field.name] || ""}
                          onChange={(e) => handleChange(e, field.name)}
                          rows={3}
                          className="w-full bg-[#111113] border border-white/10 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-[#00f7ff]/50 transition-all"
                        />
                      ) : field.type === "image" ? (
                        <div className="flex flex-col gap-3">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={async (e) => {
                              const file = e.target.files[0];
                              if (!file) return;
                              const formData = new FormData();
                              formData.append("image", file);
                              const toastId = toast.loading("Uploading image...");
                              try {
                                const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMAGEBB_API}`, {
                                  method: "POST",
                                  body: formData
                                });
                                const data = await res.json();
                                if (data.success) {
                                  setEditFormData({
                                    ...editFormData,
                                    [field.name]: data.data.url
                                  });
                                  toast.success("Image uploaded successfully!", { id: toastId });
                                } else {
                                  toast.error("Failed to upload image.", { id: toastId });
                                }
                              } catch (err) {
                                console.error(err);
                                toast.error("Error uploading image.", { id: toastId });
                              }
                            }}
                            className="w-full bg-[#111113] border border-white/10 rounded-lg p-2 text-gray-400 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#00f7ff]/10 file:text-[#00f7ff] hover:file:bg-[#00f7ff]/20"
                          />
                          {editFormData[field.name] && (
                            <img src={editFormData[field.name]} alt="Preview" className="h-32 w-32 object-cover rounded-lg border border-white/10" />
                          )}
                        </div>
                      ) : (
                        <input
                          type={field.type || "text"}
                          value={editFormData[field.name] || ""}
                          onChange={(e) => handleChange(e, field.name)}
                          className="w-full bg-[#111113] border border-white/10 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-[#00f7ff]/50 transition-all"
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/5 justify-end">
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="px-4 py-2 rounded-lg text-gray-400 hover:text-white transition-colors text-sm font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveEdit(index)}
                    className="flex items-center gap-2 bg-[#00f7ff]/10 hover:bg-[#00f7ff]/20 text-[#00f7ff] px-4 py-2 rounded-lg transition-colors text-sm font-medium"
                  >
                    <Check size={16} />
                    Save
                  </button>
                </div>
              </div>
            );
          }

          return (
            <div key={index} className="bg-[#1a1a1c] border border-white/5 hover:border-white/10 rounded-xl p-5 transition-all group">
              <div className="flex justify-between items-start">
                <div className="space-y-1 flex-1 pr-4">
                  <h4 className="text-white font-semibold text-lg">
                    {item[schema[0].name]}
                  </h4>
                  <p className="text-[#00f7ff] text-sm">
                    {item[schema[1]?.name]}
                  </p>
                  {schema[2] && schema[2].type !== 'textarea' && schema[2].type !== 'image' && (
                    <p className="text-gray-400 text-sm mt-1">
                      {item[schema[2].name]}
                    </p>
                  )}
                  {/* Find image field to show thumbnail */}
                  {schema.find(f => f.type === 'image') && item[schema.find(f => f.type === 'image').name] && (
                    <div className="mt-3">
                      <img src={item[schema.find(f => f.type === 'image').name]} alt="Thumbnail" className="h-12 w-20 object-cover rounded border border-white/10" />
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0 ml-4">
                  <button
                    type="button"
                    onClick={() => handleEditClick(index)}
                    className="p-2 text-gray-400 hover:text-[#00f7ff] hover:bg-[#00f7ff]/10 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setItemToDelete(index)}
                    className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <ConfirmModal
        isOpen={itemToDelete !== null}
        title="Delete Item"
        message="Are you sure you want to delete this item? This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  );
}
