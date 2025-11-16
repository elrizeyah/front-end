import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { MantineProvider } from "@mantine/core";
import Menu from "@/Components/Menu";

export default function TransactionDetails({ transaction, auth }) {
  return (
    <MantineProvider withGlobalStyles withNormalizeCSS>
      <AuthenticatedLayout
        user={auth?.user}
        header={
          <>
            <h2 className="text-xl font-semibold leading-tight text-gray-800">
              Dashboard
            </h2>
            <Menu />
          </>
        }
      >
        <div className="p-6 max-w-3xl mx-auto bg-white border border-gray-200 shadow-md rounded-lg">
          <h1 className="text-2xl font-bold mb-4">Transaction Details</h1>

          <div className="text-gray-700 space-y-2">
            <p>
              <strong>User: </strong> {transaction.user_name}
            </p>
            <p>
              <strong>Quantity: </strong> {transaction.quantity}
            </p>
            <p>
              <strong>Price: </strong> ₱ {transaction.price}
            </p>
            <p>
              <strong>Total Amount: </strong> ₱ {transaction.total_amount}
            </p>
          </div>
        </div>
      </AuthenticatedLayout>
    </MantineProvider>
  );
}
