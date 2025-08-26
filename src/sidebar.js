export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col justify-between">
      <div>
        <h1 className="text-lg font-bold mb-6">Knockturnals</h1>
        <nav className="space-y-4 text-gray-600">
          <a href="#" className="block hover:text-black">Dashboard</a>
          <a href="#" className="block hover:text-black">Transactions</a>
          <a href="#" className="block hover:text-black">Wallet</a>
          <a href="#" className="block font-semibold text-black">Invoice</a>
          <a href="#" className="block hover:text-black">Budgeting</a>
          <a href="#" className="block hover:text-black">Reports</a>
        </nav>
      </div>
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 rounded-full bg-gray-300"></div>
        <div>
          <p className="text-sm font-medium">John Jacobs</p>
          <p className="text-xs text-gray-500">johnjacobs@gmail.com</p>
        </div>
      </div>
    </aside>
  );
}
