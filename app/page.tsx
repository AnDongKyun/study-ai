"use client";

import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow">
        <h1 className="mb-2 text-2xl font-bold">
          나의 첫 AI 공부 도우미
        </h1>

        <p className="mb-4 text-gray-600">
          공부할 내용을 입력해보세요.
        </p>

        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="여기에 내용을 입력하세요."
          className="h-48 w-full resize-none rounded-lg border p-3"
        />

        <div className="mt-3 flex items-center justify-between">
          <p>{text.length}자 입력함</p>

          <button
            onClick={() => setText("")}
            className="rounded-lg bg-black px-4 py-2 text-white"
          >
            내용 지우기
          </button>
        </div>
      </div>
    </main>
  );
}