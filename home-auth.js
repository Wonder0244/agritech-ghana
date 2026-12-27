(() => {
  const config = window.AGRITECH_SUPABASE_CONFIG;
  const link = document.getElementById("loginNavLink");
  if (!link || !config || config.url.includes("PASTE_YOUR") ||
      config.publishableKey.includes("PASTE_YOUR") ||
      !window.supabase?.createClient) return;

  const supabaseClient = window.supabase.createClient(config.url, config.publishableKey);
  supabaseClient.auth.getSession().then(({ data }) => {
    if (!data.session) return;
    link.textContent = "Sign out";
    link.href = "#signout";
    link.addEventListener("click", async (event) => {
      event.preventDefault();
      link.textContent = "Signing out…";
      const { error } = await supabaseClient.auth.signOut();
      if (error) {
        link.textContent = "Try sign out again";
        return;
      }
      window.location.reload();
    }, { once: true });
  });
})();
