import Link from "next/link";

export const mdxComponents = {
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const href = props.href ?? "";
    const isExternal = href.startsWith("http://") || href.startsWith("https://");
    if (isExternal) {
      return (
        <a
          {...props}
          className="underline underline-offset-4 hover:opacity-80"
          target="_blank"
          rel="noreferrer"
        />
      );
    }
    return (
      <Link
        href={href}
        className="underline underline-offset-4 hover:opacity-80"
      >
        {props.children}
      </Link>
    );
  },
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      {...props}
      className="rounded-md bg-ink/5 px-1.5 py-0.5 font-mono text-[0.95em]"
    />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      {...props}
      className="overflow-x-auto rounded-2xl border border-cardBorder bg-ink text-paper p-4 text-sm"
    />
  ),
};

