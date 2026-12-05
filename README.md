# QBAFO (+18)

Cartas que completam frases, para 2 pessoas: num celular só (sem internet) ou cada um no seu (internet só para conectar).
Conteúdo adulto: a entrada pede a data de nascimento e uma senha.

## Reações (2 celulares)
No modo online, o botão **😀 Reagir** (ao lado de Encerrar partida) abre 12 emojis. A reação aparece nos dois celulares, saindo do lado de quem mandou. Não vale ponto: as risadas continuam nos botões de 0 a 3.

## DECIDA (`decida.html`)
Caso, transo, mato ou beijo, para 2 (1 celular ou 2 celulares). Um joga a carta de decisão (💍 CASO lilás, 🔥 TRANSO vermelha, 🔪 MATO preta, 💋 BEIJO rosa) e o outro joga uma carta branca com um nome: artistas de novela (homens e mulheres) e do cinema internacional, ou, no modo **☢️ Tóxico**, um nome escrito na hora — e aí a ordem inverte: primeiro o nome é escrito, depois vem a decisão. Para jogar, puxe a carta da mão e solte na mesa. A rodada só termina quando os dois jogaram as 4 decisões, e o quadro **Decisões tomadas** vai sendo preenchido na mesa. Usa a mesma entrada +18 e a mesma senha do QBAFO; o atalho fica no menu. As listas de nomes ficam no começo do script, em `CATS`.

## Arquivos
- `index.html` – menu "ÁREA 🔞🔥" com o aviso +18 e a escolha do jogo
- `qbafo.html` – o jogo QBAFO (cartas de completar frases)
- `decida.html` – o jogo DECIDA
- `trancar.html` – ferramenta que tranca a lista de cartas com a senha (não contém cartas)
- `cartas.trancado` – as cartas trancadas (gerado pela ferramenta; sem a senha, ilegível)
- `sw.js` – guarda o jogo no celular para funcionar offline
- `manifest.webmanifest` e `icons/` – nome, ícone e cores do app instalado
- `robots.txt` – pede aos buscadores para não indexar o site
- `vendor/` – PeerJS (conexão entre celulares) e qrcode-generator (QR code), ambos licença MIT

## Importante
A lista aberta de cartas (`cartas-qbafo.txt`) **nunca** vai para este repositório, que é público.

## Trocar a senha ou mudar cartas
1. Edite a lista no seu aparelho (`🌶️` no começo da linha marca carta apimentada).
2. Abra `trancar.html`, escolha a lista, digite a senha e gere o `cartas.trancado`.
3. Suba o `cartas.trancado` novo aqui, no lugar do anterior.

## Publicar uma atualização do jogo
Ao mudar qualquer página, troque também `VERSAO` em `sw.js` (por exemplo, `qbafo-v2`).
