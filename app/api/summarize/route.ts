export async function POST(request: Request) {
  const body = await request.json();
  const text = body.text;

  if (!text || text.trim() === "") {
    return Response.json(
      { error: "요약할 내용을 입력해주세요." },
      { status: 400 }
    );
  }

  const summary = `서버가 만든 임시 요약: ${text.slice(0, 50)}...`;

  return Response.json({
    summary: summary,
  });
}