import Sidebar from "./sidebar";
import InvoiceForm from "./invoiceform";
import InvoicePreview from "./invoicepreview";

export default function InvoicePage() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">New Invoice</h1>
            <p className="text-sm text-gray-500">Generate and send new invoice.</p>
          </div>
          <div className="space-x-3">
            <button className="px-4 py-2 border rounded-lg">Hide Preview</button>
            <button className="px-4 py-2 border rounded-lg">Save as Draft</button>
            <button className="px-4 py-2 bg-black text-white rounded-lg">Send Invoice</button>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-2 gap-6">
          <InvoiceForm />
          <InvoicePreview />
        </div>
      </main>
    </div>
  );
}
