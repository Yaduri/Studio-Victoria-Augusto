# Briefing: Landing page Studio Victoria Augusto

Prévia de landing page para apresentar à cliente. Os dados abaixo saíram do Instagram [@victoriastudiio](https://www.instagram.com/victoriastudiio/) (consultado em 07/12/2026) e de busca no Google. O que não foi encontrado aparece como **[DADO]** ou **[CONFIRMAR]** e deve ser validado com ela antes de publicar.

---

## 1. Cliente

| Item | Informação | Fonte |
|---|---|---|
| Nome da marca | Studio Victoria Augusto (logo: olho com cílios e sobrancelha, "Studio" em assinatura e "VICTORIA AUGUSTO" em caixa alta espaçada) | Foto de perfil |
| Profissional | Victoria Augusto, designer de sobrancelhas | Bio |
| Especialidade | Design com pinça, cera e henna; depilação de buço | Bio + destaque "Agenda aberta" |
| Missão (palavras dela) | "Minha missão é realçar a beleza que existe em você!" | Bio |
| Endereço | Rua Benedito Jangrossi, Jardim Bela Vista, Charqueada-SP, CEP 13515-604 (o CEP veio de base pública de CEP; confirmar o número) | Bio + Google |
| WhatsApp | (19) 99530-9968 (wa.me/5519995309968) | Bio + stories |
| Instagram | @victoriastudiio · 241 seguidores · 6 posts | Perfil |
| Horários | **[DADO]** um story fala em horários na quinta e na sexta; não há grade fixa publicada | Destaque |
| Valores | **[DADO]** não publicados | — |
| Presença no Google | Nenhuma ficha no Google Maps, site ou diretório encontrado | Busca |

### Conteúdo aproveitável do Instagram
- **Destaques:** "Antes e depois", "Na Régua 📏" e "Agenda aberta" (designer de sobrancelha, designer com henna, depilação de buço).
- **Carrossel "4 coisas curiosas que vocês precisam saber"**: pentear estimula o crescimento; lápis e sombra em excesso entopem os poros e enfraquecem o fio; o emocional aparece no corpo (estresse, ansiedade, beber água); henna toda semana pode dar alergia, fazer a cada 15 dias. Virou a seção "Você sabia?".
- **Post "Para minhas clientes"**: agradece cada atendimento, cada conversa e cada confiança; diz que as clientes a motivam a continuar aprendendo. Virou a seção "Sobre".
- **Comentários de clientes**: "a 01 da cidade", "seu trabalho é incrível", "essa designer arrasa sempre", "adoro seu trabalho". Usados como depoimentos, sem nome. **[CONFIRMAR]** pedir autorização antes de publicar.
- **Reel "Henna + make"**: indica que ela faz maquiagem junto. **[CONFIRMAR]** se é serviço oferecido; ficou de fora do site.

## 2. Objetivo da página
Levar a cliente da cidade (e de cidades vizinhas, como Piracicaba e São Pedro) a **agendar pelo WhatsApp**. Hoje o agendamento já é 100% por lá; o site dá credibilidade, mostra o trabalho fora do feed e responde as dúvidas mais comuns antes da conversa.

**Métrica principal:** cliques em "Agendar pelo WhatsApp".

## 3. Público
Mulheres de 16 a 40 anos de Charqueada e região, que se cuidam mas não querem gastar com clínica cara. Procuram sobrancelha bem feita, natural e "na régua", e escolhem pela indicação de amigas e pelo Instagram. Dores: sobrancelha falhada, desenho que não combina com o rosto, medo de tirar demais, alergia à henna.

## 4. Posicionamento e tom de voz
- **Ideia central: "Na régua do seu rosto."** O nome do destaque dela ("Na Régua") vira o conceito. Cada sobrancelha é medida (início, arco e final) antes de tirar qualquer fio. É o que a diferencia do design no olho.
- **Tom:** próximo e carinhoso, como ela fala com as clientes ("minhas princesas"), mas seguro e técnico quando explica o processo. Frases curtas, primeira pessoa ("eu meço", "te passo"), sem exagero e sem prometer milagre.
- **Diferenciais:** mapeamento com linha antes do design; três técnicas (pinça, cera e henna) para cada tipo de fio; orientação sincera (intervalo da henna, cuidados); atendimento individual com hora marcada.

## 5. Identidade visual

### Paleta (tirada do Instagram: stories pretos com brilho rosé, capas de destaque rosé, logo preto e branco)
| Token | Cor | Uso |
|---|---|---|
| `--noir` | `#0F0C0D` | Fundo principal, preto quente dos stories |
| `--noir-2` | `#1B1518` | Cartões no escuro |
| `--perola` | `#F7F1EE` | Fundo claro, branco do logo |
| `--blush` | `#F2DCE2` | Fundo rosé claro (capas dos destaques) |
| `--rose` | `#E8B4C3` | Cor de destaque: botões, script, linhas da régua |
| `--framboesa` | `#A8436B` | Destaque sobre fundo claro (tom da pílula do telefone no story), contraste AA |
| `--cinza` | `#6B5A60` | Texto secundário no claro |
| `--nevoa` | `#BCA9B0` | Texto secundário no escuro |

### Tipografia
- **Boska** (Fontshare), serifada fina, para títulos. Ênfase em itálico.
- **Mrs Saint Delafield** (Google Fonts), assinatura manuscrita que conversa com o "Studio" do logo. Só em palavras-chave ("na régua", "Victoria").
- **General Sans** (Fontshare), para texto e rótulos. Caixa alta espaçada como o "VICTORIA AUGUSTO" do logo.
- Todas auto-hospedadas em `site/fonts/`.

### Ícones
- Interface: **Solar** (linha 1,5 px), via Iconify, em sprite SVG no topo do HTML.
- Marcas: logos oficiais de **WhatsApp**, **Instagram** e **Google Maps** (Simple Icons).

### Assinatura visual
A **régua de mapeamento**: linhas finas rosé, como a linha de mapeamento da henna, que se desenham sobre a foto do topo, marcando início, arco e final. A mesma régua graduada separa as seções e conduz o passo a passo. Fundo preto com brilho rosé sutil, como os stories dela.

## 6. Estrutura e copy

| # | Seção | Copy principal |
|---|---|---|
| 1 | Topo fixo | Logo · Serviços · Processo · Trabalhos · Dúvidas · **Agendar** |
| 2 | Hero (preto) | Rótulo: "Design de sobrancelhas · Charqueada-SP". Título: **"Sua sobrancelha, *na régua* do seu rosto."** Apoio: "Design com pinça, cera e henna, desenhado a partir das medidas do seu rosto. Atendimento com hora marcada no Jardim Bela Vista." Botões: "Agendar pelo WhatsApp" e "Ver trabalhos". Foto em arco com as linhas de mapeamento se desenhando. |
| 3 | Manifesto (pérola) | "Minha missão é realçar a beleza que **já existe** em você. Não é sobre seguir moda nem copiar a sobrancelha de ninguém. É medir, ouvir e desenhar o traço que combina com o seu rosto." |
| 4 | Serviços (preto) | "Quatro jeitos de deixar na régua." Pinça, Cera, Henna, Buço, cada um com frase, indicação, duração e valor **[DADO]** e "Quero esse" (WhatsApp com mensagem pronta). |
| 5 | Faixa | Pinça · Cera · Henna · Buço · Na régua |
| 6 | Processo (preto) | "Como funciona o atendimento": Conversa → Mapeamento → Design → Cuidados, numa régua que se desenha com a rolagem. |
| 7 | Trabalhos (pérola) | "Trabalhos reais, do jeito que saem do estúdio." Galeria com 6 fotos do Instagram dela + link para o perfil. |
| 8 | Você sabia? (rosé) | "4 coisas que eu conto pra toda cliente", adaptado do carrossel dela. |
| 9 | Depoimentos (preto) | Comentários reais do Instagram, sem nome **[CONFIRMAR autorização]**. |
| 10 | Sobre (pérola) | "Prazer, *Victoria*." Texto a partir do post "Para minhas clientes". |
| 11 | Agendar (preto) | "Monte seu pedido de horário": serviço, período, nome → mensagem pronta → "Enviar no WhatsApp". |
| 12 | Visita + Dúvidas (pérola) | Endereço, horário **[DADO]**, "Como chegar" (Google Maps), 5 dúvidas. |
| 13 | Chamada final + rodapé | "Bora deixar essa sobrancelha na régua?" + botão. Rodapé com logo, contatos e crédito das fotos. |

## 7. Pendências antes de publicar
1. **Horários** de atendimento (dias e faixas).
2. **Valores** e duração de cada serviço; formas de pagamento.
3. **Número** do endereço na Rua Benedito Jangrossi (e se pode aparecer no site).
4. **Autorização** das clientes que aparecem nas fotos e dos comentários usados como depoimento.
5. **Foto da Victoria** para a seção Sobre (hoje é o logo).
6. Confirmar a duração da henna, o tempo para deixar crescer e os cuidados pós (respostas das dúvidas marcadas).
7. Se oferece **Henna + make** (pode virar um quinto serviço).
8. Domínio (sugestão: `studiovictoriaaugusto.com.br`) e criar o **Perfil da Empresa no Google**, que hoje não existe e é o que mais traz cliente local.
9. Fotos com mais qualidade (luz natural, fundo neutro) para substituir as do feed com o tempo.
