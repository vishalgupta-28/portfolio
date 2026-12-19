
import { SOURCE_CODE_GITHUB_URL } from "@/config/site";


export function SiteFooter() {
  return (
    <footer className="max-w-screen overflow-x-hidden px-2">
      <div className="screen-line-before mx-auto border-x border-edge pt-4 md:max-w-3xl">
        <p className="mb-4 px-4 text-center font-mono text-sm text-balance text-muted-foreground">
          Built by{" "}
          <a
            className="link"
            href="https://x.com/vishal_guptax"
            target="_blank"
            rel="noopener"
          >
            vishal gupta
          </a>
          . The source code is available on{" "}
          <a
            className="link"
            href={SOURCE_CODE_GITHUB_URL}
            target="_blank"
            rel="noopener"
          >
            GitHub
          </a>
          .
        </p>
      </div>
      <div className="mb-4 flex items-center justify-center gap-5">
        <a href="https://www.linkedin.com/in/vishal-gupta-9baaa1265/" target="_blank" rel="noopener" aria-label="LinkedIn">
          <img src="/icons/linkedin.svg" alt="LinkedIn" width={24} height={24} className="h-6 w-6 object-contain transition-transform hover:scale-110" />
        </a>
        <a href="https://x.com/vishal_guptax" target="_blank" rel="noopener" aria-label="X">
          <img src="/icons/x.svg" alt="X" width={24} height={24} className="h-6 w-6 object-contain transition-transform hover:scale-110" />
        </a>
        <a href="https://github.com/vishalgupta-28" target="_blank" rel="noopener" aria-label="GitHub">
          <img src="/icons/github.png" alt="GitHub" width={24} height={24} className="h-6 w-6 object-contain transition-transform hover:scale-110" />
        </a>
        <a href="mailto:vishal28x7@gmail.com" aria-label="Email">
          <img src="/icons/gmail.png" alt="Email" width={24} height={24} className="h-6 w-6 object-contain transition-transform hover:scale-110" />
        </a>
      </div>
      <div className="pb-[env(safe-area-inset-bottom,0px)]">
        <div className="flex h-2" />
      </div>
    </footer>
  );
}

function Separator() {
  return <div className="flex h-11 w-px bg-edge" />;
}
