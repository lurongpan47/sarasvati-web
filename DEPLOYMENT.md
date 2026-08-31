# sarasvati.world · Manual DNS Setup at Namecheap

**Status as of 2026-08-31 06:47 PDT:**
- ✅ Site deployed at https://lurongpan47.github.io/sarasvati-web/
- ✅ `CNAME` file (`sarasvati.world`) already in the repo
- ⚠️ Namecheap DNS still points to `parkingpage.namecheap.com` (default parking)
- **Next:** you configure DNS records (5 minutes, see below)

---

## Step-by-Step at Namecheap

### 1. Log in to Namecheap
Go to https://ap.www.namecheap.com/domains/list/ and click **Manage** next to `sarasvati.world`.

### 2. Open the "Advanced DNS" tab
Top nav: Domain • Products • Sharing & Transfer • **Advanced DNS** • ...

### 3. Delete all existing records
You will see a "Host Records" table. Delete every row (particularly any `CNAME @ parkingpage.namecheap.com` or `URL Redirect Record`). Click the trash icon on each row.

### 4. Add these 5 records exactly

| Type       | Host  | Value                        | TTL       |
|------------|-------|------------------------------|-----------|
| A Record   | @     | `185.199.108.153`            | Automatic |
| A Record   | @     | `185.199.109.153`            | Automatic |
| A Record   | @     | `185.199.110.153`            | Automatic |
| A Record   | @     | `185.199.111.153`            | Automatic |
| CNAME      | www   | `lurongpan47.github.io.`     | Automatic |

**Notes:**
- The four A records are GitHub Pages' official apex IPs (they're stable, published at https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain).
- For the CNAME `www`, some Namecheap UIs auto-append the trailing dot; if it complains, drop the trailing dot (`lurongpan47.github.io`).
- Keep `NS` records untouched (they should stay `dns1/dns2.registrar-servers.com`, which is Namecheap's default).

### 5. Save (click the green ✓ on each row)
Namecheap propagation is usually 5–30 minutes.

### 6. Verify propagation
Run this on your Mac terminal (or ask me to check):
```bash
dig +short sarasvati.world A     # expect: 185.199.108.153 (+3 more)
dig +short www.sarasvati.world CNAME  # expect: lurongpan47.github.io.
```

### 7. Enable custom domain on GitHub Pages
Once DNS resolves correctly:

1. Go to https://github.com/lurongpan47/sarasvati-web/settings/pages
2. Under **Custom domain**, enter `sarasvati.world` and click **Save**
3. Wait 1–2 minutes for GitHub to check DNS
4. Tick the ☑️ **Enforce HTTPS** box (only becomes available after DNS check passes)

**Or — I can do steps 7 for you via the GitHub API** once you confirm DNS is updated. Just tell me "DNS done" and I'll wire it up.

---

## What you'll see after everything's live

- **https://sarasvati.world/** → 中文首页
- **https://sarasvati.world/en/** → English home
- **https://sarasvati.world/ja/** → 日本語トップ
- **https://sarasvati.world/network/** → interactive relational graph
- **https://www.sarasvati.world/** → auto-redirects to apex

Cert is via Let's Encrypt, auto-managed by GitHub.

---

## Troubleshooting

**"DNS check unsuccessful" on GitHub settings:**
- Wait longer. Namecheap can take 30 min for global propagation.
- Check with `dig` first.

**"Certificate not yet issued":**
- Normal after enabling custom domain; wait 5–15 min for Let's Encrypt.

**Content still shows old cached page:**
- Hard refresh (Cmd+Shift+R).
- Or wait — GitHub CDN cache is ~10 min.
