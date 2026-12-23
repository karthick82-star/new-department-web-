# cPanel Deployment Guide

Your site's design, layout, content, and functionality are unchanged. This
package only adds the technical plumbing needed to run on cPanel/Apache/PHP/MySQL.

## ⚠️ Do this first — rotate your Gmail app password

`api/contact.php` used to have a real Gmail address and app password
hardcoded in plain text. It has been removed from the code. **Revoke that
app password in your Google Account (Security → App Passwords) now**, and
only generate a new one after reading the config step below.

## What's in this package

```
public_html/          ← upload the CONTENTS of this folder to your cPanel public_html
├── index.html
├── assets/            (built JS/CSS/fonts — do not edit)
├── images/
├── batch.zip
├── .htaccess          (React Router support, already configured)
└── api/
    ├── contact.php    (handles the contact form)
    ├── db.php         (MySQL connection helper)
    ├── config.php     ← YOU EDIT THIS with your DB + mail credentials
    ├── schema.sql      (import via phpMyAdmin)
    ├── .htaccess       (blocks direct access to config.php/db.php/vendor)
    └── vendor/         (PHPMailer library)

source/                ← full editable React + PHP source, in case you need
                          to make future changes and rebuild
```

**Note on videos:** the `public/college videos` folder (~450MB) was not
modified and is not included here to keep this download manageable. Copy
that folder from your original project straight into
`public_html/college videos/` after uploading everything else.

---

## Step-by-step deployment

1. **Upload the frontend + api**
   In cPanel → File Manager (or FTP), upload everything inside
   `public_html/` (from this package) into your account's `public_html/`
   directory. Also copy your original `college videos/` folder into
   `public_html/college videos/`.

2. **Create the MySQL database**
   cPanel → MySQL® Databases → create a new database (e.g. `deptdb`).
   Note the full name cPanel gives it — it will be prefixed with your
   cPanel username, like `cpaneluser_deptdb`.

3. **Create a MySQL user and set a strong password**
   Same page → MySQL Users → create a user (e.g. `deptuser`), again it will
   become `cpaneluser_deptuser`.

4. **Add the user to the database**
   Scroll to "Add User to Database", select the user and database, and give
   it **All Privileges**.

5. **Import the table structure**
   cPanel → phpMyAdmin → select your database → Import → choose
   `public_html/api/schema.sql` → Go. This creates the `contacts` table.

6. **Fill in `public_html/api/config.php`**
   Edit the file in File Manager and replace the placeholders:
   ```php
   define('DB_HOST', 'localhost');
   define('DB_NAME', 'cpaneluser_deptdb');
   define('DB_USER', 'cpaneluser_deptuser');
   define('DB_PASSWORD', 'the-password-you-set');
   ```
   Leave `MAIL_ENABLED` as `false` unless you want email notifications too
   — if so, set it to `true` and fill in `SMTP_USERNAME` / `SMTP_PASSWORD`
   with a **new** Gmail app password (not the leaked one) and `MAIL_TO`.

7. **Connect your GoDaddy domain**
   In GoDaddy, point the domain's nameservers to your cPanel host (your
   host's control panel/welcome email will have the exact nameservers), or
   add an A record pointing to your server's IP if you're keeping DNS at
   GoDaddy. This can take a few hours to propagate.

8. **Enable SSL**
   cPanel → SSL/TLS Status (or "Let's Encrypt") → run AutoSSL for your
   domain. Most cPanel hosts do this automatically once DNS resolves.

9. **Test the site**
   Visit your domain and go through the checklist below.

---

## Testing checklist

- [ ] Homepage loads with correct images, fonts, and styling
- [ ] Every nav link works: `/about`, `/objective`, `/faculty`, `/gallery`,
      `/lab`, `/batch`, `/contributors`, `/contact`
- [ ] **Refreshing** a route like `/about` does NOT 404 (tests `.htaccess`)
- [ ] All images load (no broken image icons)
- [ ] Videos play correctly
- [ ] Contact form submits successfully and shows the success message
- [ ] New row appears in the `contacts` table (check via phpMyAdmin)
- [ ] Submitting with a missing/invalid field shows a validation error
- [ ] Site looks correct on mobile width
- [ ] Padlock/SSL shows as valid in the browser
- [ ] Browser console has no errors (F12 → Console)
- [ ] Domain resolves correctly (no GoDaddy parking page)

---

## Making future changes

If you need to edit the site later:
1. Edit files inside `source/src/...` as normal.
2. `cd source && npm install && npm run build`
3. Upload the new contents of `source/dist/` to `public_html/`, keeping
   your existing `api/` folder and `college videos/` folder as they are.
