import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const title = formData.get("title") as string | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json({ error: "Only PDF files are supported" }, { status: 400 });
    }

    if (file.size > 20 * 1024 * 1024) {
      return NextResponse.json({ error: "File must be under 20MB" }, { status: 400 });
    }

    // Check plan limits
    const { count } = await supabase
      .from("documents")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id);

    const { data: subscription } = await supabase
      .from("subscriptions")
      .select("plan")
      .eq("user_id", user.id)
      .single();

    const isPremium = subscription?.plan === "premium";
    if (!isPremium && (count ?? 0) >= 3) {
      return NextResponse.json(
        { error: "Free plan limit reached. Upgrade to Premium for unlimited uploads." },
        { status: 403 }
      );
    }

    // Create document record first to get ID
    const { data: doc, error: docError } = await supabase
      .from("documents")
      .insert({
        user_id: user.id,
        title: title || file.name.replace(/\.pdf$/i, ""),
        file_url: "", // Will update after upload
        file_name: file.name,
        file_size: file.size,
        status: "uploaded",
      })
      .select()
      .single();

    if (docError || !doc) {
      return NextResponse.json({ error: "Failed to create document record" }, { status: 500 });
    }

    // Upload to Supabase Storage
    const filePath = `${user.id}/${doc.id}/${file.name}`;
    const fileBuffer = await file.arrayBuffer();

    const { error: uploadError } = await supabase.storage
      .from("documents")
      .upload(filePath, fileBuffer, {
        contentType: "application/pdf",
        upsert: false,
      });

    if (uploadError) {
      // Clean up document record
      await supabase.from("documents").delete().eq("id", doc.id);
      return NextResponse.json({ error: uploadError.message }, { status: 500 });
    }

    // Get public URL
    const { data: urlData } = supabase.storage.from("documents").getPublicUrl(filePath);

    // Update document with file URL
    await supabase
      .from("documents")
      .update({ file_url: urlData.publicUrl })
      .eq("id", doc.id);

    return NextResponse.json({
      document: { ...doc, file_url: urlData.publicUrl },
    });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
