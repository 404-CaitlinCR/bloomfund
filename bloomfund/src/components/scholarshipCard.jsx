import { Link } from "react-router-dom";
import { useFavorites } from "../context/favouritesContext";
import MatchBadge from "./MatchBadge";
import Tag from "./Tag";

export default function ScholarshipCard({ scholarship }) {
  const { addFavorite, removeFavorite, isFavorited } = useFavorites();

  return (
    <div className="p-4 bg-white border rounded-lg shadow hover:shadow-lg transition">
      <div className="flex justify-between">
        <h3 className="text-xl font-semibold">{scholarship.name}</h3>

        <button
          onClick={() =>
            isFavorited(scholarship.id)
              ? removeFavorite(scholarship.id)
              : addFavorite(scholarship)
          }
        >
          {isFavorited(scholarship.id) ? "💛" : "🤍"}
        </button>
      </div>

      <p className="text-gray-500">${scholarship.amount}</p>
      <p className="text-gray-500">Deadline: {scholarship.deadline}</p>

      <MatchBadge match={scholarship.match} />

      <div className="mt-2 flex gap-2 flex-wrap">
        {scholarship.tags?.map((tag, idx) => (
          <Tag key={idx} text={tag} />
        ))}
      </div>

      <Link
        to={`/scholarships/${scholarship.id}`}
        className="mt-4 block text-indigo-600 hover:underline"
      >
        View Details →
      </Link>
    </div>
  );
}
