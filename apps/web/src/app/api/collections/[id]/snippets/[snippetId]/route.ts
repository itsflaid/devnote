import { NextResponse } from "next/server"
import { requireUserId } from "@/lib/apiAuth"
import { prisma } from "@/lib/prisma"

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string; snippetId: string }> }) {
  const authResult = await requireUserId()
  if ("error" in authResult) return authResult.error

  const { id, snippetId } = await params
  const { count } = await prisma.snippetCollection.deleteMany({
    where: {
      snippetId: Number(snippetId),
      collectionId: Number(id),
      collection: { userId: authResult.userId },
    },
  })
  if (count === 0) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }
  return NextResponse.json({ ok: true })
}
