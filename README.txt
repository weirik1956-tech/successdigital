SUCCESS DIGITAL STUDIO — ENHANCED WEBSITE PACKAGE

This version fixes the missing social-sharing metadata in the uploaded index.html.
It adds:
- Open Graph tags for WhatsApp, Facebook and LinkedIn.
- X/Twitter large-image tags.
- og:locale (en_NG), canonical URL and theme-color.
- JSON-LD ProfessionalService structured data.
- Apple touch icon, PNG favicon, SVG favicon and web app manifest.
- Android 192px and 512px icons.
- Sharp 1200x630 PNG social preview in the published site root.
- Subtle hero entrance, hover and scroll-reveal animations, respecting reduced-motion settings.

IMPORTANT: twitter:site was intentionally omitted because no real X username was supplied.

UPLOAD:
Upload/replace the contents of this folder in the GitHub repository root that Netlify publishes.
Keep index.html, 01-link-preview-1200x630.png, icon files, site.webmanifest, css/ and js/
at the same levels shown in this ZIP. Commit and wait for Netlify deployment.

TEST:
https://successdigitalstudio.netlify.app/01-link-preview-1200x630.png
The image must open directly before WhatsApp can fetch it.

WHATSAPP:
The uploaded ZIP did not contain OG image tags or the social preview image, which explains
why the preview reverted. This package adds both. WhatsApp can still cache old previews;
test in a fresh chat after deployment.

PORTFOLIO IMAGES:
This uploaded ZIP contains your-image3.jpg but does not include your-image1.png or
your-image2.png, although the page references them. Add those two image files to the
website root if you want all three project cards to load.

Review the WhatsApp number and email in index.html before publishing.
