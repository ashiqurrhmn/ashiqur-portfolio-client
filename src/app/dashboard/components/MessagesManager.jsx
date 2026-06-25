"use client";

import { useState, useEffect } from "react";
import { Mail, Calendar, User, Search } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") || "http://localhost:5000";

export default function MessagesManager() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    fetch(`${API_URL}/api/messages`)
      .then((res) => res.json())
      .then((data) => {
        setMessages(data || []);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch messages:", err);
        setIsLoading(false);
      });
  }, []);

  const filteredMessages = messages
    .filter(
      (msg) =>
        msg.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.message?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      } else if (sortBy === "oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      } else if (sortBy === "name_asc") {
        return (a.name || "").localeCompare(b.name || "");
      } else if (sortBy === "email_asc") {
        return (a.email || "").localeCompare(b.email || "");
      }
      return 0;
    });

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Mail className="text-[#00f7ff]" /> Contact Messages
          </h2>
          <p className="text-gray-400 text-sm mt-1">View and manage messages sent from your portfolio contact form.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full sm:w-auto px-4 py-2 bg-[#111113] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00f7ff]/50 transition-colors text-sm appearance-none cursor-pointer"
          >
            <option value="newest">Sort by: Newest First</option>
            <option value="oldest">Sort by: Oldest First</option>
            <option value="name_asc">Sort by: Name (A-Z)</option>
            <option value="email_asc">Sort by: Email (A-Z)</option>
          </select>
          
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search name, email, etc..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[#111113] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00f7ff]/50 transition-colors text-sm"
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar pb-10">
        {isLoading ? (
          <div className="flex items-center justify-center h-40">
            <div className="w-8 h-8 border-2 border-[#00f7ff] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredMessages.length > 0 ? (
          filteredMessages.map((msg, idx) => (
            <div key={msg._id || idx} className="bg-[#1a1a1c] border border-white/5 p-5 rounded-2xl shadow-lg hover:border-white/10 transition-colors group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#00f7ff] to-blue-600 opacity-50 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#00f7ff]/10 flex items-center justify-center flex-shrink-0 text-[#00f7ff] font-bold">
                    {msg.name ? msg.name.charAt(0).toUpperCase() : "?"}
                  </div>
                  <div>
                    <h4 className="text-white font-medium flex items-center gap-2">
                      <User className="w-3 h-3 text-gray-500" /> {msg.name}
                    </h4>
                    <a href={`mailto:${msg.email}`} className="text-[#00f7ff] text-sm hover:underline">{msg.email}</a>
                  </div>
                </div>
                <div className="text-gray-500 text-xs flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {msg.createdAt ? new Date(msg.createdAt).toLocaleString() : "Unknown date"}
                </div>
              </div>
              
              <div>
                <h5 className="text-gray-200 font-medium mb-2">{msg.subject || "No Subject"}</h5>
                <p className="text-gray-400 text-sm whitespace-pre-wrap leading-relaxed bg-[#111113] p-4 rounded-xl border border-white/5">{msg.message}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-[#1a1a1c] border border-dashed border-white/10 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
            <Mail className="w-12 h-12 text-gray-600 mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">No messages found</h3>
            <p className="text-gray-400 text-sm">{searchTerm ? "Try adjusting your search criteria." : "You don't have any contact messages yet."}</p>
          </div>
        )}
      </div>
    </div>
  );
}
