type CollegeCardProps = {
  name: string;
  location: string;
  fees: number;
  rating: number;
};

export default function CollegeCard({
  name,
  location,
  fees,
  rating,
}: CollegeCardProps) {
  return (
    <div className="border p-4 rounded-lg shadow-md">
      <h2 className="text-xl font-bold">{name}</h2>

      <p className="text-gray-600">{location}</p>

      <p className="mt-2">Fees: ₹{fees}</p>

      <p>Rating: ⭐ {rating}</p>
    </div>
  );
}