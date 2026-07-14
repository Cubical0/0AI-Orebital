export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <header className="h-16 border-b flex items-center px-4">
        Header
      </header>

      {/* Main Section */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-60 border-r p-4">
          Sidebar
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>

      {/* Status Bar */}
      <footer className="h-10 border-t flex items-center px-4">
        Status Bar
      </footer>
    </div>
  );
}