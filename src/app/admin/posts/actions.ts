"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function slugify(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const excerpt = formData.get("excerpt") as string;
  const coverImage = formData.get("coverImage") as string;
  const metaTitle = formData.get("metaTitle") as string;
  const metaDescription = formData.get("metaDescription") as string;
  const status = formData.get("status") === "PUBLISHED" ? "PUBLISHED" : "DRAFT";

  const post = await prisma.post.create({
    data: {
      title,
      slug: slugify(title),
      content,
      excerpt: excerpt || null,
      coverImage: coverImage || null,
      metaTitle: metaTitle || null,
      metaDescription: metaDescription || null,
      status,
      publishedAt: status === "PUBLISHED" ? new Date() : null,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/blog");
  redirect(`/admin/posts/${post.id}`);
}

export async function updatePost(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const excerpt = formData.get("excerpt") as string;
  const coverImage = formData.get("coverImage") as string;
  const metaTitle = formData.get("metaTitle") as string;
  const metaDescription = formData.get("metaDescription") as string;
  const status = formData.get("status") === "PUBLISHED" ? "PUBLISHED" : "DRAFT";

  const existing = await prisma.post.findUniqueOrThrow({ where: { id } });

  await prisma.post.update({
    where: { id },
    data: {
      title,
      content,
      excerpt: excerpt || null,
      coverImage: coverImage || null,
      metaTitle: metaTitle || null,
      metaDescription: metaDescription || null,
      status,
      publishedAt:
        status === "PUBLISHED" && !existing.publishedAt ? new Date() : existing.publishedAt,
    },
  });

  revalidatePath("/admin");
  revalidatePath(`/admin/posts/${id}`);
  revalidatePath(`/blog/${existing.slug}`);
  revalidatePath("/blog");
}

export async function deletePost(id: string) {
  const post = await prisma.post.delete({ where: { id } });
  revalidatePath("/admin");
  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);
  redirect("/admin");
}
