"use client";

import CollegeCard from "@/components/CollegeCard";
import { useState } from "react";

export default function CollegesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("rating");

  const colleges = [
    {
      name: "IIT Bombay",
      location: "Mumbai, Maharashtra",
      fees: 220000,
      rating: 4.8,
      type: "IIT",
      image: "/colleges/iit-bombay.jpg", // Add images later
    },
    {
      name: "College of Engineering Pune (COEP)",
      location: "Pune, Maharashtra",
      fees: 95000,
      rating: 4.5,
      type: "Government",
      image: "/colleges/coep.jpg",
    },
    // Add more colleges here...
  ];

  // Simple filtering & sorting
  const filteredColleges = colleges
    .filter((college) =>
      college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.location.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "fees-low") return a.fees - b.fees;
      if (sortBy === "fees-high") return b.fees - a.fees;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Discover Colleges</h1>
              <p className="text-gray-600 mt-2">Find the best colleges across India</p>
            </div>

            {/* Search Bar */}
            <div className="w-full md:w-96">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by college name or city..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-lg"
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">🔍</span>
              </div>
            </div>
          </div>

          {/* Filters & Sort */}
          <div className="flex flex-wrap items-center gap-4 mt-6">
            <div className="text-sm font-medium text-gray-500">Sort By:</div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-5 py-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
            >
              <option value="rating">Highest Rating</option>
              <option value="fees-low">Fees: Low to High</option>
              <option value="fees-high">Fees: High to Low</option>
            </select>

            <div className="ml-auto text-sm text-gray-500">
              {filteredColleges.length} colleges found
            </div>
          </div>
        </div>
      </div>

      {/* Colleges Grid */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        {filteredColleges.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredColleges.map((college, index) => (
              <CollegeCard
                key={index}
                name={college.name}
                location={college.location}
                fees={college.fees}
                rating={college.rating}
                type={college.type}
                image={college.image}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-400">No colleges found 😔</p>
          </div>
        )}
      </div>
    </div>
  );
}