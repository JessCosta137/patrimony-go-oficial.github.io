# PatrimonyGO

Guia gamificado de patrimônios históricos (Santos e Belo Horizonte) com a experiência **"Lembrança do Século XVIII"** — o totem fotográfico da exposição.

| Página | Link publicado | O que é |
|---|---|---|
| App (MVP) | https://patrimony-go-oficial.github.io/ | Mapa, radar, roteiros, check-in, quiz, álbum, acessibilidade |
| **Totem (QR Code da exposição)** | **https://patrimony-go-oficial.github.io/totem/** | Escolher personagem, encaixar o rosto, salvar e compartilhar |
| Caça ao Tesouro | https://patrimony-go-oficial.github.io/caca/ | Trilhas Neocolonial e Modernista; uma página por pista (`#neocolonial-3`) |

> ⚠️ **O link do totem está impresso nos QR Codes da exposição (dez/2026 a mar/2027).**
> Não renomeie o repositório, não troque de organização e não desligue o GitHub Pages sem combinar com a equipe.

## Privacidade

A foto do totem é processada **somente no navegador do celular**. Nada é enviado nem armazenado. Qualquer mudança que passe a enviar ou guardar fotos precisa de consentimento (LGPD) antes de ir para o ar.

## Estrutura

```
index.html                 App (MVP) — só o "esqueleto"
assets/js/mvp.js           Lógica do app
data/patrimonios.json      Patrimônios (texto, coordenadas, horários...) — a equipe de Arquitetura pode revisar aqui
data/roteiros.json         Roteiros e paradas
assets/img/patrimonios/    Fotos dos patrimônios (nome = slug do patrimônio; "-hoje" = foto atual)
assets/img/postais/        Cartões-postais antigos
totem/index.html           Totem da exposição (CONFIG no topo do script)
assets/totem/              Artes dos personagens
assets/logos/              Logos (PatrimonyGO, Cidade Revelada)
caca/                      Caça ao Tesouro (conteúdo em caca/trilhas.json)
docs/qrcodes/              QR Codes das trilhas e de cada pista (LINKS.txt lista todos)
docs/                      Runbook, decisões e QR Code do totem (qr-totem.png / .svg)
```

## Configurar o totem para a exposição

No início do `<script>` de `totem/index.html`:

```js
const CONFIG = {
  handle: '@perfil1 @perfil2',                          // perfis para marcar
  logoParceiro: '../assets/logos/cidade-revelada.png',  // logo do parceiro
  mostrarPinturas: false,                               // estilo "Pintura real" (só com imagens em alta e licença)
  estiloInicial: 'ilus'
};
```

## Rodar no computador

Os dados são carregados de arquivos `.json`, então abrir o `index.html` com duplo clique **não funciona**. Use um servidor local:

```bash
npx serve .          # ou: python -m http.server 8000
```

Ou a extensão **Live Server** do VS Code (botão "Go Live").

## Como contribuir

Leia o [CONTRIBUTING.md](CONTRIBUTING.md): branch → Pull Request → revisão → merge na `main` (publica sozinho).

## Créditos

- MVP, totem e estrutura do projeto: Kayo Viana Oliveira
- Integração MVP + totem, galeria, publicação e testes: Jessica da Silva Costa
- Base de dados dos patrimônios: Equipe de Arquitetura PatrimonyGO
- Coordenação: Bárbara Barioni e Tânia Dias
