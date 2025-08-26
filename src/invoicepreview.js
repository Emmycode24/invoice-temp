export default function InvoicePreview() {
  return (
    <div className="bg-white border rounded-xl p-6 w-full">
      <h2 className="text-lg font-semibold mb-6">Invoice</h2>

      <div className="text-sm text-gray-600 mb-4">
        <p><span className="font-semibold">Invoice Number:</span> INV-0231</p>
        <p><span className="font-semibold">Billed by:</span> John Jacobs</p>
        <p><span className="font-semibold">Billed to:</span> Acme Corp</p>
      </div>

      <table className="w-full text-sm border-t">
        <thead>
          <tr className="text-left border-b">
            <th className="py-2">Item</th>
            <th className="py-2">QTY</th>
            <th className="py-2">Cost</th>
            <th className="py-2">Total</th>
          </tr>
        </thead>
        <tbody>
          {[
            { name: "Website Design", qty: 1, cost: "$49.00", total: "$49.00" },
            { name: "Logo", qty: 1, cost: "$499.00", total: "$499.00" },
            { name: "3D Animation", qty: 1, cost: "$1232.00", total: "$1232.00" },
            { name: "Framer Sub.", qty: 1, cost: "$49.00", total: "$190.00" },
          ].map((row, idx) => (
            <tr key={idx} className="border-b">
              <td className="py-2">{row.name}</td>
              <td className="py-2">{row.qty}</td>
              <td className="py-2">{row.cost}</td>
              <td className="py-2">{row.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="text-right mt-4 text-sm">
        <p>Subtotal: $1970.00</p>
        <p>Tax (10%): $330.00</p>
        <p>Discount: $0.00</p>
        <p className="font-bold text-lg">Total: $2300.00</p>
      </div>

      <p className="text-xs text-gray-500 mt-6">
        Thank you for your purchase! We appreciate your business and look forward to serving you again.
      </p>
    </div>
  );
}
