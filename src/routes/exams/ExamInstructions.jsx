import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";
import Loader from "../../components/Loader";

export default function ExamInstructions() {
  const { id } = useParams();
  const [exam, setExam] = React.useState(null);
  const navigate = useNavigate();

  React.useEffect(() => {
    api.get(`/api/exams/${id}`).then(({data}) => setExam(data.exam)).catch(()=>setExam(null));
  }, [id]);

  const start = async () => {
    const { data } = await api.post("/api/attempts", { examId: id });
    navigate(`/exams/${id}/take?attempt=${data.attempt._id}`);
  };

  if (!exam) return <Loader/>;
  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="text-xl font-semibold mb-2">{exam.title}</h3>
      <p className="text-sm text-gray-600 mb-4">{exam.description}</p>
      <div className="mb-4">
        <div className="text-sm"><strong>Duration:</strong> {exam.durationMinutes} minutes</div>
      </div>
      <ul className="list-disc pl-5 text-sm text-gray-700 mb-4">
        <li>Do not refresh the page during the exam.</li>
        <li>Your answers are autosaved.</li>
        <li>Timer is enforced by server; exam will auto-submit when time ends.</li>
      </ul>
      <button onClick={start} className="px-4 py-2 bg-primary text-white rounded">Start Exam</button>
    </div>
  );
}
