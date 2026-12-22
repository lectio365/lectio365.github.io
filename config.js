/**
 * Configuração do Portal Web — Lectio 365 (Missão Católica Reavivamento) · Edição GitHub Pages
 *
 * COMO ATIVAR O LOGIN COM CONTA GOOGLE NO GITHUB PAGES:
 *  1. Acesse https://console.cloud.google.com/apis/credentials (em um projeto próprio, ex.: "Lectio 365").
 *  2. Configure a "Tela de permissão OAuth" como Externo e clique em "Publicar aplicativo".
 *  3. Crie um "ID do cliente OAuth 2.0" do tipo "Aplicativo da Web".
 *  4. Em "Origens JavaScript autorizadas", adicione APENAS a origem base do seu GitHub Pages
 *     (sem barra "/" no final e sem o nome do repositório):
 *       https://SEU-USUARIO.github.io
 *  5. Cole o ID gerado (termina em .apps.googleusercontent.com) em googleClientId abaixo.
 *
 * DICA: Você também pode editar este arquivo diretamente no site do GitHub depois do envio,
 * clicando em config.js e no ícone de lápis (Edit this file).
 */
window.LECTIO365_CONFIG = {
  organizationName: 'Missão Católica Reavivamento',
  siteTitle: 'Lectio 365 — Bíblia Católica em 1 Ano',
  googleClientId: '1013208326355-aa7epnmll6t9ff7kfc3lr6uhm99nspun.apps.googleusercontent.com',
  adminEmails: ['jhonny_phn33@hotmail.com'],
  adminPinSha256: '',
  // Vazio no GitHub Pages (hospedagem estática sem PHP) para evitar requisições 404 desnecessárias.
  cloudSyncEndpoint: '',
  enableGoogleOneTap: true,
};
