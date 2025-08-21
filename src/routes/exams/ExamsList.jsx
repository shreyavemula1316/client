import React from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import Loader from "../../components/Loader";

export default function ExamsList() {
  const [exams, setExams] = React.useState(null);
  React.useEffect(() => {
    api.get("/api/exams").then(({data}) => setExams(data.exams)).catch(()=>setExams([]));
  }, []);
  if (!exams) return <Loader/>;
  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Available Exams</h3>
      <div className="space-y-4">
        {exams.length === 0 && <div className="text-sm text-gray-600">No exams available</div>}
        {exams.map(e => (
          <div key={e._id} className="bg-white p-4 rounded shadow flex items-start justify-between">
            <div>
              <div className="font-medium">{e.title}</div>
              <div className="text-sm text-gray-600">{e.description}</div>
            </div>
            <div>
              <Link to={`/exams/${e._id}/instructions`} className="px-3 py-2 bg-primary text-white rounded">View & Start</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
