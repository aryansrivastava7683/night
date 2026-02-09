import { NextResponse } from "next/server";

const PLAYER_NAME = "Night";
const PLAYER_TAG = "fked";
const REGION = "ap";

export async function GET() {
  const apiKey = process.env.HENRIK_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "HENRIK_KEY not configured" },
      { status: 500 }
    );
  }

  try {
    // Use v2 for detailed MMR data (v1 is deprecated)
    const response = await fetch(
      `https://api.henrikdev.xyz/valorant/v2/mmr/${REGION}/${encodeURIComponent(PLAYER_NAME)}/${encodeURIComponent(PLAYER_TAG)}`,
      {
        headers: {
          Authorization: apiKey,
        },
        next: { revalidate: 120 }, // cache for 2 minutes
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("[v0] Henrik API error:", response.status, errorText);
      return NextResponse.json(
        { error: `Henrik API returned ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    console.log("[v0] Henrik API raw response status:", data.status);
    console.log("[v0] Henrik API data keys:", data.data ? Object.keys(data.data) : "no data");
    console.log("[v0] Henrik current_data:", JSON.stringify(data.data?.current_data, null, 2));
    console.log("[v0] Henrik highest_rank:", JSON.stringify(data.data?.highest_rank, null, 2));
    return NextResponse.json(data);
  } catch (error) {
    console.error("[v0] Failed to fetch MMR:", error);
    return NextResponse.json(
      { error: "Failed to fetch MMR data" },
      { status: 500 }
    );
  }
}
