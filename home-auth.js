(() => {
  const config = window.AGRITECH_SUPABASE_CONFIG;
  if (!config?.url || !config?.publishableKey ||
      config.url.includes("PASTE_YOUR") ||
      config.publishableKey.includes("PASTE_YOUR") ||
      !window.supabase?.createClient) return;

  const supabaseClient = window.supabase.createClient(config.url, config.publishableKey);
  document.querySelectorAll('a[href="marketplace.html"], a[href="farmer.html"]').forEach((link) => {
    link.addEventListener("click", async (event) => {
      const destination = link.getAttribute("href");
      event.preventDefault();
      try {
        const { data, error } = await supabaseClient.auth.getSession();
        if (error || !data.session) {
          window.location.assign(`login.html?returnTo=${encodeURIComponent(destination)}`);
        } else {
          window.location.assign(destination);
        }
      } catch {
        window.location.assign(`login.html?returnTo=${encodeURIComponent(destination)}`);
      }
    });
  });

  const loginLink = document.getElementById("loginNavLink");
  if (!loginLink) return;
  supabaseClient.auth.getSession().then(({ data }) => {
    if (!data.session) return;
    loginLink.textContent = "Sign out";
    loginLink.href = "#signout";
    loginLink.addEventListener("click", async (event) => {
      event.preventDefault();
      loginLink.textContent = "Signing out…";
      const { error } = await supabaseClient.auth.signOut();
      if (error) {
        loginLink.textContent = "Try sign out again";
        return;
      }
      window.location.reload();
    }, { once: true });
  });
})();
