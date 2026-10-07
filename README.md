# Autopilot Growth website (aspgrowth)

Static React + Vite site, hosted on Namecheap shared hosting.

## Deploying

Every push to `master` builds the site and uploads `dist/` to Namecheap over FTPS
(see `.github/workflows/deploy.yml`). You can also run it by hand from the
repo's **Actions** tab → *Deploy to Namecheap* → *Run workflow*.

Repo secrets needed (Settings → Secrets and variables → Actions):

| Secret         | What it is                                                      |
| -------------- | --------------------------------------------------------------- |
| `FTP_SERVER`   | Namecheap FTP host, e.g. `ftp.wrwebsites.com`                   |
| `FTP_USERNAME` | cPanel / FTP username                                           |
| `FTP_PASSWORD` | cPanel / FTP password                                           |
| `FTP_DIR`      | Folder the domain points at, ending in `/` (see cPanel → Domains) |

`FTP_DIR` must be this site's own folder so it never overwrites another site.

## Building by hand

```bash
npm install
npm run dev      # local dev server
npm run build    # outputs to dist/
```

Upload everything inside `dist/` (including the hidden `.htaccess`) to the
domain's folder.

## Notes

- The contact page has no form; "Start Your Application" links to
  https://scale.apsgrowth.ai/.
- `.htaccess` forces HTTPS and sends page routes like `/services` to
  `index.html`, so refreshing on a sub-page works.
- The old Replit admin dashboard and database API were removed; they can be
  rebuilt later if needed.
