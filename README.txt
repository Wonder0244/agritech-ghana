AgriTech Ghana

Run the website
Serve this folder from GitHub Pages or another static web host. Supabase
authentication uses browser requests and needs an internet connection.

Connect Supabase
1. Create a Supabase project.
2. In Project Settings -> API, copy the Project URL and publishable key.
   The legacy anon key can also be used. Do not use a secret or service_role key.
3. Open supabase-config.js and replace both PASTE_YOUR... values.
4. In Supabase Authentication URL Configuration, set Site URL to your GitHub
   Pages site, for example https://YOUR-NAME.github.io/YOUR-REPOSITORY/.
5. Add that same site URL and the login page URL to Redirect URLs:
   https://YOUR-NAME.github.io/YOUR-REPOSITORY/**
   https://YOUR-NAME.github.io/YOUR-REPOSITORY/login.html
6. Keep email confirmation enabled. Supabase will send new users a confirmation
   email, then return them to the login page.
7. Publish the files in this folder with GitHub Pages and open the live site.

Account behavior
Registration creates an email/password account and stores the name, phone, and
farmer/customer choice as Supabase user metadata. Login sends the signed-in user
to the marketplace homepage. The homepage changes Login to Sign out while a
session is active.

The homepage, marketplace, and farmer listing form are separate pages. Marketplace
listings still use browser-local storage and are not shared between visitors or
devices. A future shared listings service needs database tables.

Included files
index.html          Homepage
marketplace.html    Dedicated produce browsing, search and filters
farmer.html         Farmer information and produce listing form
login.html          Supabase email/password login
register.html       Supabase account registration
auth.js             Sign-in and registration behavior
home-auth.js        Homepage session and sign-out link
supabase-config.js  Project URL and browser publishable key
style.css           Shared responsive design
script.js           Marketplace, filters, listing popup and mobile navigation
farm.jpg            Vegetable photograph
