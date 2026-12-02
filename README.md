# Chácara Paraíso Eventos — site demonstrativo

Página única para a Chácara Paraíso Eventos (Estrada da União, 1312, Quintas do Ingaí, Santana de Parnaíba/SP), criada pela Solodev Studio como demonstração comercial.

É feita em HTML, CSS e JavaScript puros, sem dependências e sem etapa de build.

- **Repositório:** `tiagosantoro-web/chacara-paraiso`. O GitHub Pages publica direto do ramo `main`, pasta raiz.
- **No ar:** https://tiagosantoro-web.github.io/chacara-paraiso/
- **Para atualizar:** basta fazer commit e push no `main`.

## Arquivos

- `index.html`: página completa, com blocos marcados por comentários `INÍCIO`/`FIM`.
- `style.css`: estilos com prefixo `cp-`, organizados por seção. A parte responsiva fica no final.
- `script.js`: configuração (`cpConfig`), WhatsApp, menu, galeria, formulário e animações.
- `assets/img/`: fotos em WebP (versões grande e menor), prévia de compartilhamento, favicon e ícone do iPhone.
- `assets/fonts/`: Fraunces (títulos) e Figtree (textos), com licença SIL Open Font e hospedadas no próprio site.
- `_fontes/`: fotos originais e o script `gerar-imagens.cjs`. Esta pasta fica fora do Git.

## Configuração (início do `script.js`)

- **`whatsappNumber`:** `5511973455122`.
- **`messages`:** textos que cada botão envia. Os cartões de eventos usam `{evento}`.
- **`mapsUrl`, `latitude`, `longitude`:** ficha oficial no Google Maps.
- **`googleRating`:** nota exibida (4,4, conferida em 02/12/2026).
  - `total` está `null`: a quantidade de avaliações só aparece depois de confirmada.
  - `googleRating: null` esconde a nota.
- **`instagram`:** usuário sem @. Vazio esconde o item do rodapé.
- **`depoimentos`:** depoimentos reais, só com autorização. Vazio mostra o resumo das avaliações públicas.

## Fotos

Todas as fotos são **ilustrativas** (Unsplash, licença livre), e o site avisa isso no topo, na galeria e no rodapé.

Para usar as fotos reais:

1. Coloque os originais em `_fontes/`.
2. Ajuste a lista em `_fontes/gerar-imagens.cjs`.
3. Rode `node _fontes/gerar-imagens.cjs`, que gera os WebP com os mesmos nomes.

Os nomes seguem o padrão `galeria-<categoria>-N`, e as categorias da galeria vêm do atributo `data-cat`.

Fotos do Unsplash usadas (pelo ID):

- dyj7RTs85Fs, U53rV8r-6zY, tYd9AaYofn8, MFN2HPCWXgY, PBjB5V1jFWw, X7jtnqyn54M
- 8jxoNI1OY6U, ZkKy2cG92YY, x_9dc89QN1Y, OqFZPMeufYQ, Rvcoj37acS0, LWgN-KMs6xM
- pnGdu6T0Z-M, zBkVp3E2CnE, nroMmxBLQK4, YoZcZbQjerg, ogSlX2-5XIY, nYugmV-SY6s
- 6lkDaLeroEA, LmQpAJmUZ9k

## Pendências do proprietário

Procure `PENDENTE` no código. Nada abaixo aparece no site como fato.

- Instagram oficial. A ficha do Google aponta para @chacaraaldeiadaserra, que tem outro nome, então ele não foi usado até confirmar.
- Quantidade de avaliações no Google (o briefing cita 48).
- Capacidade máxima e número de pessoas para pernoite.
- Quantidade de quartos e estrutura completa.
- Itens inclusos na locação, regras de uso, horários de entrada e saída.
- Valores, pacotes e condições de reserva.
- Fotos e vídeos oficiais e o logo, se houver. Hoje o site usa uma marca provisória com folha.
- Domínio próprio, se houver. Depois dele, trocar as URLs de `og:url`, `og:image`, `canonical` e dos dados estruturados.

## Testado

- Larguras de 375, 480, 768, 1024 e 1440 px, sem rolagem lateral.
- Menu do celular, filtros da galeria, foto ampliada (setas, teclado, deslizar, Esc).
- Validação e mensagem do formulário, botão flutuante.
- 12 links de WhatsApp, Maps, Waze e mapa embutido.
- Nenhum erro no console.
