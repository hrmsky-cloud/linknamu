import { getDb } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

/** 링크의 클릭 수를 1 늘린다. 실패해도 링크 이동을 막지 않도록 로그만 남긴다. */
export async function recordClick(linkId: string) {
  try {
    const db = getDb();
    if (!db) {
      console.warn("MONGODB_URI가 없어 클릭 수를 저장하지 않았습니다.");
      return;
    }
    await db
      .collection<ClickDoc>("clicks")
      .updateOne(
        { _id: linkId },
        { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
        { upsert: true },
      );
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
  }
}
