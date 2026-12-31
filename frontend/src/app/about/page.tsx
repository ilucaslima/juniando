import type { Metadata } from "next";
import { Brand } from "@/components/Brand";
import { ContributorGrid } from "@/components/ContributorGrid";
import { buttonClass } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { contributors } from "@/lib/contributors";
import { COMMUNITY_URL } from "@/lib/links";

export const metadata: Metadata = { title: "Quem somos" };

export default function AboutPage() {
  return (
    <>
      <header className="flex h-16 items-center border-b border-line bg-deep px-4 md:px-10">
        <Brand />
      </header>

      <main className="mx-auto w-full max-w-[1112px] flex-1 px-4 py-10">
        <Card className="overflow-hidden">
          <div className="h-24 bg-linear-to-br from-[#1c2150] via-[#312850] to-badge" />
          <div className="p-6 md:p-8">
            <h1 className="mb-2.5 font-display text-4xl font-extrabold tracking-tight">Quem somos</h1>
            <p className="max-w-[700px] text-muted">
              O Juniando é o lar acolhedor para devs em evolução: um lugar para perguntar sem medo, compartilhar o que
              aprendeu e crescer junto. E é construído em código aberto, por quem quiser chegar.
            </p>
            <p className="mt-5 flex flex-wrap gap-x-10 gap-y-2 text-[13px] text-muted">
              <span>
                <b className="mr-1 text-[17px] text-white">{contributors.length}</b>
                pessoas contribuindo
              </span>
              <span>Licença MIT</span>
            </p>
            <a
              href={COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-6 ${buttonClass()}`}
            >
              Acesse nossa comunidade no WhatsApp
            </a>
          </div>
        </Card>

        <ContributorGrid contributors={contributors} />

        <Card className="mt-9 flex flex-wrap items-center justify-between gap-4 p-6 md:px-8">
          <div>
            <h2 className="font-display text-lg font-bold">Quer aparecer aqui?</h2>
            <p className="text-muted">Escolha uma issue e mande seu primeiro pull request.</p>
          </div>
          <a
            href="https://github.com/ilucaslima/juniando/issues"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass()}
          >
            Contribuir no GitHub
          </a>
        </Card>
      </main>

      <footer className="border-t border-line bg-deep px-4 py-7 text-center text-xs text-subtle">
        <b className="mr-2 text-sm text-ink">Juniando</b>O lar acolhedor para devs em evolução.
      </footer>
    </>
  );
}
