import { handleApplication } from "@/lib/application-handler";
import { insertApplication } from "@/lib/supabase-server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return handleApplication(request, insertApplication);
}
