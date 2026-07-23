import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import PostForm from "@/components/admin/PostForm";
import { updatePost, deletePost } from "../actions";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await prisma.post.findUnique({ where: { id } });

  if (!post) notFound();

  const updateWithId = updatePost.bind(null, id);
  const deleteWithId = deletePost.bind(null, id);

  return (
    <div className="max-w-2xl space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Edit Artikel</h1>
        <form action={deleteWithId}>
          <button type="submit" className="text-sm text-red-600 hover:underline">
            Hapus
          </button>
        </form>
      </div>
      <PostForm
        action={updateWithId}
        submitLabel="Update"
        initialValues={{
          title: post.title,
          content: post.content,
          excerpt: post.excerpt ?? "",
          coverImage: post.coverImage ?? "",
          metaTitle: post.metaTitle ?? "",
          metaDescription: post.metaDescription ?? "",
          status: post.status,
        }}
      />
    </div>
  );
}
