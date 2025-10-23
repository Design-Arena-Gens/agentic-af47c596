import { NextResponse } from "next/server";
import { generateDailyPost } from "@/lib/generatePost";

export const revalidate = 3600;

export async function GET() {
  try {
    const post = await generateDailyPost();
    return NextResponse.json(post, {
      headers: {
        "Cache-Control": "s-maxage=1800, stale-while-revalidate=60"
      }
    });
  } catch (error) {
    console.error("Failed to build daily post", error);
    return NextResponse.json(
      {
        error: "Unable to craft the daily post right now. Check back soon!"
      },
      { status: 500 }
    );
  }
}
