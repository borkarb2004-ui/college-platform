"use client";

import { useState } from "react";

export default function ComparePage() {
  const [selectedColleges, setSelectedColleges] = useState([
    {
      name: "IIT Bombay",
      location: "Mumbai, Maharashtra",
      fees: 220000,
      rating: 4.8,
      placement: "₹22 LPA",
      type: "IIT",
    },
    {
      name: "College of Engineering Pune (COEP)",
      location: "Pune, Maharashtra",
      fees: 95000,
      rating: 4.5,
      placement: "₹12 LPA",
      type: "Government",
    },
  ]);

  const allColleges = [
    // You can expand this list
    { name: "IIT Bombay", location: "Mumbai, Maharashtra", fees: 220000, rating: 4.8, placement: "₹22 LPA", type: "IIT" },
    { name: "COEP", location: "Pune, Maharashtra", fees: 95000, rating: 4.5, placement: "₹12 LPA", type: "Government" },
    { name: "VIT Vellore", location: "Vellore, Tamil Nadu", fees: 198000, rating: 4.3, placement: "₹8.5 LPA", type: "Private" },
    { name: "IIT Delhi", location: "Delhi", fees: 250000, rating: 4.9, placement: "₹25 LPA", type: "IIT" },
  ];

  const addCollege = (college: any) => {
    if (selectedColleges.length < 4 && !selectedColleges.find(c => c.name === college.name)) {
      setSelectedColleges([...selectedColleges, college]);
    }
  };

  const removeCollege = (index: number) => {
    setSelectedColleges(selectedColleges.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Compare Colleges</h1>
          <p className="text-gray-600">Select up to 4 colleges and compare them side by side</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Add Colleges Section */}
        <div className="mt-8 mb-10">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Add Colleges to Compare</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {allColleges.map((college, idx) => (
              <button
                key={idx}
                onClick={() => addCollege(college)}
                disabled={selectedColleges.some(c => c.name === college.name)}
                className="p-4 bg-white border rounded-2xl hover:border-blue-500 hover:shadow-md transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <p className="font-semibold">{college.name}</p>
                <p className="text-sm text-gray-500">{college.location}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Area */}
        {selectedColleges.length > 0 ? (
          <div className="overflow-x-auto">
            <div
              className="grid gap-6"
              style={{ gridTemplateColumns: `repeat(${selectedColleges.length}, minmax(280px, 1fr))` }}
            >
              {selectedColleges.map((college, index) => (
                <div
                  key={index}
                  className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
                >
                  {/* Card Header */}
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="inline-block px-3 py-1 text-xs font-medium bg-white/20 rounded-full mb-3">
                          {college.type}
                        </span>
                        <h2 className="text-2xl font-bold leading-tight">{college.name}</h2>
                      </div>
                      <button
                        onClick={() => removeCollege(index)}
                        className="text-white/70 hover:text-white text-xl"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="text-blue-100 mt-1">{college.location}</p>
                  </div>

                  {/* Details */}
                  <div className="p-6 space-y-6">
                    <div>
                      <p className="text-gray-500 text-sm">Annual Fees</p>
                      <p className="text-3xl font-bold text-gray-900">₹{college.fees.toLocaleString('en-IN')}</p>
                    </div>

                    <div>
                      <p className="text-gray-500 text-sm">Rating</p>
                      <div className="flex items-center gap-2">
                        <span className="text-4xl font-bold text-amber-500">⭐</span>
                        <span className="text-3xl font-semibold">{college.rating}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-gray-500 text-sm">Average Placement</p>
                      <p className="text-2xl font-semibold text-green-600">{college.placement}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl">
            <p className="text-2xl text-gray-400">No colleges selected yet</p>
            <p className="text-gray-500 mt-2">Add colleges from above to start comparing</p>
          </div>
        )}
      </div>
    </div>
  );
}