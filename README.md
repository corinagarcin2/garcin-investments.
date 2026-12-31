# Owner's Office

A responsive business website for Juan Garcin and Ofelia Ramirez, built with HTML, CSS, and vanilla JavaScript. No installation or build tools are required.

## Preview locally

Open `index.html` in a browser. Use the founder cards to visit `juan.html` and `ofelia.html`; each profile links back to the homepage and to the other founder.

## Project structure

- `index.html`: shared business homepage and founder directory.
- `juan.html` and `ofelia.html`: individual portfolios.
- `styles.css`: shared colors, typography, navigation, and homepage styles.
- `profiles.css`: shared portfolio-page layouts and gallery styles.
- `script.js`: mobile navigation, gallery controls, scroll reveals, and footer year.
- `images/business/`, `images/juan/`, `images/ofelia/`, and `images/properties/`: places for your own photographs.

## Customize

1. Replace the placeholder business name, professional titles, biographies, project descriptions, and other "coming soon" text in the HTML files with verified details.
2. Replace the contact and social placeholders with real details. For example, use `<a href="mailto:your-address@example.com">your-address@example.com</a>` for a working email link and add verified LinkedIn URLs. There is no contact form or submission service.
3. Add portraits to the appropriate image folders and replace each `.portrait-placeholder` element with an image, or put an `<img>` inside it and adjust the CSS. Provide descriptive `alt` text for real photos.
4. Add property photos to `images/properties/`. Replace the before and after placeholder content in the `data-gallery-panel` elements on each profile with images and descriptions. Keep the existing `data-gallery-panel` values and gallery buttons to retain the controls.
5. Change the palette and fonts in `:root` in `styles.css`. The existing homepage image URLs are illustrative Unsplash photographs; replace the URLs in `.hero`, `.approach-image`, `.project-property`, and `.project-business` with your own images and update their descriptions and labels.

Google Fonts and the example photographs require an internet connection. Verify image licenses and permissions before publication. All titles, biographies, projects, contact information, and social links marked as placeholders need to be supplied before launch.