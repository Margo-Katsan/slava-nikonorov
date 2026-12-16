"use server";

import { revalidatePath } from "next/cache";

import { getMediaAdmin } from "@/lib/admin/media-access";
import { prisma } from "@/lib/prisma";

export type NewsInput = {
  id: string | null;
  title: string;
  excerpt: string;
  body: string;
  coverAssetId: string | null;
  published: boolean;
};

export type NewsActionResult =
  { ok: true; message: string; id: string } | { ok: false; message: string };

function invalidate(id?: string) {
  revalidatePath("/home");
  revalidatePath("/news");
  revalidatePath("/admin/news");
  if (id) revalidatePath(`/news/${id}`);
}

function ensureText(value: unknown, label: string, limit: number, required: boolean): string {
  if (typeof value !== "string") throw new Error(`Некоректне поле «${label}».`);
  const cleaned = value.trim();
  if ((required && !cleaned) || cleaned.length > limit) {
    throw new Error(
      `«${label}»: ${required ? "заповніть поле, максимум" : "максимум"} ${limit} символів.`,
    );
  }
  return cleaned;
}

export async function saveNewsPost(input: NewsInput): Promise<NewsActionResult> {
  // Server Actions are public HTTP endpoints: enforce MFA-aware authorization here.
  if (!(await getMediaAdmin())) {
    return { ok: false, message: "Доступ заборонено. Увійдіть знову." };
  }

  try {
    if (!input || typeof input !== "object" || typeof input.published !== "boolean") {
      throw new Error("Некоректні дані новини.");
    }
    const id = input.id == null ? null : ensureText(input.id, "ID", 128, true);
    const title = ensureText(input.title, "Заголовок", 160, true);
    const excerpt = ensureText(input.excerpt, "Короткий опис", 380, true);
    const body = ensureText(input.body, "Повний текст", 20000, true);
    const coverAssetId =
      input.coverAssetId == null
        ? null
        : ensureText(input.coverAssetId, "Обкладинка", 128, false) || null;

    if (coverAssetId) {
      const image = await prisma.mediaAsset.findFirst({
        where: { id: coverAssetId, resourceType: "image" },
        select: { id: true },
      });
      if (!image) throw new Error("Фото не знайдено в медіатеці. Оберіть інше зображення.");
    }

    let savedId: string;
    if (id) {
      const existing = await prisma.newsPost.findUnique({
        where: { id },
        select: { id: true, publishedAt: true },
      });
      if (!existing) throw new Error("Новину не знайдено.");

      const result = await prisma.newsPost.update({
        where: { id },
        data: {
          title,
          excerpt,
          body,
          coverAssetId,
          published: input.published,
          publishedAt: input.published ? (existing.publishedAt ?? new Date()) : null,
        },
        select: { id: true },
      });
      savedId = result.id;
    } else {
      const created = await prisma.newsPost.create({
        data: {
          title,
          excerpt,
          body,
          coverAssetId,
          published: input.published,
          publishedAt: input.published ? new Date() : null,
        },
        select: { id: true },
      });
      savedId = created.id;
    }
    invalidate(savedId);
    return {
      ok: true,
      id: savedId,
      message: input.published
        ? "Збережено. Новину опубліковано на сайті."
        : "Збережено як чернетку.",
    };
  } catch (error) {
    if (
      error instanceof Error &&
      /^(Некоректн|«|Фото не знайдено|Новину не знайдено)/.test(error.message)
    ) {
      return { ok: false, message: error.message };
    }
    console.error("saveNewsPost error", error);
    return { ok: false, message: "Не вдалося зберегти новину. Спробуйте ще раз." };
  }
}

export async function deleteNewsPost(id: string): Promise<NewsActionResult> {
  if (!(await getMediaAdmin())) {
    return { ok: false, message: "Доступ заборонено. Увійдіть знову." };
  }
  if (typeof id !== "string" || !id || id.length > 128) {
    return { ok: false, message: "Некоректний ID новини." };
  }
  try {
    const result = await prisma.newsPost.deleteMany({ where: { id } });
    if (result.count !== 1) return { ok: false, message: "Новину не знайдено." };
    invalidate(id);
    // Cloudinary media is deliberately retained in the shared media library.
    return { ok: true, id, message: "Новину видалено. Фото в медіатеці збережено." };
  } catch (error) {
    console.error("deleteNewsPost error", error);
    return { ok: false, message: "Не вдалося видалити новину." };
  }
}
