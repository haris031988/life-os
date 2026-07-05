const menuItems = [
  "Dashboard",
  "Journal",
  "Health",
  "Goals",
  "Finance",
  "Insights",
  "AI Coach",
  "Settings",
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-8">🚀 Life OS</h1>

      <nav>
        <ul className="space-y-3">
          {menuItems.map((item) => (
            <li
              key={item}
              className="rounded-lg px-3 py-2 hover:bg-slate-700 cursor-pointer transition"
            >
              {item}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}