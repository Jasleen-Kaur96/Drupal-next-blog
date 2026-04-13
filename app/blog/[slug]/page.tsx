import Tag from "@/app/components/Tag";
import User from "@/app/components/User";
import { drupal } from "@/lib/drupal";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const articles = await drupal.getResourceCollection("node--article", {
    params: {
      fields: {
        "node--article": "path",
      },
      "filter[status]": 1,
    },
  });

  return articles
    .map((article: any) => {
      const alias = article.path?.alias;
      if (!alias) return null;

      const slug = alias.replace(/^\/blog\//, "");

      return { slug };
    })
    .filter(Boolean);
}

export const dynamicParams = true;
export const revalidate = 60;

export default async function ArticlePage({ params }: any) {
  const { slug } = await params;
  const { isEnabled } = await draftMode();
  const path = `/blog/${slug}`;
  let article;
  try {
    article = await drupal.getResourceByPath(path, {
      params: {
        include: "field_image,field_user,field_tags",
      },
      withAuth: isEnabled,
      next: {
        revalidate: isEnabled ? 0 : 60,
      },
    });
  } catch (e) {
    notFound();
  }

  const imageUrl = article.field_image?.uri?.url
    ? `http://drupal-demo.ddev.site${article.field_image.uri.url}`
    : null;

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      {/* Header */}
      <header className="mb-10">
        {/* Title */}
        <h1 className="text-3xl font-bold leading-tight md:text-5xl bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
          {article.title}
        </h1>

        {/* Meta */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-500">
          {article.field_user?.display_name && (
            <User author={article.field_user.display_name} />
          )}

          {article.created && (
            <span>{new Date(article.created).toLocaleDateString()}</span>
          )}

          {article.field_reading_time && (
            <span>{article.field_reading_time} min read</span>
          )}
        </div>
      </header>

      {/* Featured Image */}
      {imageUrl && (
        <div className="relative mb-10 overflow-hidden rounded-2xl">
          <img
            src={imageUrl}
            alt={article.field_image?.resourceIdObjMeta?.alt || article.title}
            className="h-auto w-full object-cover"
          />

          {/* Gradient overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>
      )}

      {/* Tags */}
      {article.field_tags?.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {article.field_tags.map((tag: any, index: number) => (
            <Tag tag={tag} key={index} />
          ))}
        </div>
      )}

      {/* Content */}
      <article
        className="prose prose-lg max-w-none
                   prose-headings:font-semibold
                   prose-headings:bg-gradient-to-r prose-headings:from-purple-600 prose-headings:to-blue-500 prose-headings:bg-clip-text prose-headings:text-transparent
                   prose-a:text-purple-600 hover:prose-a:text-blue-500
                   prose-img:rounded-xl
                   prose-pre:rounded-xl
                   prose-blockquote:border-l-purple-500"
        dangerouslySetInnerHTML={{
          __html: article.body?.processed,
        }}
      />
    </main>
  );
}
