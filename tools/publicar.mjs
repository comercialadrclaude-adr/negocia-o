// Compila o painel e deixa o resultado na raiz do repositório, de onde o GitHub Pages publica
// (Settings → Pages → Deploy from a branch → main → / (root)). Uso: npm run publicar
import { execSync } from "node:child_process";
import { cpSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ITENS = ["_next", "index.html", "404.html", "favicon.svg"];

execSync("npm run build", {
  cwd: raiz,
  stdio: "inherit",
  env: { ...process.env, NEXT_BASE_PATH: "/negocia-o" },
});
for (const item of ITENS) {
  rmSync(path.join(raiz, item), { recursive: true, force: true });
  cpSync(path.join(raiz, "out", item), path.join(raiz, item), { recursive: true });
}
// Sem este arquivo o Pages passa o Jekyll, que ignora a pasta _next e mostra o README.
writeFileSync(path.join(raiz, ".nojekyll"), "");
console.log("Painel pronto na raiz. Envie as mudanças para a main para publicar.");
