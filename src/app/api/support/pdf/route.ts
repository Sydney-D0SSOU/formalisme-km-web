import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { resolveCourseMaterialsDir, safeCourseFileName } from "@/lib/courseMaterials";

export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("file");
  const safe = name ? safeCourseFileName(name) : null;
  if (!safe || !safe.toLowerCase().endsWith(".pdf")) {
    return NextResponse.json({ error: "Fichier non autorisé" }, { status: 400 });
  }

  const dir = await resolveCourseMaterialsDir();
  if (!dir) {
    return NextResponse.json({ error: "Dossier cours/ introuvable" }, { status: 404 });
  }

  const full = path.join(dir, safe);
  try {
    const st = await fs.stat(full);
    if (!st.isFile()) {
      return NextResponse.json({ error: "Introuvable" }, { status: 404 });
    }
    const data = await fs.readFile(full);
    return new NextResponse(data, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${encodeURIComponent(safe)}"`,
        "Cache-Control": "private, max-age=3600",
      },
    });
  } catch {
    return NextResponse.json({ error: "Introuvable" }, { status: 404 });
  }
}
