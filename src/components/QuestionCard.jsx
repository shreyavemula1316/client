import React from "react";

export default function QuestionCard({ q, value, onChange }) {
  if (!q) return null;
  const type = q.type;

  const handleOpt = (id, checked) => {
    if (type === "mcq" || type === "tf") onChange({ optionIds: [id] });
    if (type === "multi") {
      const set = new Set(value?.optionIds || []);
      if (checked) set.add(id); else set.delete(id);
      onChange({ optionIds: Array.from(set) });
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow-sm border">
      <p className="font-medium mb-3">{q.text}</p>

      {["mcq","multi","tf"].includes(type) && q.options?.map(o => {
        const isChecked = Boolean(value?.optionIds?.includes(o._id));
        const inputType = type === "multi" ? "checkbox" : "radio";
        return (
          <label key={o._id} className="flex items-center gap-3 mb-2 cursor-pointer">
            <input
              type={inputType}
              name={`q-${q._id}`}
              checked={isChecked}
              onChange={e => handleOpt(o._id, e.target.checked)}
              className="form-checkbox h-4 w-4 text-primary"
            />
            <span>{o.text}</span>
          </label>
        );
      })}

      {type === "short" && (
        <textarea
          rows={4}
          value={value?.text || ""}
          onChange={e => onChange({ text: e.target.value })}
          placeholder="Type your answer"
          className="w-full mt-2 border rounded p-2 text-sm"
        />
      )}
    </div>
  );
}
