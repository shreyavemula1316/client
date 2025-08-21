import React from "react";

export default function Timer({ endsAt, onExpire }) {
  const [remain, setRemain] = React.useState(0);

  React.useEffect(() => {
    const tick = () => {
      const r = Math.max(0, new Date(endsAt).getTime() - Date.now());
      setRemain(r);
      if (r <= 0 && onExpire) onExpire();
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [endsAt, onExpire]);

  const mm = String(Math.floor(remain / 60000)).padStart(2, "0");
  const ss = String(Math.floor((remain % 60000) / 1000)).padStart(2, "0");
  return <div className="text-sm font-medium text-red-600">Time left: {mm}:{ss}</div>;
}
