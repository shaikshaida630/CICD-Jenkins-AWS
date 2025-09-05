import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      {/* Main Content */}
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        {/* Logo */}
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />

        {/* Instructions */}
        <ol className="font-mono list-inside list-decimal text-sm leading-6 text-center sm:text-left">
          <li className="mb-2 tracking-tight">
            Shaik Shaida{" "}
            <code className="bg-black/[.05] dark:bg-white/[.06] font-semibold px-1 py-0.5 rounded">
              app/me.tsx
            </code>
          </li>
          <li className="tracking-tight">Save and see your changes instantly.</li>
        </ol>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Deploy Now */}
          <a
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-foreground text-background hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 transition-colors"
          >
            <Image
              src="/vercel.svg"
              alt="Vercel logo"
              width={20}
              height={20}
              className="dark:invert"
            />
            Deploy now
          </a>

          {/* Read Docs */}
          <a
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full border border-black/[.08] dark:border-white/[.145] hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px] transition-colors"
          >
            Read our docs
          </a>
        </div>
      </main>

      {/* Footer */}
      <footer className="row-start-3 flex flex-wrap items-center justify-center gap-6 text-sm">
        <a
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
        >
          <Image src="/file.svg" alt="" width={16} height={16} aria-hidden />
          Learn
        </a>

        <a
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
        >
          <Image src="/window.svg" alt="" width={16} height={16} aria-hidden />
          Examples
        </a>

        <a
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
        >
          <Image src="/globe.svg" alt="" width={16} height={16} aria-hidden />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
