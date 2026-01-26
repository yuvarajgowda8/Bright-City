import { Link } from "react-router-dom";

export default function ComplaintCard({ c }) {
  return (
    <Link
      to={`/complaint/${c._id}`}
      className="group rounded-2xl bg-white/5 border border-white/10 p-5 hover:bg-white/10 transition text-white"
    >
      <h3 className="font-bold text-lg group-hover:text-white">
        {c.title}
      </h3>

      <p className="text-sm text-white/70 mt-2">
        {c.description.slice(0, 90)}...
      </p>

      <div className="mt-4 flex justify-between items-center">
        <span className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/10">
          {c.category}
        </span>

        <span className="text-xs px-3 py-1 rounded-full bg-green-500/20 border border-green-400/20 text-green-200">
          {c.status}
        </span>
      </div>
    </Link>
  );
}