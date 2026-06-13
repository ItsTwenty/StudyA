"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function deleteDocument(documentId: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Get file URL first
  const { data: doc } = await supabase
    .from("documents")
    .select("file_url, file_name")
    .eq("id", documentId)
    .eq("user_id", user.id)
    .single();

  if (!doc) {
    return { message: "Document not found." };
  }

  // Delete from storage
  const filePath = `${user.id}/${documentId}/${doc.file_name}`;
  await supabase.storage.from("documents").remove([filePath]);

  // Delete flashcards and quizzes (cascade handles this, but being explicit)
  await supabase.from("flashcards").delete().eq("document_id", documentId);
  await supabase.from("quizzes").delete().eq("document_id", documentId);

  // Delete document record
  const { error } = await supabase
    .from("documents")
    .delete()
    .eq("id", documentId)
    .eq("user_id", user.id);

  if (error) {
    return { message: error.message };
  }

  revalidatePath("/dashboard");
  return { success: true };
}
