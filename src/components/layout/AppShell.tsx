import Sidebar from "../navigation/Sidebar";
import Header from "./Header";

type AppShellProps = {
  children: React.ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 bg-gray-100">
        <Header />

        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}