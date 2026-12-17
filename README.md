# Army Public School X Adobe Express for Education

A single-page, zero-build-step education web portal built with pure **HTML, CSS, and vanilla JavaScript**, ready to deploy directly to **GitHub Pages** under `/APS/`.

Every school name, theme colour, logo, video link, QR code, Google Sheet URL, Apps Script endpoint, school list, certificate validity date, and GA4 measurement ID lives in one central file: **`config.js`**.

---

## Folder Structure

```text
APS/
├── index.html                  # App shell, SEO/OG/Twitter meta, GA4 loader, noscript fallback
├── 404.html                    # GitHub Pages 404 fallback + deep-path hash redirector
├── config.js                   # ★ Central configuration (edit this file to re-brand / clone)
├── manifest.webmanifest        # PWA manifest ("APS X Express")
├── sw.js                       # Offline-ready PWA service worker
├── css/
│   ├── theme.css               # CSS custom properties (olive, navy, gold, off-white)
│   └── styles.css              # Responsive layouts, carousel, modals, forms, print rules
├── js/
│   ├── core.js                 # DOM helper, SVG icons, modal, toast, CSV/JSON loader, GA4
│   ├── art.js                  # Inline SVG APS crest emblem + card & badge illustrations
│   ├── components.js           # Navbar, Footer, HeroCarousel, VideoCard, CredentialLookup
│   ├── certificate.js          # Canvas Participation Certificate generator (PNG + native A4 PDF)
│   ├── views.js                # Home, Student Login/Activities/App, Educator Login/CPD/App
│   └── app.js                  # Theme/meta sync, hash router, reveal observer, loader
├── assets/
│   ├── banners/                # Auto-generated 16:9 hero banners (full + mobile + SVG fallback)
│   ├── icons/                  # SVG favicon + 180/192/512/maskable PWA PNG icons
│   ├── img/                    # Emblem SVG, decorative backdrop pattern, OG social preview JPG
│   └── qr/                     # Android & iOS QR codes (SVG + PNG)
├── apps-script/
│   └── Code.gs                 # Ready-to-deploy Google Apps Script for student submissions
└── README.md                   # This guide
```

---

## 1. Customising via `config.js`

Open **`config.js`** and edit `window.APP_CONFIG`:

- **Branding & Theme**: Update `school.name`, `school.shortName`, `school.appName`, `school.tagline`, `school.supportEmail`, and `theme` (`olive`, `navy`, `gold`, `background`, `surface`, `text`).
- **Official Logo**: Drop your official logo PNG/SVG in `assets/img/` and set `logo.src: 'assets/img/your-logo.png'`. Leave `logo.src: ''` to use the built-in crest-style inline SVG emblem.
- **Schools List**: Edit the `schools` array (`{ id, name, city }`). Make sure each school's `id` matches the `school_code` column in your Google Sheet.
- **Certificate (Participation)**: Configure `certificate.code`, `certificate.fullName`, `certificate.validFrom`, `certificate.validTo` (`YYYY-MM-DD`), `certificate.statement`, and `certificate.signatories`.
- **External Portals**: Adjust `links.aimPortal`, `links.cpdTemplate`, `links.cpdCertificatePortal`, `links.adobeExpress`, and app store URLs.
- **Google Analytics 4**: Set `analytics.ga4MeasurementId` to your Measurement ID (e.g. `'G-XXXXXXXXXX'`). Custom events tracked automatically:
  - `page_view` (every hash route)
  - `login_page_view` (`audience: 'student' | 'educator'`)
  - `credential_lookup_search` & `credential_reveal`
  - `activity_click` (Comic Strip, AI Generated Image, Animated Character, Activity of the Month, AIM Portal)
  - `activity_submission` & `certificate_download` (`png` / `pdf`)
  - `cpd_portal_click`, `cpd_certificate_click`, `app_store_click`, `video_play`

### Cloning for Another School or State
1. Duplicate the `APS/` folder (e.g., rename to `KVS/` or `STATE-XYZ/`).
2. Edit `config.js` (school name, colours, logo, schools list, links, sheet URLs, GA4 ID).
3. Update static meta tags in `index.html` and `manifest.webmanifest` so social link previews and PWA installs reflect the new name even before JS executes.

---

## 2. Connecting Google Sheets (Credentials Lookup)

Both **"Get Your Student Credentials"** (`#/student/login`) and **"Get Your Teacher Credentials"** (`#/educator/login`) read directly from published Google Sheets (CSV or JSON). If the URL is left blank (`''`), the portal automatically falls back to the built-in demo records in `config.js`.

### Expected Columns

