import { Star } from "lucide-react";

interface Props {
  rating: number;
  size?: number;
  showValue?: boolean;
}

export default function StarRating({ rating, size = 14, showValue = false }: Props) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={
            star <= Math.floor(rating)
              ? "fill-yellow-400 text-yellow-400"
              : star - 0.5 <= rating
              ? "fill-yellow-200 text-yellow-400"
              : "fill-gray-200 text-gray-200"
          }
        />
      ))}
      {showValue && (
        <span className="ml-1 text-sm text-gray-600">{rating}/5</span>
      )}
    </div>
  );
}
