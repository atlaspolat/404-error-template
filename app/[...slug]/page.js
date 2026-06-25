import { notFound } from "next/navigation";

// Catch-all route: every path of any depth (/a, /a/b, /foo/bar/baz, ...)
// resolves here and is sent straight to the 404 page.
export default function CatchAll() {
  notFound();
}