**Student Credentials Sheet:**
| `school_code` | `class` | `section` | `roll_no` | `admission_no` | `student_name` | `student_id` | `password` |
|---|---|---|---|---|---|---|---|
| `APS-DLC` | `Class 6` | `A` | `1` | `DLC-2026-0601` | `Aarav Sharma` | `aarav@school.edu.in` | `Pass@123` |

**Teacher Credentials Sheet:**
| `school_code` | `teacher_name` | `employee_id` | `login_id` | `password` |
|---|---|---|---|---|
| `APS-DLC` | `Mrs. Neha Kapoor` | `DLC-T-101` | `neha.kapoor@school.edu.in` | `Teach@101` |

*(Common header aliases such as `school_id`, `grade`, `adm_no`, `name`, `email`, `emp_id` are also recognised automatically.)*

### Publish to Web (CSV)
1. Open your Google Sheet → **File → Share → Publish to web**.
2. Choose the specific tab (e.g., `Students`) and format **Comma-separated values (.csv)**.
3. Click **Publish** and copy the generated link.
4. Paste it into `config.js` under:
   - `data.studentCredentialsUrl`
   - `data.teacherCredentialsUrl`

> **Privacy Note:** Published CSV sheets are readable by anyone with the link. Only publish school-issued educational Adobe Express login IDs and initial passwords intended for student/teacher self-lookup.

---

## 3. Connecting Student Activity Submissions (Apps Script)

1. Sign in to the Google account that should own the data, and create a new Google Sheet.
2. Open **Extensions → Apps Script**.
3. Replace the default code with the contents of **`apps-script/Code.gs`** and click **Save**.
4. In the toolbar, choose **`setupSheet`** in the function drop-down and click **Run**. Authorise when Google asks (*Advanced → Go to project → Allow* if you see an "unverified app" warning). This creates the `Submissions` tab with the header row.
5. Click **Deploy → New deployment → Web app**:
   - **Execute as:** Me
   - **Who has access:** Anyone
6. Copy the **Web app URL** (ending in `/exec`).
7. Paste that URL into `config.js` → `data.submissionWebAppUrl`.

On the first submission the script creates a `Submissions` tab with these columns:

| A | B | C | D | E | F | G | H | I | J |
|---|---|---|---|---|---|---|---|---|---|
| Timestamp (IST) | Student Name | School | Class | Section *(optional)* | Activity 1 link | Activity 2 link | Activity 3 link | Consent | Certificate ID |

Rules enforced in both the browser and the script:
- Name, School, Class, consent and all 3 links are required; **Section is optional**.
- Each link must start with `https://go.adobe.com/`, `https://new.express.adobe.com/` or `https://express.adobe.com/`.

When students submit valid links, the portal saves the row and generates their downloadable **Participation Certificate** (**PNG** and **A4 Landscape PDF**). Run `testWrite()` once from the Apps Script editor to confirm the sheet and permissions.

> After changing the script, use **Deploy → Manage deployments → Edit → New version** so the `/exec` URL serves the latest code.

---

## 4. Swapping Videos, QR Codes, and Banners

- **YouTube Videos**: Replace the placeholder URLs in `config.js` → `videos` (`studentLogin`, `educatorLogin`, `educatorCpd`). Any YouTube URL format (`watch?v=...`, `youtu.be/...`, `shorts/...`, `embed/...`) or raw 11-character video ID works. Videos lazy-load only when clicked.
- **QR Codes**: Replace `assets/qr/android-qr.svg` and `assets/qr/ios-qr.svg` (or point `config.js` → `qr.android` / `qr.ios` to your custom PNG/SVG files).
- **Hero Banners**: Replace `assets/banners/hero-1.jpg` through `hero-4.jpg` (and optional `-sm.jpg` mobile variants), or update `config.js` → `heroCarousel.slides`.

---

## 5. Deploying on GitHub Pages (`/APS/`)

1. Create or open your GitHub repository (e.g. `aeskills.github.io` or any repository with GitHub Pages enabled).
2. Place this entire **`APS/`** folder at the repository root so the path is `APS/index.html`.
3. Commit and push to your `main` branch:
   ```bash
   git add APS
   git commit -m "Add Army Public School X Adobe Express portal"
   git push origin main
   ```
4. In GitHub → **Settings → Pages**, ensure source is **Deploy from a branch (`main` / `/ (root)`)**.
5. Your portal will be live immediately at:
   `https://<your-username>.github.io/APS/`

### Local Preview
Because `index.html` uses relative paths and plain `<script>` tags (no build step and no ES module CORS blocks), you can preview locally either by running any static server:
```bash
npx serve APS
# or: python -m http.server 8080 --directory APS
```
and opening `http://localhost:8080`.
