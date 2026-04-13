import { drupal } from "@/lib/drupal"
import ArticleCard from "./components/ArticleCard"
import { draftMode } from "next/headers"

export default async function Home({ searchParams }:any) {
  const {page} = await searchParams;
  const { isEnabled } = await draftMode()
  const pageno = Number(page || 1)
  const articles = await drupal.getResourceCollection(
    "node--article",
    {
      params: {
        include: "field_image,field_user,field_tags",
        fields: {
          "node--article":
            "title,body,path,field_image,field_user,field_tags",
        },
        sort: "-created",
        "page[limit]": 10,
        "page[offset]": (pageno - 1) * 10,
       ...(isEnabled ? {} : { "filter[status]": 1 }),
      },
      withAuth: isEnabled,
    }
  )

  return (
    <div>
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  )
}