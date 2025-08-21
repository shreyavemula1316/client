import React from "react";

export default function QuestionNav({ total, active, answeredSet, flaggedSet, onGo }) {
  return (
    <div className="grid grid-cols-6 gap-2">
      {Array.from({ length: total }).map((_, i) => {
        const idx = i + 1;
        const answered = answeredSet.has(i);
        const flagged = flaggedSet.has(i);
        const base = "w-10 h-10 rounded flex items-center justify-center text-sm font-medium border";
        const style = i === active ? "border-2 border-primary" : "border-gray-200";
        const bg = flagged ? "bg-yellow-100" : answered ? "bg-green-50" : "bg-white";
        return (
          <button
            key={i}
            onClick={() => onGo(i)}
            className={`${base} ${style} ${bg}`}
            title={flagged ? "Flagged" : answered ? "Answered" : "Unanswered"}
          >
            {idx}
          </button>
        );
      })}
    </div>
  );
}
