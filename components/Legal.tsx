import { readFileSync } from "node:fs";
import path from "node:path";
import FooterLine from "./FooterLine";
import Header from "./Header";

export default function Legal({ file }: { file: string }) {
  const html = readFileSync(path.join(process.cwd(), "content", file), "utf8");
  return (
    <>
      <Header base="/" />
      <main className="legal mx-auto max-w-3xl px-5 pt-32" dangerouslySetInnerHTML={{ __html: html }} />
      <footer id="infos" className="px-5">
        <FooterLine />
      </footer>
    </>
  );
}
