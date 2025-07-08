export async function POST(req: Request) {
  const { query } = await req.json();

  const res = await fetch("http://ec2-54-173-14-225.compute-1.amazonaws.com:8080/query", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
  });

  const data = await res.json();

  return Response.json(data);
}
