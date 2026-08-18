# Site Ncontas, Contabilidade e Auditoria

Site estático, sem build. Basta servir a pasta.

## Publicar no Vercel (1 comando)

```bash
npm i -g vercel      # se ainda não tiver
cd ncontas-site
vercel deploy --prod
```

Na primeira vez o Vercel pede login e o nome do projeto. No fim devolve o link.

## Publicar por Git

Crie um repositório vazio no GitHub, envie esta pasta e importe em
https://vercel.com/new. O `vercel.json` já está incluído.

## Ver localmente

```bash
npx serve .
```

## Estrutura

```
index.html          página completa
styles.css          estilos
app.js              animações, revelações, globo em Three.js
assets/fonts/       Archivo e Poppins, servidos localmente
assets/three*.js    Three.js
og.png              imagem de partilha, gerada a partir da hero
favicon.svg         ícone
vercel.json         cache dos assets
```

## Notas

As fotografias e logótipos de clientes são carregados do CDN atual da Ncontas.
Para ficarem alojados no próprio site, copie os ficheiros para `assets/img/` e
troque os `src` no `index.html`.
