import { permanentRedirect } from "next/navigation";

/** The contact form lives at the bottom of the home page now (PLAN D55). */
export default function ContactPage() {
  permanentRedirect("/#contact");
}
