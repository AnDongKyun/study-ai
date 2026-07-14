"use client";

import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSummary() {
    if (text.trim() === "") {
      setSummary("먼저 공부할 내용을 입력해주세요.");
      return;
    }

    try {
      setIsLoading(true);
      setSummary("");

      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: text,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setSummary(data.error ?? "요약 요청에 실패했습니다.");
        return;
      }

      setSummary(data.summary);
    } catch {
      setSummary("서버와 통신하는 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleClear() {
    setText("");
    setSummary("");
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8 text-gray-900">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow">
        <h1 className="mb-2 text-3xl font-extrabold text-gray-950">
          AI 공부 도우미
        </h1>

        <p className="mb-4 font-medium text-gray-700">
          공부할 내용을 입력하고 요약 버튼을 눌러보세요.
        </p>

        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="여기에 공부할 내용을 입력하세요."
          className="h-48 w-full resize-none rounded-lg border border-gray-400 bg-white p-3 text-base font-medium text-gray-950 outline-none placeholder:font-normal placeholder:text-gray-400 focus:border-blue-600"
        />

        <p className="mt-2 text-sm font-medium text-gray-700">
          {text.length}자 입력함
        </p>

        <div className="mt-4 flex gap-2">
          <button
            onClick={handleSummary}
            disabled={isLoading}
            className="rounded-lg bg-blue-700 px-4 py-2 font-bold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-blue-400"
          >
            {isLoading ? "요약 중..." : "요약하기"}
          </button>

          <button
            onClick={handleClear}
            disabled={isLoading}
            className="rounded-lg bg-gray-800 px-4 py-2 font-bold text-white hover:bg-gray-900 disabled:cursor-not-allowed disabled:bg-gray-500"
          >
            내용 지우기
          </button>
        </div>

        {summary && (
          <section className="mt-6 rounded-lg border border-gray-300 bg-gray-50 p-4">
            <h2 className="mb-2 text-lg font-bold text-gray-950">
              요약 결과
            </h2>

            <p className="font-medium text-gray-900">{summary}</p>
          </section>
        )}
      </div>
    </main>
  );
}