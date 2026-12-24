"use client";
import "./globals.css";

// Shown when the root layout itself fails, so it brings its own <html> and
// <body> and does not use the header, footer or animations.
export default function GlobalError({ retry }) {
  return (
    <html lang="en">
      <body>
        <title>Something went wrong! | Credibill RCM</title>
        <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-6 text-center">
          <h1 className="heading-1">Something went wrong!</h1>
          <button type="button" className="btn btn-accent" onClick={() => retry()}>Try again</button>
        </main>
      </body>
    </html>
  );
}
