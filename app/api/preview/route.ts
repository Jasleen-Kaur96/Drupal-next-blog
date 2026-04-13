import { draftMode } from "next/headers"
import { NextResponse } from "next/server"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)

  const secret = searchParams.get("secret")
  const slug = searchParams.get("slug")

  if (secret !== process.env.DRUPAL_PREVIEW_SECRET) {
    return new NextResponse("Invalid token", { status: 401 })
  }

  if (!slug) {
    return new NextResponse("Missing slug", { status: 400 })
  }

  const draft = await draftMode()
  draft.enable()

  return NextResponse.redirect(new URL(slug, req.url))
}