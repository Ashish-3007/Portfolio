import { redirect } from "next/navigation";

// Projects now live on the main page. Old links end up there.
export default function WorkPage() {
  redirect("/#navora");
}
