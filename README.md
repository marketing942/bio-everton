# Links | Everton Mota

Página de links da bio do Prof. Everton Mota, em Next.js, pensada primeiro para o celular e publicada na Vercel.
Mesma estrutura da bio do Itallo Mota (links-bio-itallo).

## Editar o conteúdo

Tudo fica em [`src/data/links.ts`](src/data/links.ts):

- `profile`: nome, frase e foto do topo.
- `hero`: o banner largo do topo, da Mentoria Individual (textos e números de individual.cppem.com.br).
- `banners`: os 4 cards abaixo dele (Colégio CPPEM, CPPEM Concursos, Turmas Presenciais, Domínio Financeiro). A ordem da lista é a ordem na página.
- `footerSocials`: os ícones do rodapé.

Os temas dos cards (Colégio, preto e dourado do CPPEM, verde do e-book) ficam em
[`src/components/PhotoBanner.tsx`](src/components/PhotoBanner.tsx).

As fotos ficam em `public/`. A foto do topo (`everton.jpg`) é a mesma usada no CPPEM;
a do card do Colégio (`everton-colegio.jpg`) é a dele com a farda do Colégio.
As do Presencial (`presencial-*.jpg`) vêm das turmas do site antigo do CPPEM e das formaturas dos aprovados.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Publicar

Importe o repositório na Vercel; ela reconhece o Next.js sozinha, sem configuração.
A bio fica na raiz do domínio. Para publicar em um caminho (ex.: `/bio`), troque `basePath` em `src/data/links.ts`.
Para ver visitas e cliques (`link_click`), ative o **Analytics** no painel do projeto na Vercel.
