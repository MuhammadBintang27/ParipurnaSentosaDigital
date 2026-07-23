import PostForm from "@/components/admin/PostForm";
import { createPost } from "../actions";

export default function NewPostPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-xl font-semibold text-gray-900">Tulis Artikel Baru</h1>
      <PostForm action={createPost} submitLabel="Simpan" />
    </div>
  );
}
