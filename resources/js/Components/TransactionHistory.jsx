import React from "react";

export default function TransactionHistory({ tHistory = [] }) {
    if (!tHistory || tHistory.length === 0) {
        return <h1 className="text-gray-500">No Transaction History Available</h1>;
    }

    return (
        <div className="space-y-4">
            <h1 className="text-xl font-bold">Transaction History</h1>
            <ul className="space-y-2">
                {tHistory.map((history) => (
                    <li
                        key={history.id}
                        className="p-4 border rounded-lg shadow-sm space-y-1"
                    >
                        <div>
                            <strong>Action:</strong> {history.action}
                        </div>
                        <div>
                            <strong>Changed Data:</strong> {history.changed_data}
                        </div>
                        <div>
                            <strong>Changed at:</strong> {history.updated_at}
                        </div>
                    </li>
                ))}
            </ul>
            <hr className="border-gray-300 mt-4" />
        </div>
    );
}
