import React from "react";
import api from "../../api/axios";
import Loader from "../../components/Loader";

export default function Me() {
  const [me, setMe] = React.useState(null);
  React.useEffect(() => {
    api.get("/api/auth/me").then(({data}) => setMe(data.user)).catch(()=>setMe(null));
  }, []);
  if (!me) return <Loader/>;
  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="text-xl font-semibold mb-2">My Profile</h3>
      <div className="text-sm text-gray-700"><strong>Name:</strong> {me.fullName}</div>
      <div className="text-sm text-gray-700"><strong>Email:</strong> {me.email}</div>
    </div>
  );
}
