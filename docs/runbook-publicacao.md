# Runbook · Publicação do Totem e QR Code

**Link do QR Code:** https://patrimony-go-oficial.github.io/totem/ (arquivos `docs/qr-totem.png` e `docs/qr-totem.svg`)

**Objetivo:** ter um link estável para o QR Code da exposição (04/12/2026 a março/2027).

## 1. Publicar (GitHub Pages)

1. No repositório: **Settings → Pages**.
2. Em *Source*, escolher **Deploy from a branch**.
3. Branch: **main**, pasta: **/ (root)** → **Save**.
4. Aguardar 1–2 minutos. O link aparece no topo da página de *Pages*.
5. Abrir o link no computador e no celular.

## 2. Teste no celular (antes de gerar o QR)

Fazer em **pelo menos um Android e um iPhone**, em rede móvel (4G/5G), não só no Wi-Fi:

- [ ] A página abre em até ~5 segundos
- [ ] Botão de câmera abre a câmera frontal
- [ ] Opção de galeria abre as fotos do aparelho
- [ ] Dá para arrastar e aproximar a foto
- [ ] Contagem e foto final aparecem com logos e texto corretos
- [ ] **Salvar** funciona (ou "tocar e segurar" salva)
- [ ] **Compartilhar** abre o menu do celular (Instagram, WhatsApp)
- [ ] Botão "Voltar ao início" funciona

Registrar: aparelho, navegador, resultado e print se der erro.

## 3. Gerar o QR Code

- Usar o **link final exato**, com `https://`.
- Gerar em um gerador gratuito que **não crie link intermediário/encurtado** (o QR deve apontar direto para o GitHub Pages; links intermediários podem expirar).
- Testar o QR impresso com a câmera de 2 celulares diferentes.

## 4. Arte de impressão

- QR com **no mínimo 4 cm**, preto sobre fundo branco, com margem branca em volta.
- Frase curta: *"Aponte a câmera e vire um personagem do século XVIII!"*
- Link escrito por extenso abaixo do QR (para quem não conseguir ler o código).
- Logos PatrimonyGO + Cidade Revelada.

## 5. Durante a exposição

- **Não renomear** o repositório nem a organização.
- Mudanças só via Pull Request revisado (ver CONTRIBUTING.md).
- Se o link cair: verificar *Settings → Pages* e o último merge na `main`.
