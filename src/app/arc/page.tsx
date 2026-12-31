import { redirect } from "next/navigation";

// The case study now lives on the main page. Old links end up there.
export default function ArcPage() {
  redirect("/#arc");
}
