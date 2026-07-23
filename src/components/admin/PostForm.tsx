"use client";

import { useState } from "react";
import RichTextEditor from "./RichTextEditor";

type PostFormValues = {
  title: string;
  content: string;
  excerpt: string;
  coverImage: string;
  metaTitle: string;
  metaDescription: string;
  status: "DRAFT" | "PUBLISHED";
};

export default function PostForm({
  action,
  initialValues,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  initialValues?: Partial<PostFormValues>;
  submitLabel: string;
}) {
  const [content, setContent] = useState(initialValues?.content ?? "");

  return (
    <form action={action} className="space-y-6">
      <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">Judul</label>
        <input
          name="title"
          defaultValue={initialValues?.title}
          required
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">Ringkasan</label>
        <textarea
          name="excerpt"
          defaultValue={initialValues?.excerpt}
          rows={2}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">URL Gambar Cover</label>
        <input
          name="coverImage"
          type="text"
          placeholder="/images/blog/nama-file.jpg"
          defaultValue={initialValues?.coverImage}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">Konten</label>
        <input type="hidden" name="content" value={content} />
        <RichTextEditor content={content} onChange={setContent} />
      </div>

      <fieldset className="space-y-3 rounded-md border border-gray-200 p-4">
        <legend className="px-1 text-sm font-medium text-gray-700">SEO</legend>
        <div className="space-y-1">
          <label className="text-sm text-gray-600">Meta Title</label>
          <input
            name="metaTitle"
            defaultValue={initialValues?.metaTitle}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm text-gray-600">Meta Description</label>
          <textarea
            name="metaDescription"
            defaultValue={initialValues?.metaDescription}
            rows={2}
            maxLength={300}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
      </fieldset>

      <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">Status</label>
        <select
          name="status"
          defaultValue={initialValues?.status ?? "DRAFT"}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
        </select>
      </div>

      <button
        type="submit"
        className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white"
      >
        {submitLabel}
      </button>
    </form>
  );
}
