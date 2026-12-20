import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap py-20 text-center">
      <h1 className="serif text-4xl text-teal-deep">Page not found</h1>
      <p className="mt-3 text-ink-soft">That case or page is not available.</p>
      <Link className="btn btn-primary mt-6" href="/">Return home</Link>
    </main>
  );
}
