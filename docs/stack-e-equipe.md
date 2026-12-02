# PatrimonyGO · Stack e forma de trabalho da equipe

> Documento vivo. Última atualização: 02/12/2026. Divisão de áreas = **proposta, a validar com a equipe**.

## 1. Stack em uso (o que está no ar hoje)

| Camada | O que usamos | Por quê |
|---|---|---|
| Código | **HTML + CSS + JavaScript puro** (sem framework, sem build) | Qualquer dev abre e entende; publica sem etapa de compilação |
| Dados | **JSON** em `data/` (patrimônios, roteiros) e `caca/trilhas.json` | Conteúdo editável sem mexer na lógica |
| Mapa | **MapLibre GL 4.7.1** (cópia local em `assets/vendor/`) + **OpenFreeMap** (dados OpenStreetMap) | Gratuito, sem chave e sem cartão de crédito. Trocar por MapTiler = 1 linha em `mapa.js` |
| Como chegar | Link para **Google Maps / Apple Mapas** | Sem API paga; usa o app que a pessoa já tem |
| Recursos do celular | GPS (Geolocation), câmera/galeria, Canvas (moldura e álbum), Compartilhar (Web Share), leitura em voz (speechSynthesis) | Tudo nativo do navegador, sem instalar app |
| Armazenamento | **localStorage** (progresso) e **IndexedDB** (fotos da caça) **no próprio celular** | Nada é enviado a servidor → sem custo e sem risco de LGPD com fotos |
| Hospedagem | **GitHub Pages**, publicado por **GitHub Actions** (`.github/workflows/pages.yml`) | Gratuito; publica sozinho a cada merge na `main` |
| Versionamento | **GitHub**, organização `PATRIMONY-GO-oficial` | Histórico, autoria, revisão e volta de versão |

**Endereços fixos (impressos em QR Code, não renomear repositório nem organização):**

- App: https://patrimony-go-oficial.github.io/
- Caça ao Tesouro: https://patrimony-go-oficial.github.io/caca/
- Totem: https://patrimony-go-oficial.github.io/totem/

**Futuro, ainda não aprovado:** login e galeria coletiva exigiriam um backend (ex.: Supabase), consentimento de uso de imagem e moderação. Só entra com validação da coordenação.

## 2. Mapa do código

```
index.html            app principal (Início, Explorar, Mapa, Álbum, Perfil)
assets/js/mvp.js      lógica do app (radar, check-in, fichas, rotas)
assets/js/mapa.js     mapa real (aba Mapa + fundo do radar)
data/*.json           patrimônios e roteiros
caca/                 Caça ao Tesouro (pistas, fotos, álbum)
totem/                Lembrança do Século XVIII (filtro de época)
docs/                 decisões, runbook de publicação, QR Codes
```

## 3. Divisão proposta (4 devs)

Cada pessoa é **dona** de uma área (decide e revisa ali), mas todos podem contribuir em qualquer lugar via Pull Request.

| Dev | Área principal | Arquivos | Também apoia |
|---|---|---|---|
| **Kayo** | Líder técnico: revisão final, publicação, segurança, dados | `data/`, `.github/`, `docs/` | Integração entre as partes |
| **Jéssica** | Totem e experiência de fim de visita | `totem/` | README e documentação |
| **Guilherme** | App principal: Explorar, mapa, roteiros | `index.html`, `assets/js/` | Testes em Android/iPhone |
| **José Vitor** | Caça ao Tesouro e conteúdo das trilhas | `caca/` | QR Codes e textos com a curadoria |

**Responsabilidade compartilhada:** acessibilidade (leitor de tela, contraste, letra grande, voz) é checada em todo PR, por todos.

**Ideias de todos:** usar **Issues** do GitHub com a etiqueta `ideia`. Quadro em **Projects** com colunas: *Ideias → A fazer → Em andamento → Em revisão → No ar*. Ideia boa vira tarefa com dono.

## 4. Segurança: como ninguém quebra o que está no ar

**Regra de ouro:** a `main` é o que está no QR Code. Ninguém escreve direto nela; tudo passa por Pull Request revisado.

### Configurações a ligar no GitHub (feitas por um Owner)

1. **Organização → Settings → Authentication security:** exigir **2FA** de todos os membros.
2. **Organização → Settings → Member privileges:** permissão base = **Read**.
3. **Organização → Teams:** criar o time **devs** (Jéssica, Guilherme, José Vitor) com **Write** no repositório. Kayo + conta oficial do projeto = **Owners**.
4. **Repositório → Settings → Rules → Rulesets → New branch ruleset** para a `main`:
   - Require a pull request before merging, com **1 aprovação**
   - Dismiss stale approvals when new commits are pushed
   - Block force pushes
   - Restrict deletions
5. (Opcional) arquivo `CODEOWNERS` para que mudanças em `data/` e `.github/` peçam revisão do Kayo.

### Fluxo de cada mudança

1. Criar branch (`ajuste-galeria`, `pista-modernista-01`).
2. Testar no computador **e** no celular.
3. Abrir Pull Request (o modelo já pede: o que mudou, por quê, como testou).
4. Outra pessoa revisa e aprova → merge → o site atualiza em 1–2 minutos.

## 5. Rastreabilidade: quem mudou o quê

| Pergunta | Onde ver |
|---|---|
| O que mudou e quem mudou? | Repositório → **Commits** (autor, data, diferença linha a linha) |
| Quem escreveu esta linha? | Abrir o arquivo → **Blame** |
| Por que mudou e quem aprovou? | Aba **Pull requests** → fechados |
| Quem entrou, saiu ou mudou permissão? | Organização → Settings → **Audit log** |

## 6. Voltar uma versão

- **Desfazer um PR:** abrir o PR já mesclado → botão **Revert** → gera um PR de volta → aprovar → no ar em 1–2 min.
- **Pelo terminal:** `git revert <código-do-commit>` e `git push` numa branch, depois PR.
- **Marco seguro:** antes da exposição (04/12), criar a versão **`v1.0-exposicao`** em *Releases*. Se algo der errado, sabemos exatamente qual versão funcionava.

Nunca usar `git push --force` nem apagar a `main`: o ruleset bloqueia, e é isso que garante o histórico.

## 7. Contas e e-mail oficial

- O repositório pertence à **organização**, não a uma pessoa.
- Pendência: transferir a posse para a conta do **e-mail oficial do projeto** (regra da coordenação) e manter Kayo como Owner.
- Cada dev usa a própria conta do GitHub. Quem sair da squad é removido da organização; o código e o histórico continuam.
