import React from "react";

export default function TransactionRecords({ tRecords = [] }) {
    if (!tRecords || tRecords.length === 0) {
        return <h1 className="text-gray-500">No Transaction Records Available</h1>;
    }

    return (
        <div className="space-y-4">
            <h1 className="text-xl font-bold">Transaction Records</h1>
            <ul className="space-y-2">
                {tRecords.map((record) => (
                    <li
                        key={record.id}
                        className="p-4 border rounded-lg shadow-sm space-y-1 hover:bg-gray-50 transition"
                    >
                        <a
                            href={`/user/${record.id}`}
                            className="block text-gray-700 hover:text-gray-900"
                        >
                            <div>
                                <strong>User:</strong> {record.user_name}
                            </div>
                            <div>
                                <strong>Quantity:</strong> {record.quantity}
                            </div>
                            <div>
                                <strong>Price:</strong> {record.price}
                            </div>
                            <div>
                                <strong>Total Amount:</strong> {record.total_amount}
                            </div>
                        </a>
                    </li>
                ))}
            </ul>
            <hr className="border-gray-300 mt-4" />
        </div>
    );
}
