import { redirect } from "next/navigation";

// the editor is the app's home page
export default function Home() {
  redirect("/editor");
}
