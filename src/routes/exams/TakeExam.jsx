import React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";
import Loader from "../../components/Loader";
import Timer from "../../components/Timer";
import QuestionCard from "../../components/QuestionCard";
import QuestionNav from "../../components/QuestionNav";

export default function TakeExam() {
  const { id } = useParams();
  const navigate = useNavigate();
  const attemptId = new URLSearchParams(useLocation().search).get("attempt");
  const [exam, setExam] = React.useState(null);
  const [attempt, setAttempt] = React.useState(null);
  const [qi, setQi] = React.useState(0);
  const [flat, setFlat] = React.useState([]);

  React.useEffect(() => {
    (async () => {
      try {
        const [examRes, attRes] = await Promise.all([
          api.get(`/api/exams/${id}`),
          api.get(`/api/attempts/${attemptId}`)
        ]);
        setExam(examRes.data.exam);
        setAttempt(attRes.data.attempt);
      } catch (e) {
        navigate("/exams");
      }
    })();
  }, [id, attemptId, navigate]);

  React.useEffect(() => {
    if (!exam) return;
    const arr = [];
    exam.sections.forEach(s => s.questions.forEach(q => arr.push(q)));
    setFlat(arr);
  }, [exam]);

  if (!exam || !attempt || !flat.length) return <Loader />;

  // map answers for easy lookup
  const answerMap = new Map(attempt.answers.map(a => [a.question.toString(), a]));
  const currQ = flat[qi];
  const currAns = answerMap.get(currQ._id)?.answer;

  const saveAnswer = async (patch) => {
    const body = {
      questionId: currQ._id,
      answer: patch   // ✅ wrap correctly
    };

    console.log("Saving answer:", body);

    try {
      const { data } = await api.patch(`/api/attempts/${attempt._id}/answer`, body);
      setAttempt(data.attempt);
    } catch (e) {
      console.error("Save answer failed", e.response?.data || e);
    }
  };

  const toggleFlag = async () => {
    const flagged = !!answerMap.get(currQ._id)?.flagged;
    try {
      const { data } = await api.patch(`/api/attempts/${attempt._id}/flag`, {
        questionId: currQ._id, flagged: !flagged
      });
      setAttempt(data.attempt);
    } catch (e) {
      console.error("Flag failed", e);
    }
  };

  const onExpire = async () => {
    await submit();
  };

  const submit = async () => {
    try {
      await api.patch(`/api/attempts/${attempt._id}/submit`);
    } catch (e) {
      console.error("Submit failed", e);
    }
    navigate(`/results/${attempt._id}`);
  };

  const answeredSet = new Set(flat.map((q, idx) => answerMap.get(q._id)?.answer ? idx : null).filter(v => v !== null));
  const flaggedSet = new Set(flat.map((q, idx) => answerMap.get(q._id)?.flagged ? idx : null).filter(v => v !== null));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm text-gray-700">Question {qi + 1} of {flat.length}</div>
          <Timer endsAt={attempt.endsAt} onExpire={onExpire} />
        </div>

        <QuestionCard q={currQ} value={currAns} onChange={saveAnswer} />

        <div className="mt-4 flex gap-2">
          <button onClick={() => setQi(Math.max(0, qi - 1))} disabled={qi === 0} className="px-3 py-2 bg-white border rounded">Prev</button>
          <button onClick={() => setQi(Math.min(flat.length - 1, qi + 1))} disabled={qi === flat.length - 1} className="px-3 py-2 bg-white border rounded">Next</button>
          <button onClick={toggleFlag} className="px-3 py-2 bg-yellow-100 border rounded">
            {answerMap.get(currQ._id)?.flagged ? "Unflag" : "Flag"}
          </button>
          <button onClick={submit} className="ml-auto px-4 py-2 bg-primary text-white rounded">Submit</button>
        </div>
      </div>

      <aside className="bg-white p-4 rounded shadow">
        <h4 className="font-medium mb-3">Navigation</h4>
        <QuestionNav
          total={flat.length}
          active={qi}
          answeredSet={answeredSet}
          flaggedSet={flaggedSet}
          onGo={setQi}
        />
      </aside>
    </div>
  );
}
