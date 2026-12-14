import Link from "next/link";

export default function OfflinePage() {
  return (
    <main style={{ padding: "2rem", textAlign: "center" }}>
      <h1>You’re offline</h1>
      <p>Check your internet connection and try again.</p>
      <Link href="/">Try again</Link>
    </main>
  );
}