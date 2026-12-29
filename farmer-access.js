(() => {
  const config = window.AGRITECH_SUPABASE_CONFIG;
  const configured = config?.url && config?.publishableKey &&
    !config.url.includes("PASTE_YOUR") &&
    !config.publishableKey.includes("PASTE_YOUR");
  if (!configured || !window.supabase?.createClient) {
    window.location.replace("login.html?returnTo=farmer.html");
    return;
  }

  const client = window.supabase.createClient(config.url, config.publishableKey);
  client.auth.getSession().then(({ data, error }) => {
    if (error || !data.session) {
      window.location.replace("login.html?returnTo=farmer.html");
      return;
    }
    document.body.classList.remove("farmer-protected");
  }).catch(() => {
    window.location.replace("login.html?returnTo=farmer.html");
  });
})();
