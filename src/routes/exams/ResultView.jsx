import React from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";
import Loader from "../../components/Loader";

export default function ResultView() {
  const { attemptId } = useParams();
  const [result, setResult] = React.useState(null);

  React.useEffect(() => {
    api
      .get(`/api/results/${attemptId}`)
      .then(({ data }) => setResult(data.result))
      .catch(() => setResult({ error: true }));
  }, [attemptId]);

  if (!result) return <Loader />;
  if (result.error)
    return <div className="text-sm text-gray-600">No result found.</div>;

  const pct = result.maxScore
    ? Math.round((result.score / result.maxScore) * 100)
    : 0;

  // ✅ Calculate stats
  const totalQuestions = result.breakdown.length;
  const correctCount = result.breakdown.filter((b) => b.correct).length;
  const wrongCount = result.breakdown.filter(
    (b) => b.correct === false && b.earned === 0
  ).length;
  const unansweredCount = totalQuestions - (correctCount + wrongCount);

  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="text-xl font-semibold mb-2">
        Result — {result.exam?.title}
      </h3>

      <div className="text-sm text-gray-700 mb-4">
        <strong>Score:</strong> {result.score} / {result.maxScore} ({pct}%)
      </div>

      {/* ✅ Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 text-center">
        <div className="p-3 border rounded bg-green-50">
          <div className="text-lg font-bold text-green-700">{correctCount}</div>
          <div className="text-sm text-gray-600">Correct</div>
        </div>
        <div className="p-3 border rounded bg-rose-50">
          <div className="text-lg font-bold text-rose-600">{wrongCount}</div>
          <div className="text-sm text-gray-600">Wrong</div>
        </div>
        <div className="p-3 border rounded bg-gray-50">
          <div className="text-lg font-bold text-gray-700">
            {unansweredCount}
          </div>
          <div className="text-sm text-gray-600">Unanswered</div>
        </div>
        <div className="p-3 border rounded bg-blue-50">
          <div className="text-lg font-bold text-blue-700">{totalQuestions}</div>
          <div className="text-sm text-gray-600">Total Questions</div>
        </div>
      </div>

      <h4 className="font-medium mb-2">Breakdown</h4>
      <ul className="space-y-3">
        {result.breakdown.map((b, i) => (
          <li key={i} className="border rounded p-3 bg-gray-50">
            <div className="text-sm">
              <strong>Q{i + 1}:</strong>{" "}
              {b.correct ? (
                <span className="text-green-700">Correct</span>
              ) : b.earned === 0 ? (
                <span className="text-rose-600">Wrong</span>
              ) : (
                <span className="text-gray-500">Unanswered</span>
              )}
            </div>
            <div className="text-sm">
              Earned: {b.earned} / {b.points}
            </div>
            {b?.question?.explanation && (
              <div className="text-sm mt-1 text-gray-600">
                <em>Explanation:</em> {b.question.explanation}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
