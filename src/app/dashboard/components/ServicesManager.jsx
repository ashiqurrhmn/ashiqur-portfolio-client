"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import ListEditor from "./ListEditor";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function ServicesManager({ services: initialServices }) {
  const [servicesData, setServicesData] = useState(initialServices || []);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/services`)
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data)) {
          setServicesData(data);
        } else if (initialServices) {
          setServicesData(initialServices);
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
  }, [initialServices]);

  const handleSave = async (newList) => {
    setServicesData(newList);
    try {
      const res = await fetch(`${API_URL}/services`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newList),
      });
      if (res.ok) {
        toast.success("Services saved successfully!");
      } else {
        toast.error("Failed to save services.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error saving services.");
    }
  };

  const servicesSchema = [
    { name: "title", label: "Service Title", type: "text" },
    { name: "text", label: "Description", type: "textarea" },
    { name: "icon", label: "Icon Name (e.g. FlutterIcon, LaravelIcon, ProgrammingIcon)", type: "text" },
  ];

  if (isLoading) return <div className="text-white p-8">Loading...</div>;

  return (
    <div className="animate-in fade-in duration-500">
      <ListEditor
        title="What I'm Doing (Services)"
        subtitle="Manage the services shown on your homepage and CV."
        items={servicesData}
        schema={servicesSchema}
        onSave={handleSave}
      />
    </div>
  );
}
