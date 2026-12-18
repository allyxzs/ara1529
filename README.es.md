# ARA 1529 · Guía de Poder Notarial

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Sabe exactamente qué poderes está firmando el sello.

## Qué hace

Explica tipos de poder y puntúa el riesgo de un borrador según poderes otorgados, duración y salvaguardas (notarización, testigos, revocación, rendición de cuentas, límite de gasto, vencimiento).

Requiere solo el runtime TypeScript; cero dependencias, solo biblioteca estándar. El servidor escucha en 127.0.0.1:15290 y no hace peticiones externas.

![Interfaz](assets/print.png)

## Demo (determinista, datos ficticios)

```bash
./bin/ara1529 demo
./bin/ara1529 guide exemplo/procuracao.json
```

![Gráfico generado por el propio código](assets/grafico.svg)

## Cómo ejecutarlo

```bash
make check
./bin/ara1529 serve   # http://127.0.0.1:15290
```

The web interface is complete in English, Portuguese and Spanish, with a visible EN/PT/ES selector, saved preference (localStorage) and English by default.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1529","porta":15290}`
- `GET /api/demo`
- `POST /api/guide` with the JSON shape of `exemplo/procuracao.json`

## Pruebas

```bash
make check
```

Tests cover the core calculation, the three languages (same i18n key set in EN/PT/ES, selector, saved preference) and that the three READMEs exist and link each other. `make check` also diffs `assets/grafico.svg` against a fresh `grafico` run.

## Privacidad

Local and private by design: binds only to `127.0.0.1:15290`, no account, no cloud, no telemetry, no CDN. Your family and legal planning data never leaves your machine.

## Límites honestos

Esta guía es solo información general, no es asesoramiento legal, y no redacta ni valida un poder. Firmar uno puede otorgar amplia autoridad sobre dinero, bienes y decisiones de salud; haz revisar el documento por un abogado calificado o notario antes de firmar.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
