"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const name = z.string().trim().min(1).max(120);

export async function createOrganization(formData: FormData) {
  const parsed = name.safeParse(formData.get("name"));
  if (!parsed.success) return;
  const supabase = await createClient();
  await supabase.rpc("create_organization", { org_name: parsed.data });
  revalidatePath("/app");
}

export async function createProject(formData: FormData) {
  const parsed = z.object({ orgId: z.uuid(), name }).safeParse({
    orgId: formData.get("orgId"),
    name: formData.get("name"),
  });
  if (!parsed.success) return;
  const supabase = await createClient();
  // RLS decide si el usuario puede escribir en esa organización.
  await supabase.from("projects").insert({ org_id: parsed.data.orgId, name: parsed.data.name });
  revalidatePath("/app");
}
