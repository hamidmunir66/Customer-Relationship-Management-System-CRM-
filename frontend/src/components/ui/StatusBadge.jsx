import React from "react";

const colors = {
  New: "bg-blue-500",
  Contacted: "bg-yellow-500",
  "In Progress": "bg-purple-500",
  Closed: "bg-green-500",
};

const StatusBadge = () => {
  return (
    <>
      <span className={`px-3 py-1 rounded-full text-sm ${colors[status]}`}>
        {status}
      </span>
    </>
  );
};

export default StatusBadge;
