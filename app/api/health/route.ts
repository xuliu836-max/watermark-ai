import { NextResponse } from "next/server";

/** 健康检查，便于部署探活与确认后端已启动 */
export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "shieldmark-api",
    time: new Date().toISOString(),
  });
}
