import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 border-r bg-gray-100 p-4">
      <h1 className="mb-8 text-xl font-bold">
        India Market Watch
      </h1>

      <nav>
        <ul className="space-y-4">
          <li>
            <Link href="/" className="hover:text-blue-600">
              📊 Dashboard
            </Link>
          </li>

          <li>
            <Link href="/articles" className="hover:text-blue-600">
              📰 Articles
            </Link>
          </li>

          <li>
            <Link href="/reports" className="hover:text-blue-600">
              📈 Market Reports
            </Link>
          </li>

          <li>
            <Link href="/chat" className="hover:text-blue-600">
              💬 AI Chat
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}