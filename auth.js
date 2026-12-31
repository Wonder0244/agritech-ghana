(() => {
  const config = window.AGRITECH_SUPABASE_CONFIG;
  const message = document.querySelector("#authMessage");
  const form = document.querySelector("#authForm");
  const submit = document.querySelector("#authSubmit");

  function showMessage(text, kind = "error") {
    if (!message) return;
    message.textContent = text;
    message.dataset.kind = kind;
    message.hidden = false;
  }

  function friendlyError(error) {
    const text = String(error?.message || "");
    if (/invalid login credentials/i.test(text)) return "Email or password was not recognised. Check them and try again.";
    if (/email not confirmed/i.test(text)) return "Please confirm your email using the link Supabase sent you.";
    if (/password.*(weak|short|least)/i.test(text)) return "Choose a longer password and try again.";
    if (/rate limit|too many requests/i.test(text)) return "Too many attempts. Please wait a little and try again.";
    if (/fetch|network/i.test(text)) return "Could not reach the account service. Check your connection and try again.";
    return text || "Something went wrong. Please try again.";
  }

  function client() {
    if (!config || !config.url || config.url.includes("PASTE_YOUR") ||
        !config.publishableKey || config.publishableKey.includes("PASTE_YOUR")) {
      throw new Error("Add your Supabase Project URL and publishable key to supabase-config.js, then reload this page.");
    }
    if (!window.supabase?.createClient) {
      throw new Error("Supabase could not load. Check your internet connection and reload.");
    }
    return window.supabase.createClient(config.url, config.publishableKey);
  }

  if (!form || !submit) return;
  const mode = document.body.dataset.authMode;
  const returnTo = new URLSearchParams(window.location.search).get("returnTo");
  const returnPath = ["marketplace.html", "farmer.html"].includes(returnTo)
    ? returnTo
    : "index.html";
  const registerLink = document.querySelector(".auth-switch a");
  if (mode === "login" && returnPath !== "index.html" && registerLink) {
    registerLink.href = `register.html?returnTo=${encodeURIComponent(returnPath)}`;
  }
  const supabaseClient = (() => {
    try { return client(); } catch (error) { return error; }
  })();
  if (supabaseClient instanceof Error) showMessage(supabaseClient.message, "setup");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (supabaseClient instanceof Error) {
      showMessage(supabaseClient.message, "setup");
      return;
    }
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    submit.disabled = true;
    submit.textContent = mode === "register" ? "Creating account…" : "Signing in…";
    if (message) message.hidden = true;

    try {
      if (mode === "register") {
        const password = String(fields.get("password"));
        if (password !== String(fields.get("confirmPassword"))) {
          throw new Error("Your passwords do not match.");
        }
        const { data, error } = await supabaseClient.auth.signUp({
          email: String(fields.get("email")).trim(),
          password,
          options: {
            emailRedirectTo: new URL(`login.html${returnPath !== "index.html" ? `?returnTo=${encodeURIComponent(returnPath)}` : ""}`, window.location.href).href,
            data: {
              full_name: String(fields.get("fullName")).trim(),
              phone: String(fields.get("phone")).trim(),
              account_type: String(fields.get("accountType"))
            }
          }
        });
        if (error) throw error;
        if (data.session) {
          showMessage("Your account is ready. Taking you to the marketplace…", "success");
          window.location.assign(returnPath);
        } else {
          showMessage("Account created. Check your email and confirm your address, then sign in.", "success");
          submit.disabled = false;
          submit.textContent = "Create account";
        }
      } else {
        const { error } = await supabaseClient.auth.signInWithPassword({
          email: String(fields.get("email")).trim(),
          password: String(fields.get("password"))
        });
        if (error) throw error;
        window.location.assign(returnPath);
      }
    } catch (error) {
      showMessage(friendlyError(error));
      submit.disabled = false;
      submit.textContent = mode === "register" ? "Create account" : "Log in";
    }
  });
})();
