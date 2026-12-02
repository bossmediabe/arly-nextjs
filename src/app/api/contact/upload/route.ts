import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";

// Issues short-lived, scoped upload tokens so the browser can upload the file
// straight to Vercel Blob storage — this bypasses the ~4.5MB request body limit
// that a normal serverless route handler would hit well before reaching 40MB.
export async function POST(request: Request) {
  const body = (await request.json()) as HandleUploadBody;

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: [
          "image/jpeg",
          "image/png",
          "image/webp",
          "image/gif",
          "image/heic",
          "application/pdf",
        ],
        addRandomSuffix: true,
        maximumSizeInBytes: 40 * 1024 * 1024, // 40MB
      }),
      onUploadCompleted: async () => {
        // No-op: the client sends the resulting URL on to /api/contact itself.
      },
    });

    return NextResponse.json(jsonResponse);
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 }
    );
  }
}
