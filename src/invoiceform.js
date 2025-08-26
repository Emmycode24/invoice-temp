export default function InvoiceForm() {
  return (
    <div className="bg-white border rounded-xl p-6 w-full">
      <h2 className="text-lg font-semibold mb-2">Invoice Details</h2>
      <p className="text-sm text-gray-500 mb-6">Enter invoice details.</p>

      {/* Name Fields */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <input type="text" placeholder="Ex. John" className="border rounded-lg p-2 w-full" />
        <input type="text" placeholder="Ex. John" className="border rounded-lg p-2 w-full" />
      </div>

      {/* Address */}
      <input type="text" placeholder="Ex. 123 Maple Street, Springfield, USA"
        className="border rounded-lg p-2 w-full mb-4" />

      {/* Invoice Number & Currency */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <input type="text" placeholder="INV-0231" className="border rounded-lg p-2 w-full" />
        <input type="text" placeholder="US Dollar" className="border rounded-lg p-2 w-full" />
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <input type="text" placeholder="DD/MM/YYYY" className="border rounded-lg p-2 w-full" />
        <input type="text" placeholder="DD/MM/YYYY" className="border rounded-lg p-2 w-full" />
      </div>

      {/* Product Details */}
      <h2 className="text-lg font-semibold mb-2">Product Details</h2>
      <p className="text-sm text-gray-500 mb-4">Enter product details.</p>

      <div className="space-y-3">
        {[ "Brand Guidelines", "Logo", "3D Animation" ].map((item, idx) => (
          <div key={idx} className="grid grid-cols-4 gap-4">
            <input type="text" defaultValue={item} className="border rounded-lg p-2 col-span-1" />
            <input type="number" defaultValue={1} className="border rounded-lg p-2 col-span-1" />
            <input type="text" defaultValue="$49.00" className="border rounded-lg p-2 col-span-1" />
            <input type="text" defaultValue="$49.00" className="border rounded-lg p-2 col-span-1" />
          </div>
        ))}
      </div>
    </div>
  );
}
