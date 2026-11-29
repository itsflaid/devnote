import { z } from "zod"
import { NextResponse } from "next/server"
import { requireUserId } from "@/lib/apiAuth"
import { prisma } from "@/lib/prisma"
import { handleApiError } from "@/lib/apiError"

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const authResult = await requireUserId()
  if ("error" in authResult) return authResult.error

  const { id } = await params
  const collection = await prisma.collection.findFirst({
    where: { id: Number(id), userId: authResult.userId },
    include: {
      snippets: {
        where: { snippet: { userId: authResult.userId } },
        include: { snippet: { include: { tags: { include: { tag: true } } } } },
      },
    },
  })
  if (!collection) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }
  return NextResponse.json(collection)
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const authResult = await requireUserId()
  if ("error" in authResult) return authResult.error

  try {
    const { id } = await params
    const body = await request.json()
    const input = z.object({ snippetId: z.number() }).parse(body)

    const [collection, snippet] = await Promise.all([
      prisma.collection.findFirst({
        where: { id: Number(id), userId: authResult.userId },
        select: { id: true },
      }),
      prisma.snippet.findFirst({
        where: { id: input.snippetId, userId: authResult.userId },
        select: { id: true },
      }),
    ])
    if (!collection || !snippet) {
      return NextResponse.json({ error: "Not found" }, { status: 404 })
    }

    await prisma.snippetCollection.create({
      data: { collectionId: collection.id, snippetId: snippet.id },
    })
    return NextResponse.json({ ok: true })
  } catch (err) {
    return handleApiError(err)
  }
}
