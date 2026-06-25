import { notFound } from "next/navigation";

// The home route ("/") also returns a 404.
export default function HomePage() {
  notFound();
}
