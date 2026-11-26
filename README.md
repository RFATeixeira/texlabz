# TexLabz

Site em Next.js para divulgar projetos de impressão 3D e orientar pedidos de orçamento.

## Desenvolvimento

Com as dependências instaladas, execute `npm run dev` e abra http://localhost:3000. Para gerar a versão de produção, use `npm run build`.

## Feed automático do Instagram

1. No [Meta for Developers](https://developers.facebook.com/), abra o caso de uso **Gerenciar mensagens e conteúdo no Instagram** e selecione **API setup with Unified login**. Autorize a conta profissional @texlabz e use um token dessa configuração com acesso de leitura `instagram_basic` ao perfil. O servidor consulta a mídia em `graph.facebook.com`.
2. Crie `.env.local` na raiz para desenvolvimento. No ambiente de produção, configure os mesmos valores como variáveis privadas do servidor.

   ```dotenv
   INSTAGRAM_ACCESS_TOKEN=token_da_configuracao_unified_login
   INSTAGRAM_USER_ID=id_numerico_da_conta_profissional
   INSTAGRAM_API_VERSION=v27.0
   ```

3. Reinicie o servidor e abra a página inicial. Ela consulta as nove publicações mais recentes e revalida o cache após 15 minutos em novas visitas. Fotos, capas de carrosséis e miniaturas de vídeos levam à publicação original.
4. Se o token tiver data de expiração, renove-o antes do vencimento e atualize o segredo no ambiente. Nunca envie o valor do token para o navegador ou para o Git.

Sem a configuração, a página inicial exibe exemplos ilustrativos. Se a API estiver indisponível, exibe o atalho para o perfil. Consulte a [documentação oficial da API](https://developers.facebook.com/docs/graph-api/reference/shadow-ig-user/media/).
