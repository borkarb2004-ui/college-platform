export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
            Discover Your Dream College
          </h1>

          <p className="text-xl md:text-2xl mb-10 text-blue-100 max-w-3xl mx-auto">
            Search, compare, and explore the best colleges across India with detailed insights.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-10">
            <div className="relative">
              <input
                type="text"
                placeholder="Search colleges by name, city, or course..."
                className="w-full px-6 py-4 rounded-2xl text-lg text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/50"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition">
                Search
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/colleges"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-2xl font-semibold text-lg transition shadow-lg"
            >
              Explore Colleges
            </a>

            <a
              href="/compare"
              className="border-2 border-white hover:bg-white/10 px-8 py-4 rounded-2xl font-semibold text-lg transition"
            >
              Compare Colleges
            </a>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-8 border-b">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-blue-600">1200+</div>
            <div className="text-gray-600">Colleges</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600">500+</div>
            <div className="text-gray-600">Courses</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600">10L+</div>
            <div className="text-gray-600">Students Helped</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600">4.8</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">
          Why Choose Our Platform?
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Everything you need to make the right college decision
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            title="Smart Search"
            description="Filter colleges by location, fees, rankings, courses, and more."
            icon="🔍"
          />
          <FeatureCard
            title="Side-by-Side Comparison"
            description="Compare up to 4 colleges on placements, fees, infrastructure & ROI."
            icon="⚖️"
          />
          <FeatureCard
            title="In-Depth Insights"
            description="Placement stats, alumni reviews, cutoffs, scholarships & more."
            icon="📊"
          />
        </div>
      </div>

      {/* Popular Colleges Teaser */}
      <div className="bg-gray-100 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Popular Colleges This Year</h2>
          {/* You can add college cards here later */}
          <div className="text-center text-gray-500">
            College cards coming soon...
          </div>
        </div>
      </div>
    </div>
  );
}

// Reusable Component
function FeatureCard({ title, description, icon }: { title: string; description: string; icon: string }) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="text-5xl mb-6">{icon}</div>
      <h3 className="text-2xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}