import React from "react";

export default function UserHistory({ uHistory = [] }) {
    if (!uHistory || uHistory.length === 0) {
        return <h1 className="text-gray-500">No User History Available</h1>;
    }

    return (
        <div className="space-y-4">
            <h1 className="text-xl font-bold">User History:</h1>
            <ul className="space-y-2">
                {uHistory.map((history) => (
                    <li
                        key={history.id}
                        className="p-4 border rounded-lg shadow-sm hover:bg-gray-50 transition"
                    >
                        <div>
                            <strong>User Name:</strong> {history.user_name}
                        </div>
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
