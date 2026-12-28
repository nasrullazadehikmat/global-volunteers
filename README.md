# Global Volunteers

**A bilingual (Azerbaijani / English) web platform that helps young people in Azerbaijan find and apply to Erasmus+ youth exchanges and training courses.**

🌐 **Live site:** [globalvolunteers.page.gd](https://globalvolunteers.page.gd)

![Global Volunteers home page](images/home.png)

---

## The problem

Erasmus+ opens real opportunities for young people: fully or partially funded trips to training courses and youth exchanges across Europe. But finding the right project, understanding the requirements, writing a strong motivation letter and meeting deadlines is confusing, especially for first-time applicants. Opportunities are scattered across several official portals, and deadlines pass quickly.

## The solution

Global Volunteers puts everything in one place:

1. **Discover** — a searchable, filterable list of current Erasmus+ and SALTO projects with deadlines, dates, countries and cost coverage.
2. **Choose an ESC package** — support for European Solidarity Corps applications (1, 2 or 4 projects). A separate package covers forum and summit applications. SALTO Youth projects are listed for information: visitors apply on the official page themselves.
3. **Get a prepared application** — applicants choose the projects themselves or the team finds ones that fit their profile, and writes a personal motivation letter for each.
4. **Visa and preparation** — document support after acceptance.

---

## Features

### For visitors
- **Four app-like screens** — Home, Projects, Packages, Help. A bottom tab bar on phones, a top menu on desktop; screens open by hash (`#ana`, `#layiheler`, `#paketler`, `#komek`) without a reload, the Back button works, and old links still open the right place.
- **"I don't know yet"** — three short questions that suggest ESC or SALTO Youth.
- **Two languages (AZ / EN)** with a one-click switch; page title, description and all content change together.
- **Project explorer** with live search and filters by programme, country and cost type (fully / partially covered).
- **Smart project cards** showing the country, deadline, dates and a countdown badge ("Last day today", "4 days left"). Expired projects are hidden by default and can be shown with one checkbox.
- **One main action per project:** "Get support" for ESC and other projects, "Apply on the official page" for SALTO Youth. The official link, link copying and the calendar are under "Learn more".
- **Package calculator** under "Details" on each ESC package: the visitor picks the outcome and sees the total.
- **Interactive Europe map** (the "Map" view in Projects) — countries with open projects glow and pulse; clicking one flies a plane from Baku and lists that country's projects.
- **Add to calendar** — every project card downloads an `.ics` file with the deadline and reminders (3 days, 1 day, and the morning of the deadline). No server needed.
- **Closing soon** — the three nearest deadlines on the home screen.
- **Dark / light mode** — a toggle in the header (☾ / ☀); the choice is remembered, and without a choice the site follows the device setting.
- **Favorites** — a heart on every project card; the choice is stored in the visitor's browser (no account) and a "My favorites" filter shows only those.
- **Privacy-friendly counters** — total visits per day, project views, and clicks on "Dəstək al", packages and WhatsApp. No cookies and no personal data; the admin panel shows the numbers under *Statistika*. Needs the `stats` rules from `firebase-rules.json`.
- **Contact form** that sends by e-mail (Formspree) or falls back to a ready-made WhatsApp message.
- **Help screen:** searchable FAQ, contacts, request form, results, and dialogs for Sending Organization, About us, Terms and refunds, Privacy policy.

![Project explorer with search and filters](images/projects.png)


### For the administrator
- **Private admin panel** (`/?admin`) to add, edit and delete projects without touching the code.
- **Google sign-in** and **server-side security rules**: anyone can read the project list, but only the admin's verified Google account can write to the database. Other accounts are rejected by the database, not just hidden in the interface.
- The admin page is marked `noindex, nofollow` so search engines ignore it.

### Quality details
- **Responsive** layout for phones, tablets and desktops.
- **Accessible:** semantic HTML, ARIA labels and states for menus, dialogs and toggles, and support for `prefers-reduced-motion`.
- **Fast:** no frameworks, no build step, no heavy dependencies. Animations use `IntersectionObserver` and run only when needed.
- **SEO-ready:** canonical URL, Open Graph and Twitter meta tags, language-aware title and description.

---

## Tech stack

| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox, animations) |
| Logic | Vanilla JavaScript (no framework) |
| Database | Firebase Realtime Database (REST for reads) |
| Authentication | Firebase Authentication (Google sign-in) |
| Forms | Formspree with WhatsApp fallback |
| Fonts | Inter (Google Fonts) |
| Hosting | Static hosting |

---

## Project structure

```
global-volunteers/
├── index.html        # page structure and content (AZ + EN)
├── css/
│   ├── style.css     # base styling, colours, dark mode, admin panel
│   ├── app.css       # the four visitor screens, tab bar, cards
│   └── newyear.css   # New Year decoration (ends by itself on 11 January 2027)
├── js/
│   ├── prices.js     # package and service prices: the only place to change them on the visitor site
│   ├── router.js     # opens the screens by hash, old links, Back button
│   ├── home.js       # nearest deadlines, "I don't know yet" questions, FAQ search
│   ├── packages.js   # ESC package cards, calculator, prices in the FAQ and terms
│   ├── main.js       # settings, language switch, project list, filters, admin panel
│   ├── extras.js     # Europe map
│   ├── search.js     # site search
│   ├── effects.js    # scroll animations
│   ├── newyear.js    # New Year decoration
│   ├── theme.js      # dark / light mode toggle
│   ├── stats.js      # privacy-friendly counters (visitor side)
│   ├── admin-stats.js, crm.js, replies.js, member-pdf.js # admin panel (reply templates and CRM keep their own prices)
│   └── europe-map.js # simplified Natural Earth country shapes (generated)
├── images/           # logo files and screenshots used in this README
├── README.md
└── .gitignore
```

## Run locally

No installation needed.

1. Clone or download the repository.
2. Open the folder in **VS Code**.
3. Install the **Live Server** extension and click **Go Live**, or simply open `index.html` in a browser.

## Configuration

Settings are at the top of `js/main.js` in the `CONFIG` object:

- `FORM_ENDPOINT` — Formspree address for the contact form (optional).
- `WA_NUMBER` — WhatsApp number used by the contact buttons.
- `SLOTS_LEFT` — number of places left this month (or `null` to hide it).
- `FIREBASE` — Firebase project settings for the project list and admin panel.

### Database security rules

The complete, current rules (projects + statistics counters) are in [`firebase-rules.json`](firebase-rules.json); replace `ADMIN_EMAIL` and paste them into Firebase → Realtime Database → Rules. The simplified example below shows the idea for projects only:

The project list is public to read, but only one verified Google account can write:

```json
{
  "rules": {
    "projects": {
      ".read": true,
      ".write": "auth != null && auth.token.email === 'ADMIN_EMAIL' && auth.token.email_verified === true"
    }
  }
}
```

Replace `ADMIN_EMAIL` with the administrator's Gmail address. The Firebase `apiKey` in a web app is a public identifier, not a secret; access is controlled by these rules.

---

## Author

**Hikmat Nasrullazade** — [@nasrullazadehikmat](https://github.com/nasrullazadehikmat)

Built to make European youth opportunities easier to reach for young people in Azerbaijan.
