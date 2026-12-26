# foxeyphotography.com: DNS records

Copied from public DNS on 21 December 2026, before any change. Private: this file is not part of the published site.

**The domain is not on Cloudflare yet.** It is registered at GoDaddy (expires 20 May 2029) and GoDaddy also runs its DNS.
A GoDaddy Website Builder site is live on it now.

| Type | Name | Value | TTL | What it is |
|---|---|---|---|---|
| NS | @ | ns05.domaincontrol.com, ns06.domaincontrol.com | | GoDaddy's nameservers |
| A | @ | 76.223.105.230 | 3600 | GoDaddy website |
| A | @ | 13.248.243.5 | 3600 | GoDaddy website |
| CNAME | www | foxeyphotography.com | 3600 | www goes to the main site |
| CNAME | _domainconnect | _domainconnect.gd.domaincontrol.com | 3600 | GoDaddy's own setup helper |
| TXT | _dmarc | v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net; | 3600 | Stops others faking email from the domain |

There are no MX (email), AAAA, CAA or root TXT records, and DNSSEC is off. Email uses Gmail, so DNS changes don't affect it.
Public lookups only find names you ask for, so **also export the full list** before moving: GoDaddy > Domains > DNS > Export zone file.
