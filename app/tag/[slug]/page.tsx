import ArticleCard from "@/app/components/ArticleCard";
import { drupal } from "@/lib/drupal";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
export async function generateStaticParams() {
  const tags = await drupal.getResourceCollection("taxonomy_term--taxonomy");

  return tags.map((tag: any) => ({
    slug: tag.name,
  }));
}
export const dynamicParams = true;
export const revalidate = 60;

export default async function TagPage({ params }: any) {
  const { slug } = await params;

  const { isEnabled } = await draftMode();
  let tag;
  try {
    const tags = await drupal.getResourceCollection("taxonomy_term--taxonomy", {
      params: {
        "filter[name]": slug,
      },
      next: { revalidate: isEnabled ? 0 : 60 },
    });

    tag = tags[0];
  } catch (e) {
    notFound();
  }

  const articles = await drupal.getResourceCollection("node--article", {
    params: {
      "filter[field_tags.id]": tag.id,
      include: "field_image,field_user,field_tags",
    },
  });

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      {/* Header */}
      <h1 className="mb-8 text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
        Articles tagged with "{tag.name}"
      </h1>

      {/* Articles */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article: any) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>

      {articles.length === 0 && (
        <p className="text-gray-500">No articles found for this tag.</p>
      )}
    </main>
  );
}
