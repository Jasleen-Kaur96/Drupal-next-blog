import { drupal } from "@/lib/drupal"
import Link from "next/link"

export default async function AuthorsPage() {
  const [authors, articles] = await Promise.all([
    drupal.getResourceCollection("user--user"),
    drupal.getResourceCollection("node--article", {
      params: {
        include: "field_user",
      },
    }),
  ])


  const articlesMap = new Map()

  articles.forEach((article: any) => {
    const author = article.field_user
    if (!author) return

    if (!articlesMap.has(author.id)) {
      articlesMap.set(author.id, [])
    }

    articlesMap.get(author.id).push(article)
  })

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      {/* Header */}
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
          Authors
        </h1>
        <p className="mt-3 text-gray-500">
          Discover articles written by our contributors
        </p>
      </header>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {authors.map((author: any) => {
          const authorArticles = articlesMap.get(author.id) || []
          const name =
            author.display_name || author.name || "Unknown"

          return (
            <div
              key={author.id}
              className="group relative overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-xl"
            >
              {/* Gradient top bar */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 to-blue-500" />

              {/* Avatar (initials) */}
              <div className="mb-4 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold">
                  {name.charAt(0)}
                </div>

                <div>
                  <h2 className="text-lg font-semibold">
                    {name}
                  </h2>
                  <p className="text-xs text-gray-500">
                    {authorArticles.length}{" "}
                    {authorArticles.length === 1
                      ? "article"
                      : "articles"}
                  </p>
                </div>
              </div>

              {/* Articles */}
              {authorArticles.length > 0 ? (
                <ul className="space-y-2">
                  {authorArticles.slice(0, 3).map((article: any) => {
                    const slug =
                      article.path?.alias?.split("/").pop() ||
                      article.drupal_internal__nid

                    return (
                      <li key={article.id}>
                        <Link
                          href={`/blog/${slug}`}
                          className="text-sm text-blue-600 hover:underline"
                        >
                          {article.title}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <p className="text-sm text-gray-400 italic">
                  No articles yet
                </p>
              )}

            </div>
          )
        })}
      </div>
    </main>
  )
}