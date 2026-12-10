/**
 * Runs before every build (npm run build). Stops the build if something that must not regress is back:
 * the Next.js floating button ("N", dev indicators) or a Content Security Policy that allows third parties.
 */
import nextConfig from "../next.config";

const problems: string[] = [];

if (nextConfig.devIndicators !== false) problems.push('o botão flutuante do Next.js está ligado: use "devIndicators: false" no next.config.ts.');
if (nextConfig.poweredByHeader !== false) problems.push('o cabeçalho X-Powered-By está ligado: use "poweredByHeader: false".');

const run = async () => {
  const rules = (await nextConfig.headers?.()) ?? [];
  const csp = rules.flatMap((r) => r.headers).find((h) => h.key === "Content-Security-Policy")?.value ?? "";
  if (!csp.includes("default-src 'self'")) problems.push("a CSP não está restrita ao próprio domínio (default-src 'self').");
  if (/https?:\/\//.test(csp)) problems.push("a CSP cita um domínio de fora; nada de terceiros no navegador.");
  if (!csp.includes("frame-ancestors 'none'")) problems.push("a CSP permite que o site seja aberto dentro de outro (frame-ancestors).");

  if (problems.length > 0) {
    for (const p of problems) console.error(`Configuração: ${p}`);
    process.exit(1);
  }
  console.log("Configuração: botão do Next.js desligado, CSP só do próprio domínio.");
};

void run();
