export default function Header() {
  return (
    <header className="flex items-center justify-between border-b bg-white px-8 py-4">
      <div>
        <h2 className="text-2xl font-bold">Welcome back, Hari 👋</h2>
        <p className="text-gray-500">
          Your Personal Operating System
        </p>
      </div>

      <div className="text-gray-500">
        🌙 Dark Mode (Coming Soon)
      </div>
    </header>
  );
}