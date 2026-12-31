import type { Metadata } from "next";
import { Brand } from "@/components/Brand";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Checkbox";
import { Tag } from "@/components/ui/Tag";
import { TextField } from "@/components/ui/TextField";

export const metadata: Metadata = { title: "Design system", robots: { index: false } };

const COLORS = [
  "bg-page",
  "bg-surface",
  "bg-deep",
  "bg-raised",
  "bg-line",
  "bg-primary",
  "bg-accent",
  "bg-badge",
  "bg-highlight",
  "bg-danger",
  "bg-ink",
  "bg-muted",
  "bg-subtle",
];

export default function DesignSystemPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 py-10">
      <Brand />
      <h1 className="font-display text-4xl font-extrabold tracking-tight">Design system</h1>

      <Card className="flex flex-col gap-4 p-6">
        <h2 className="font-display text-lg font-bold">Cores e fontes</h2>
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
          {COLORS.map((color) => (
            <li key={color} className="font-mono text-xs text-muted">
              <span className={`mb-1 block h-12 rounded-lg border border-line ${color}`} />
              {color.slice(3)}
            </li>
          ))}
        </ul>
        <p className="font-display text-lg font-bold">Plus Jakarta Sans para títulos</p>
        <p>Inter para o texto corrido</p>
        <p className="font-mono">JetBrains Mono para código</p>
      </Card>

      <Card className="flex flex-col gap-4 p-6">
        <h2 className="font-display text-lg font-bold">Botões</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primário</Button>
          <Button variant="secondary">Secundário</Button>
          <Button variant="ghost">Cancelar</Button>
          <Button size="lg">Grande</Button>
          <Button disabled>Desabilitado</Button>
          <Button loading>Carregando</Button>
        </div>
      </Card>

      <Card className="flex flex-col gap-4 p-6">
        <h2 className="font-display text-lg font-bold">Campos</h2>
        <TextField label="Nome completo" placeholder="Ex: Maria Silva" hint="Como quer ser chamado(a)" />
        <TextField label="E-mail" type="email" defaultValue="maria@" error="Informe um e-mail válido." />
        <TextField label="Nome de usuário" defaultValue="mariadev" disabled />
        <Checkbox defaultChecked>Aberto para mentorias</Checkbox>
        <Checkbox error="Aceite os termos para continuar.">Li e concordo com os Termos de Uso</Checkbox>
        <Checkbox disabled>Opção desabilitada</Checkbox>
      </Card>

      <Card className="flex flex-col gap-4 p-6">
        <h2 className="font-display text-lg font-bold">Tags</h2>
        <div className="flex flex-wrap gap-2">
          <Tag>#typescript</Tag>
          <Tag>#nextjs</Tag>
          <Tag className="text-highlight!">#carreira</Tag>
        </div>
      </Card>
    </main>
  );
}
