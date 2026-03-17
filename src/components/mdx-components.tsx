import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

function Anchor({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  const className = `inline-link ${props.className ?? ""}`.trim();

  if (href.startsWith("/")) {
    return <Link className={className} href={href} {...props} />;
  }

  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer"
      {...props}
    />
  );
}

export const mdxComponents = {
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2 className="mdx-block__title" {...props} />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3 className="mdx-block__subtitle" {...props} />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="mdx-block__copy" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="mdx-block__list" {...props} />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li className="mdx-block__item" {...props} />
  ),
  a: Anchor,
};
