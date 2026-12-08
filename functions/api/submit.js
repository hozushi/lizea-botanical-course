export async function onRequestPost(context) {
  try {
    const data = await context.request.formData();
    const body = new URLSearchParams();

    for (const [key, value] of data.entries()) {
      if (typeof value === "string") {
        body.append(key, value);
      }
    }

    const response = await fetch(
      context.env.GAS_URL,
      {
        method: "POST",
        body: body,
        redirect: "follow"
      }
    );

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const result = await response.json();

    return Response.json(result);

  } catch (error) {
    return Response.json({
      success: false,
      message: "送信できませんでした。時間をおいて再度お試しください。"
    }, { status: 502 });
  }
}
