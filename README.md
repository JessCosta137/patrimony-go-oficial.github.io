# PatrimonyGO — Exploração do patrimônio, Caça ao Tesouro e lembrança fotográfica

Protótipo navegável do PatrimonyGO que reúne a exploração do patrimônio cultural, as trilhas do Caça ao Tesouro e a criação de uma lembrança fotográfica do século XVIII.

| Experiência | Link |
| --- | --- |
| **App (MVP)** | [patrimony-go-oficial.github.io](https://patrimony-go-oficial.github.io/) |
| **Caça ao Tesouro** | [patrimony-go-oficial.github.io/caca/](https://patrimony-go-oficial.github.io/caca/) |
| **Lembrança do Século XVIII (totem)** | [patrimony-go-oficial.github.io/totem/](https://patrimony-go-oficial.github.io/totem/) |

> ⚠️ **Os links do totem e do Caça ao Tesouro estão impressos nos QR Codes da exposição (dezembro/2026 a março/2027).**
> Não renomeie este repositório, não troque de organização e não desligue o GitHub Pages sem combinar com a equipe.

## Experiência de visita

O acesso começa pelo MVP, com seleção entre Santos e Belo Horizonte, roteiros culturais, radar, mapa, check-in, missões com quiz, álbum e pontuação. A interface também apresenta opções de acessibilidade, como alto contraste, fonte ampliada e avisos por voz.

Ao final da visita, a pessoa pode selecionar **Finalizar visita e criar lembrança** e, em seguida, **Criar minha lembrança**. O botão **Voltar ao início** retorna à tela inicial do PatrimonyGO.

A criação da lembrança é opcional. Encerrar a visita pelo botão não marca paradas nem concede pontos automaticamente.

## Caça ao Tesouro

Versão interativa das pistas que antes eram apresentadas em vídeo. Há duas trilhas:

- **Neocolonial** (Escola Estadual Pedro II): 7 pistas e a última missão.
- **Modernista**: Edifício Niemeyer, Museu de Arte da Pampulha, Palácio Capanema e Edifício JK, mais a última missão.

Em cada pista, a pessoa lê o que observar e o comando da foto, marca a missão como concluída e, na trilha Modernista, revela as dicas uma a uma para descobrir o próximo edifício. Os botões **Ouvir** e **A+** leem a pista em voz alta e aumentam a letra. A última missão leva à experiência de lembrança.

Cada pista tem um endereço próprio, para uso com QR Codes espalhados pelo espaço: `caca/#neocolonial-3`, `caca/#modernista-final`. O conteúdo fica em `caca/trilhas.json`.

## Lembrança do Século XVIII

A pessoa escolhe um personagem, ilustrado ou pintura de época, usa uma foto da câmera ou da galeria, ajusta o enquadramento e cria uma montagem com a marca do PatrimonyGO. As configurações da exposição (perfis para marcar, logo do parceiro, exibição das pinturas) ficam no `CONFIG`, no início do script de `totem/index.html`.

## Privacidade da foto

Sua foto fica no seu dispositivo, sem envio para IA ou armazenamento no PatrimonyGO. Você escolhe se deseja salvar ou compartilhar sua lembrança. Qualquer mudança que passe a enviar ou guardar fotos precisa de consentimento (LGPD) antes de ir para o ar.

## Arquivos

| Arquivo ou pasta | Finalidade |
| --- | --- |
| `index.html` e `assets/js/mvp.js` | App (MVP) |
| `data/patrimonios.json` | Patrimônios: textos, coordenadas, horários (a equipe de Arquitetura pode revisar aqui) |
| `data/roteiros.json` | Roteiros e paradas |
| `caca/` | Caça ao Tesouro (`index.html` e `trilhas.json`) |
| `totem/index.html` | Experiência de lembrança fotográfica |
| `assets/img/`, `assets/totem/`, `assets/logos/` | Fotos dos patrimônios, artes dos personagens e logos |
| `docs/qrcodes/` | QR Codes do totem, das trilhas e de cada pista (`LINKS.txt` lista todos) |
| `docs/` | Runbook de publicação e registro de decisões |

Para testar no computador, use um servidor local (`npx serve .` ou a extensão Live Server do VS Code). Abrir o `index.html` com duplo clique não carrega os dados. A publicação usa HTTPS no GitHub Pages.

## Escopo e validação

O teste no navegador de um dispositivo móvel foi realizado e aprovado por Jessica Costa em 20/11/2026 (MVP e lembrança) e por Kayo Viana Oliveira em 02/12/2026 (Caça ao Tesouro, totem com pinturas de época, câmera, galeria, salvar e compartilhar). A câmera depende das permissões do navegador.

Recursos apresentados como futuros no MVP, incluindo VLibras, não devem ser considerados implementados apenas por constarem na interface. A validação com leitores de tela também permanece pendente.

As pinturas de época usam, por enquanto, imagens em baixa resolução, e a fonte das fotos de algumas obras ainda precisa ser confirmada. A Pista 01 da trilha Modernista não foi localizada no Drive.

## Como contribuir

Leia o [CONTRIBUTING.md](CONTRIBUTING.md): branch, Pull Request, revisão e merge na `main`, que publica automaticamente.

## Créditos

Desenvolvido a partir dos materiais da equipe PatrimonyGO.

- MVP, experiência do Totem, Caça ao Tesouro interativo e estrutura do projeto: Kayo Viana Oliveira
- Integração do MVP com a lembrança, galeria, revisão dos textos, publicação e testes: Jessica da Silva Costa
- Base de dados dos patrimônios e pistas do Caça ao Tesouro: Equipe de Arquitetura PatrimonyGO
- Coordenação: Bárbara Barioni e Tânia Dias
