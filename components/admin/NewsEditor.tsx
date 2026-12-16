"use client";

import { useState, useTransition } from "react";

import { ArrowUpRight, FilePlus2, ImagePlus, PencilLine, Save, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { type NewsInput, deleteNewsPost, saveNewsPost } from "@/app/admin/news/actions";

type AdminNews = {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  coverAssetId: string | null;
  published: boolean;
  publishedAt: string | null;
  createdAt: string;
};
type MediaImage = { id: string; title: string; url: string };

const empty: NewsInput = {
  id: null,
  title: "",
  excerpt: "",
  body: "",
  coverAssetId: null,
  published: false,
};

const field =
  "mt-2 w-full rounded-xl border border-[#765547] bg-[#1e1715] px-4 py-3 text-sm text-[#f0dfcd] outline-none placeholder:text-[#826e62] focus:border-[#4dbaa2] focus:ring-1 focus:ring-[#4dbaa2]/50";

export function NewsEditor({ posts, images }: { posts: AdminNews[]; images: MediaImage[] }) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<NewsInput>(empty);
  const [busy, startTransition] = useTransition();
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const currentImage = images.find((image) => image.id === draft.coverAssetId);

  const modify = <K extends keyof NewsInput>(key: K, value: NewsInput[K]) => {
    setDraft((old) => ({ ...old, [key]: value }));
    setNotice(null);
  };

  function edit(post: AdminNews) {
    setEditingId(post.id);
    setDraft({
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      body: post.body,
      coverAssetId: post.coverAssetId,
      published: post.published,
    });
    setNotice(null);
  }

  function create() {
    setEditingId(null);
    setDraft({ ...empty });
    setNotice(null);
  }

  function save() {
    setNotice(null);
    startTransition(async () => {
      try {
        const result = await saveNewsPost(draft);
        setNotice({ ok: result.ok, text: result.message });
        if (result.ok) {
          setEditingId(result.id);
          setDraft((old) => ({ ...old, id: result.id }));
          router.refresh();
        }
      } catch {
        setNotice({ ok: false, text: "З'єднання перервано. Перевір інтернет та спробуй знову." });
      }
    });
  }

  function remove() {
    if (!editingId || busy) return;
    if (!window.confirm("Видалити цю новину назавжди? Фото в медіатеці залишиться.")) return;
    startTransition(async () => {
      try {
        const result = await deleteNewsPost(editingId);
        setNotice({ ok: result.ok, text: result.message });
        if (result.ok) {
          setEditingId(null);
          setDraft({ ...empty });
          router.refresh();
        }
      } catch {
        setNotice({ ok: false, text: "Не вдалося виконати запит. Спробуй знову." });
      }
    });
  }

  return (
    <div className="grid min-w-0 gap-6 xl:grid-cols-[minmax(270px,.72fr)_minmax(0,1.4fr)]">
      <aside className="self-start rounded-[22px] border border-[#584038] bg-[#291d19] p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-[#674939] pb-4">
          <h2 className="font-serif text-xl text-[#f1dfce]">
            Усі записи <span className="text-sm text-[#af9280]">({posts.length})</span>
          </h2>
          <button
            type="button"
            onClick={create}
            disabled={busy}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#1e6757] px-4 text-xs font-semibold text-white hover:bg-[#267a68] disabled:opacity-50"
          >
            <FilePlus2 size={15} /> Нова
          </button>
        </div>
        <div className="mt-4 max-h-[610px] space-y-2 overflow-y-auto pr-1">
          {posts.length === 0 && (
            <p className="px-1 py-6 text-sm leading-6 text-[#ae988b]">
              Поки немає новин. Створи першу за допомогою кнопки «Нова».
            </p>
          )}
          {posts.map((post) => (
            <button
              key={post.id}
              type="button"
              disabled={busy}
              onClick={() => edit(post)}
              className={`flex min-h-20 w-full min-w-0 items-start gap-3 rounded-xl border px-3 py-3 text-left transition-colors disabled:opacity-50 ${editingId === post.id ? "border-[#47b9a0] bg-[#224137]/55" : "border-[#63483b] bg-[#33251f] hover:border-[#94745b]"}`}
            >
              <PencilLine size={16} className="mt-1 shrink-0 text-[#65bea9]" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 block font-serif text-base leading-5 text-[#f0dfcd]">
                  {post.title}
                </span>
                <span className="mt-2 flex flex-wrap items-center gap-2 text-[10px] text-[#c8b0a0]">
                  <span className={post.published ? "text-[#6fdbb9]" : "text-[#ceb083]"}>
                    {post.published ? "● Опубліковано" : "○ Чернетка"}
                  </span>
                  <span>{new Date(post.createdAt).toLocaleDateString("uk-UA")}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </aside>

      <div className="min-w-0 rounded-[22px] border border-[#6f5040] bg-[#2b201b] p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#6b4d3c]/60 pb-5">
          <div>
            <p className="text-[10px] tracking-[.2em] text-[#52bba5] uppercase">
              Редактор / Новина
            </p>
            <h2 className="mt-2 font-serif text-2xl text-[#f2dfcb]">
              {editingId ? "Редагувати запис" : "Нова новина"}
            </h2>
          </div>
          {editingId && draft.published && (
            <Link
              href={`/news/${editingId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#6e6852] px-3 text-xs text-[#e6d9c6] hover:border-[#5fd0b5]"
            >
              На сайті <ArrowUpRight size={15} />
            </Link>
          )}
        </div>

        <div className="mt-6 space-y-5">
          <label className="block text-sm text-[#dbc7b5]">
            Заголовок <span className="text-[#6bc7b0]">*</span>
            <input
              type="text"
              maxLength={160}
              required
              value={draft.title}
              onChange={(event) => modify("title", event.target.value)}
              placeholder="Наприклад: Прем'єра нової вистави"
              className={field}
            />
          </label>
          <label className="block text-sm text-[#dbc7b5]">
            Короткий опис (видно на головній) <span className="text-[#6bc7b0]">*</span>
            <textarea
              rows={3}
              maxLength={380}
              required
              value={draft.excerpt}
              onChange={(event) => modify("excerpt", event.target.value)}
              placeholder="Декілька речень про подію..."
              className={field}
            />
            <span className="mt-1 block text-right text-[11px] text-[#b29c8d]">
              {draft.excerpt.length} / 380
            </span>
          </label>
          <label className="block text-sm text-[#dbc7b5]">
            Повний текст новини <span className="text-[#6bc7b0]">*</span>
            <textarea
              rows={9}
              maxLength={20000}
              required
              value={draft.body}
              onChange={(event) => modify("body", event.target.value)}
              placeholder="Розкажи про новину докладніше. Абзаци збережуться."
              className={field}
            />
          </label>

          <div className="rounded-xl border border-[#654c3d] bg-[#241a17] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#e9d4c2]">
                <ImagePlus size={17} className="text-[#5abfa5]" /> Фото з медіатеки
              </h3>
              <Link
                href="/admin/media"
                className="text-xs text-[#62c9b0] underline-offset-4 hover:underline"
              >
                Відкрити медіатеку ↗
              </Link>
            </div>
            <select
              value={draft.coverAssetId ?? ""}
              onChange={(event) => modify("coverAssetId", event.target.value || null)}
              className={field}
            >
              <option value="">Без фото — використовувати декоративне тло</option>
              {images.map((image) => (
                <option key={image.id} value={image.id}>
                  {image.title || image.id}
                </option>
              ))}
            </select>
            {currentImage && (
              <div className="mt-4">
                <p className="mb-3 text-xs leading-5 text-[#bfa894]">
                  Попередній перегляд афіші — зображення повністю, без обрізання.
                </p>
                <div className="relative aspect-[3/4] w-full max-w-[340px] overflow-hidden rounded-xl border border-[#88694f]/60 bg-[radial-gradient(ellipse_at_50%_30%,#423029,#1a1311_74%)] p-3 shadow-[0_16px_34px_rgba(0,0,0,.3)]">
                  <div className="relative size-full">
                    <Image
                      src={currentImage.url}
                      alt={currentImage.title}
                      fill
                      unoptimized
                      sizes="(max-width: 639px) 85vw, 340px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#5e493b] bg-[#241b18] px-4 py-4 text-sm text-[#e8d6c5]">
            <input
              type="checkbox"
              checked={draft.published}
              onChange={(event) => modify("published", event.target.checked)}
              className="size-5 accent-[#32ac92]"
            />
            <span>
              <strong className="block font-semibold">Опублікувати новину</strong>
              <small className="mt-1 block text-[#baa493]">
                Без галочки це чернетка, яку бачиш лише ти.
              </small>
            </span>
          </label>

          {notice && (
            <p
              role="status"
              aria-live="polite"
              className={`rounded-xl border px-4 py-3 text-sm ${notice.ok ? "border-[#3a977f]/50 bg-[#194b3e]/40 text-[#a8edd9]" : "border-[#b75c5c]/50 bg-[#5d2424]/35 text-[#f0c4bb]"}`}
            >
              {notice.text}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3 border-t border-[#654938] pt-5">
            <button
              type="button"
              disabled={busy || !draft.title.trim() || !draft.excerpt.trim() || !draft.body.trim()}
              onClick={save}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#36ac93] px-6 text-sm font-semibold text-[#142621] transition-colors hover:bg-[#5ed5ba] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Save size={17} /> {busy ? "Збереження..." : "Зберегти новину"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={remove}
                disabled={busy}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#98675c] px-5 text-sm text-[#e5bcb2] transition-colors hover:bg-[#5b2926] disabled:opacity-40"
              >
                <Trash2 size={16} /> Видалити
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
