import { Link } from "react-router-dom";

export default function ComplaintCard({ c }) {
  return (
    <Link
      to={`/complaint/${c._id}`}
      className="bg-white rounded-xl shadow p-4 hover:scale-[1.01] transition"
    >
      <h3 className="font-bold text-lg">{c.title}</h3>
      <p className="text-gray-600 text-sm">{c.description.slice(0, 80)}...</p>

      <div className="mt-2 flex justify-between items-center">
        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
          {c.category}
        </span>

        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
          {c.status}
        </span>
      </div>
    </Link>
  );
}
