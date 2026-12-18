# ARA 1529 · Guia de Procuração

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Saiba exatamente quais poderes o selo está assinando.

## O que faz

Explica tipos de procuração e pontua o risco de uma minuta a partir dos poderes concedidos, duração e salvaguardas (reconhecimento em cartório, testemunhas, revogação, prestação de contas, limite de gasto, validade).

Requer apenas o runtime TypeScript; zero dependências, só biblioteca padrão. O servidor escuta em 127.0.0.1:15290 e não faz requisições externas.

![Interface](assets/print.png)

## Demo (determinística, dados fictícios)

```bash
./bin/ara1529 demo
./bin/ara1529 guide exemplo/procuracao.json
```

![Gráfico gerado pelo próprio código](assets/grafico.svg)

## Como rodar

```bash
make check
./bin/ara1529 serve   # http://127.0.0.1:15290
```

The web interface is complete in English, Portuguese and Spanish, with a visible EN/PT/ES selector, saved preference (localStorage) and English by default.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1529","porta":15290}`
- `GET /api/demo`
- `POST /api/guide` with the JSON shape of `exemplo/procuracao.json`

## Testes

```bash
make check
```

Tests cover the core calculation, the three languages (same i18n key set in EN/PT/ES, selector, saved preference) and that the three READMEs exist and link each other. `make check` also diffs `assets/grafico.svg` against a fresh `grafico` run.

## Privacidade

Local and private by design: binds only to `127.0.0.1:15290`, no account, no cloud, no telemetry, no CDN. Your family and legal planning data never leaves your machine.

## Limites honestos

Este guia é apenas informação geral, não é aconselhamento jurídico, e não redige nem valida procuração. Assinar uma pode conceder ampla autoridade sobre dinheiro, bens e decisões de saúde; faça o documento ser revisado por advogado qualificado ou cartório antes de assinar.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
