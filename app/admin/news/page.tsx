import { redirect } from "next/navigation";

import { NewsEditor } from "@/components/admin/NewsEditor";

import { getMediaAdmin } from "@/lib/admin/media-access";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata = { title: "Новини · Адмін-панель", robots: { index: false, follow: false } };

export default async function AdminNewsPage() {
  if (!(await getMediaAdmin())) redirect("/login");

  const [posts, images] = await Promise.all([
    prisma.newsPost.findMany({
      orderBy: [{ createdAt: "desc" }],
      take: 150,
      select: {
        id: true,
        title: true,
        excerpt: true,
        body: true,
        coverAssetId: true,
        published: true,
        publishedAt: true,
        createdAt: true,
      },
    }),
    prisma.mediaAsset.findMany({
      where: { resourceType: "image" },
      orderBy: [{ createdAt: "desc" }],
      take: 300,
      select: { id: true, title: true, url: true },
    }),
  ]);

  return (
    <section className="space-y-8">
      <header>
        <p className="text-[11px] font-semibold tracking-[.2em] text-[#3bbba1] uppercase">
          Головна сторінка / Оновлення
        </p>
        <h1 className="mt-3 font-serif text-4xl text-[#f0dfcd] sm:text-5xl">
          Мої <span className="text-[#49bfa7] italic">новини</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#bba396]">
          Додавай прем'єри, зйомки, вистави та інші новини. Чернетки приховані від відвідувачів.
          Опубліковані записи з'являються в секції «Новини» на головній сторінці.
        </p>
      </header>
      <NewsEditor
        posts={posts.map((post) => ({
          ...post,
          createdAt: post.createdAt.toISOString(),
          publishedAt: post.publishedAt?.toISOString() ?? null,
        }))}
        images={images}
      />
    </section>
  );
}
