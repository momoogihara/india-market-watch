"use client";

import { useState } from "react";
import Header from "@/components/Header";
import { search } from "@/services/api";

export default function Home() {
  // 入力欄の文字 /*queryに格納される*/
  const [query, setQuery] = useState("");

  // チャット履歴メッセージ型を変更する
  // const [messages, setMessages] = useState<string[]>([]);
 
  const [messages, setMessages] = useState<
    {
      role: "user" | "assistant";
      content: string;
    }[]
  >([]);

  // Sendボタン
  const handleSend = async () => {
    if (query.trim() === "") return;

    //setMessages([...messages, query]);

    setMessages([
    ...messages,
    {
      role: "user",
      content: query,
    },
  ]);
    try {
      const result = await search({
        query: query,
      });
      setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: result.answer,
      },
    ]);
      console.log(result);

    } catch (error) {
      console.error(error);
    }
    setQuery("");
  };

  return (
    <main className="flex min-h-screen flex-col bg-gray-100">
      <Header />

      {/* Chat Area */}
      <section className="flex-1 overflow-y-auto p-6">
        {messages.length === 0 ? (
          <p className="text-center text-gray-500">
            Chat messages will appear here.
          </p>
        ) : (
          <div className="mx-auto max-w-4xl space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className="rounded-lg bg-white p-4 shadow"
              >
                <p className="text-sm font-semibold text-blue-600">
                  {message.role === "user" ? "👤 You" : "🤖 Assistant"}
                </p>

                <p className="mt-2 whitespace-pre-wrap">
                  {message.content}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Input Area */}
      <footer className="border-t bg-white p-4">
        <div className="mx-auto flex max-w-4xl gap-2">

          <input
            type="text"
            placeholder="Ask about the India market..."
            value={query}
            onChange={(e) => setQuery(e.target.value)} /*queryが更新される*/
            className="flex-1 rounded-lg border border-gray-300 px-4 py-2"
          />

          <button
            onClick={handleSend}
            className="rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
          >
            Send
          </button>

        </div>
      </footer>
    </main>
  );
}
// export default function Home() {
//   return (
//     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }
