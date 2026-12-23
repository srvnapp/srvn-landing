# Languages

[Website overview and release workflow](../README.md)

The website is in UK English and Canadian French.

| Page | English | French |
| --- | --- | --- |
| Home | `/` | `/fr` |
| Support | `/support` | `/support/fr` |
| Terms | `/terms` | `/terms/fr` |
| Privacy | `/privacy` | `/privacy/fr` |
| Shared links | `/s/{kind}/{token}` | same link |

Each page links to its other language. Nobody is redirected by browser language.

Shared links are the exception, because one link goes to everyone and the sender can't know the recipient's language. They follow the browser's `Accept-Language` header, and fall back to English. `?lang=fr` or `?lang=en` overrides it, which is what the switch on the page uses. It doesn't change what the link opens in the app.

## Where the text lives

Text is in `src/i18n`, one file per area, with every language side by side. Pages take a `locale` and have no text of their own. TypeScript fails if a language is missing a line. Terms and privacy are separate files, because they are legal documents.

## Support form

- The chosen subject is sent in English in both languages, so the support team sees the same values.
- The French form sends `X-SRVN-Language: fr`, so the backend's field errors can come back in French. **Deploy the backend that allows this header (`srvn_backend/utils/cors.py`) before publishing the French form.** Otherwise browsers block every message sent from it. The English form doesn't send the header.

## Adding a language

1. Add it to `LOCALES` and `LOCALE_INFO` in `src/i18n/locales.ts`.
2. Add the text TypeScript now reports as missing.
3. Add its `page.tsx` files and social image, following `src/app/fr` and `src/app/support/fr`, and its terms and privacy pages.
4. Add the new paths to `src/lib/web-analytics.ts`.
