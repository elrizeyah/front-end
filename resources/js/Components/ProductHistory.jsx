import React from "react";
import DeletePHistoryButton from "./DeletePHistoryButton";

export default function ProductHistory({ pHistory }) {
  if (!pHistory || pHistory.length === 0) {
    return <h1>No Product History Available</h1>;
  }

  return (
    <div key="product-history" className="space-y-6">
      <h1 className="text-2xl font-bold mb-4">Product History</h1>
      {pHistory.map((history) => (
        <div
          key={history.id}
          className="bg-white p-4 rounded-xl border border-[#e2cdbf] shadow-sm space-y-2"
        >
          <p>
            <strong>Action: </strong> {history.action}
          </p>
          <p>
            <strong>Changed Data: </strong> {history.changed_data}
          </p>
          <p>
            <strong>Changed at: </strong> {history.updated_at}
          </p>
          <DeletePHistoryButton id={history.id} />
        </div>
      ))}
    </div>
  );
}
