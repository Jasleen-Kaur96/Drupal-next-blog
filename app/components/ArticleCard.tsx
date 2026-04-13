"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import User from "./User"

function ArticleCard({ article }: any) {
  const router = useRouter()

  const imageUrl = article.field_image?.uri?.url
    ? `http://drupal-demo.ddev.site${article.field_image.uri.url}`
    : null

  const author =
    article.field_user?.display_name ||
    article.uid?.display_name ||
    "Unknown"

  const navigateToDetail = () => {
    if (article?.path?.alias) {
      router.push(article.path.alias)
    } else {
      router.push(`/node/${article.drupal_internal__nid}`)
    }
  }

  return (
    <article
      onClick={navigateToDetail}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Image */}
      {imageUrl && (
        <div className="relative h-56 w-full overflow-hidden">
          <Image
            src={imageUrl}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />

          {/* Gradient overlay (matches authors theme) */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="space-y-3 p-5">
        {/* Title */}
        <h2 className="text-xl font-bold leading-snug bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
          {article.title}
        </h2>

        {/* Author */}
        <User author={author}/>

        {/* Body preview */}
        <div
          className="prose prose-sm max-w-none line-clamp-3 text-gray-700"
          dangerouslySetInnerHTML={{
            __html: article.body?.processed || "",
          }}
        />

        {/* Read more */}
        <div className="pt-2">
          <span className="text-sm font-medium text-purple-600 group-hover:text-blue-500 transition">
            Read more →
          </span>
        </div>
      </div>
    </article>
  )
}

export default ArticleCard