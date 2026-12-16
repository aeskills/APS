/**
 * ============================================================================
 *  Army Public School X Adobe Express for Education : CENTRAL CONFIGURATION
 * ============================================================================
 *  Edit this file to update branding, links, videos, QR codes, YouTube promo,
 *  Educator Sign-Up Document, Google Sheets / Apps Script URLs, or GA4 ID.
 * ============================================================================
 */
window.APP_CONFIG = {
  /* ------------------------------------------------------------------------
   * 1. SCHOOL / BRAND IDENTITY
   * --------------------------------------------------------------------- */
  school: {
    name: 'Army Public School',
    shortName: 'APS',
    appName: 'Army Public School X Adobe Express for Education',
    appShortName: 'APS X Express',
    tagline: 'Empowering the Army Public School community with next-gen digital creativity.',
    values: ['Service', 'Discipline', 'Excellence'],
    siteUrl: 'https://aeskills.github.io/APS/',
  },

  /* ------------------------------------------------------------------------
   * 2. THEME COLOURS AND FONTS (APS Palette)
   * --------------------------------------------------------------------- */
  theme: {
    olive: '#3B4A2A',
    navy: '#14284B',
    gold: '#C9A227',
    background: '#F7F5EE',
    surface: '#FFFFFF',
    text: '#1C2433',
    fontHeading: "'Poppins', 'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif",
    fontBody: "'Inter', 'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif",
  },

  /* ------------------------------------------------------------------------
   * 3. LOGO AND STATIC ASSETS
   * --------------------------------------------------------------------- */
  logo: {
    src: '',
    alt: 'Army Public School emblem',
    monogram: 'APS',
  },
  assets: {
    favicon: 'assets/icons/favicon.svg',
    appleTouchIcon: 'assets/icons/apple-touch-icon.png',
    ogImage: 'assets/img/og-image.jpg',
    heroFallback: 'assets/banners/hero-fallback.svg',
  },

  /* ------------------------------------------------------------------------
   * 4. YOUTUBE PROMOTION (Create Joy Happiness)
   *    - Arrival modal appears on every page load / reload.
   *    - Navbar button displays a 4-second tooltip callout after modal closes.
   * --------------------------------------------------------------------- */
  youtubePromo: {
    enabled: true,
    channelUrl: 'https://www.youtube.com/@createjoyhappiness',
    channelName: 'Create Joy Happiness',
    channelHandle: '@createjoyhappiness',
    pillLabel: 'YOUTUBE CHANNEL',
    modalTitle: 'Explore Adobe Express Independently!',
    modalDescription: 'Subscribe to our YouTube channel for Adobe Express tutorials, AI design tips, and live learning sessions for Army Public School students & educators.',
    chips: ['🎬 Quick Tutorials', '✨ AI Creativity Tips', '📡 Live Sessions'],
    ctaLabel: 'Subscribe on YouTube',
    skipLabel: 'Continue to Portal →',
    navButtonLabel: 'YouTube Tutorials',
    navCalloutText: 'Subscribe on YouTube to explore Adobe Express independently.',
    tooltipDurationMs: 4000,
    arrivalDelayMs: 450,
  },

  /* ------------------------------------------------------------------------
   * 5. HERO BANNER (Animated Timeline Images + Fixed Copy)
   * --------------------------------------------------------------------- */
  heroBanner: {
    intervalMs: 5500,
    title: 'Army Public School X Adobe Express for Education',
    subtitle: 'Empowering the Army Public School community with next-gen digital creativity.',
    studentPill: 'For Student',
    educatorPill: 'For Educator',
    slides: [
      {
        image: 'assets/banners/hero-1.jpg',
        alt: 'Army Public School students designing together on a laptop and tablet',
      },
      {
        image: 'assets/banners/hero-2.jpg',
        alt: 'Army Public School student sketching creative designs on a tablet with stylus',
      },
      {
        image: 'assets/banners/hero-3.jpg',
        alt: 'Army Public School campus at golden sunrise with students walking to school',
      },
      {
        image: 'assets/banners/hero-4.jpg',
        alt: 'Army Public School students displaying digital posters with open book and gold star',
      },
    ],
  },

  /* ------------------------------------------------------------------------
   * 6. VIDEOS (YouTube — paste any YouTube URL or 11-char ID)
   * --------------------------------------------------------------------- */
  videos: {
    studentLogin: '',
    educatorLogin: '',
    educatorCpd: '',
    activity1Tutorial: '',
  },

  /* ------------------------------------------------------------------------
   * 7. EXTERNAL LINKS & EDUCATOR SIGN-UP DOCUMENT
   * --------------------------------------------------------------------- */
  links: {
    adobeExpress: 'https://new.express.adobe.com/',
    aimPortal: 'https://aeskills.github.io/AIM/',
    cpdTemplate: 'https://aeskills.github.io/CPD/?/aps',
    cpdCertificatePortal: 'https://aeskills.github.io/CPD-Certificate/',
    // Dummy Educator Sign-Up Document — replace with your official URL or edit docs/educator-signup-guide.html
    educatorSignUpDoc: 'docs/educator-signup-guide.html',
    playStore: 'https://play.google.com/store/apps/details?id=com.adobe.spark.post',
    appStore: 'https://apps.apple.com/app/adobe-express-ai-photo-video/id1051937863',
  },

  /* ------------------------------------------------------------------------
   * 8. APP DOWNLOAD QR CODES
   * --------------------------------------------------------------------- */
  qr: {
    android: 'assets/qr/android-qr.svg',
    ios: 'assets/qr/ios-qr.svg',
  },

  /* ------------------------------------------------------------------------
   * 9. GOOGLE SHEETS / APPS SCRIPT DATA SOURCES
   * --------------------------------------------------------------------- */
  data: {
    studentCredentialsUrl: '',
    teacherCredentialsUrl: '',
    submissionWebAppUrl: '',
    lookupRateLimit: { max: 10, windowMinutes: 10 },
  },
  credentials: {
    enabled: false, // flip to true when Google Sheets credential lookup is ready
  },

  /* ------------------------------------------------------------------------
   * 10. CERTIFICATE (DCAIS)
   * --------------------------------------------------------------------- */
  certificate: {
    code: 'DCAIS',
    fullName: 'Digital Creativity & AI Skills Programme',
    title: 'Certificate of Completion',
    validFrom: '2026-04-01',
    validTo: '2027-03-31',
    statement: 'has successfully completed all three Adobe Express for Education creative activities (Make a Comic Strip, Generate an Image, and Animate a Character) under the Army Public School X Adobe Express for Education initiative.',
    signatories: [
      { name: '', title: 'Principal' },
      { name: '', title: 'Programme Coordinator' },
    ],
  },

  /* ------------------------------------------------------------------------
   * 11. GOOGLE ANALYTICS 4
   * --------------------------------------------------------------------- */
  analytics: {
    ga4MeasurementId: '',
  },

  /* ------------------------------------------------------------------------
   * 12. SCHOOLS & CLASSES
   * --------------------------------------------------------------------- */
  schools: [
    { id: 'APS-DLC', name: 'Army Public School, Delhi Cantt', city: 'New Delhi' },
    { id: 'APS-DK', name: 'Army Public School, Dhaula Kuan', city: 'New Delhi' },
    { id: 'APS-NOI', name: 'Army Public School, Noida', city: 'Noida' },
    { id: 'APS-PUN', name: 'Army Public School, Pune', city: 'Pune' },
    { id: 'APS-BLR', name: 'Army Public School, Bengaluru', city: 'Bengaluru' },
    { id: 'APS-JAL', name: 'Army Public School, Jalandhar Cantt', city: 'Jalandhar' },
    { id: 'APS-LKO', name: 'Army Public School, Lucknow', city: 'Lucknow' },
    { id: 'APS-KOL', name: 'Army Public School, Kolkata', city: 'Kolkata' },
    { id: 'APS-SEC', name: 'Army Public School, Secunderabad', city: 'Secunderabad' },
    { id: 'APS-SHL', name: 'Army Public School, Shillong', city: 'Shillong' },
  ],
  classes: ['Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'],

  /* ------------------------------------------------------------------------
   * 13. STUDENT SECTION COPY & 3 ACTIVITIES (DCAIS PROGRAMME)
   * --------------------------------------------------------------------- */
  student: {
    login: {
      badge: 'Step-by-Step Guide',
      title: 'How to Login',
      videoHeading: 'Sign in to Adobe Express in under two minutes using your school Student ID.',
      videoSub: 'Watch this quick walkthrough for beginners to see how to sign in to Adobe Express on your school computer, Chromebook, tablet, or phone. Get your Adobe Express official Student ID and password from your School Teacher.',
      videoTitle: 'Army Public School Student Login Walkthrough',
      videoBadge: 'Must Watch',
      ctaLabel: 'Go to Adobe Express Login',
    },
    activityProgram: {
      badge: '🎓 Student Activities',
      title: 'Earn Your',
      titleAccent: 'DCAIS Certificate',
      description: 'Hello, young creators of Army Public School! Every campus, classroom, and community is full of inspiring stories. Complete all three Adobe Express activities, add each creation link in its activity box, and click Get Certificate to download your certificate.',
      statusPill: 'Complete all 3 activities to earn your official completion certificate',
      detailsHeading: 'Army Public School X Adobe Express for Education — Student Details',
      detailsSub: 'Enter your details carefully — your name and school will be printed on your completion certificate.',
      consentLabel: 'I agree that my name will be used for my completion certificate.',
      getCertificateLabel: 'Get Certificate',
      activities: [
        {
          id: 'comic-strip',
          number: 1,
          title: 'Activity 1: Make a Comic Strip',
          skills: ['Creative thinking', 'Storytelling', 'Visual communication', 'Digital design'],
          description: 'Imagine you are a comic book author! Think of a short story inspired by your school life, science club, or community and create your own characters. Type your story into the Adobe Express Comic Strip maker, add fun dialogues, and bring it to life.',
          promptsHeading: 'Story Ideas (pick one or write your own):',
          prompts: [
            { title: 'The Solar Garden Club', text: 'Two students notice a sunny corner near the science lab and build a mini solar-powered watering sensor to turn it into a blooming butterfly garden.' },
            { title: 'The Morning Assembly Hero', text: 'A shy student volunteers to lead the morning assembly at Army Public School and discovers the confidence to inspire the whole campus.' },
            { title: 'Zero-Waste Sports Day', text: 'Ahead of annual sports day, a group of friends designs creative reusable water-station signs and turns the school ground into an eco-friendly celebration.' },
            { title: 'The Helpful Robotics Bot', text: 'A student builds a tiny classroom helper robot that mixes up chalk and crayons until the whole class collaborates to program it properly.' },
          ],
          ctaLabel: 'Make Your Comic Strip on Adobe Express',
          tutorialLabel: 'Watch Video Tutorial',
          demoArt: 'comic',
          demoBadge: 'Demo Creation',
          demoPromptLabel: 'Prompt used for this demo: ',
          demoPromptText: 'The Solar Garden Club: Two students build a solar-powered watering system near their science lab and transform a quiet corner of campus into a vibrant marigold and butterfly garden.',
          linkLabel: 'Paste Your Activity 1: Comic Strip Adobe Express Link',
          linkPlaceholder: 'https://new.express.adobe.com/...',
        },
        {
          id: 'generate-image',
          number: 2,
          title: 'Activity 2: Generate an Image',
          skills: ['Imagination', 'Prompt writing', 'Observation', 'Visual design'],
          description: 'Think of a place, dream classroom, festival, or moment at your campus that inspires you. Open Adobe Express and select Generate Image. Describe your picture vividly in words — what is in it, the lighting, and the art style — and refine until you love it.',
          promptsHeading: 'Prompt Ideas (pick one or write your own):',
          prompts: [
            { title: 'Golden Morning Campus', text: 'A sunlit school courtyard during golden morning sunrise with students walking with sketchbooks, heritage clock tower, flowering trees, watercolour illustration style.' },
            { title: 'Future Innovation Lab', text: 'A bright student robotics and creative AI classroom filled with glowing holographic solar systems, green indoor plants, sunlit windows, 3D storybook art style.' },
            { title: 'Festival of Lanterns', text: 'Students decorating their school amphitheatre with glowing golden paper lanterns and colourful rangoli patterns at dusk, warm painterly style.' },
            { title: 'Eco-Friendly Treehouse Library', text: 'A cozy open-air reading corner surrounded by banyan trees, wooden bookshelves, butterflies, and soft morning sunlight, detailed digital painting style.' },
          ],
          ctaLabel: 'Generate Your Image on Adobe Express',
          demoArt: 'genimage',
          demoBadge: 'Demo Creation',
          demoPromptLabel: 'Prompt used for this demo: ',
          demoPromptText: 'Golden Morning Campus: A sunlit school courtyard with warm architectural arches, a heritage clock tower, flowering trees, and students walking with sketchbooks in warm storybook style.',
          linkLabel: 'Paste Your Activity 2: Generated Image Adobe Express Link',
          linkPlaceholder: 'https://new.express.adobe.com/...',
        },
        {
          id: 'animate-character',
          number: 3,
          title: 'Activity 3: Animate a Character',
          skills: ['Public speaking', 'Scriptwriting', 'Confidence', 'Digital storytelling'],
          description: 'Pick an animated character on Adobe Express and bring it to life with your own voice! Write a short 20–30 second script about your school, a favourite science fact, or a kindness message, record clearly, and export your animated clip.',
          promptsHeading: 'Script Ideas (pick one or write your own):',
          prompts: [
            { title: 'Welcome to My School', text: '“Jai Hind, friends! My name is Aarav, and I love creating posters and stories with Adobe Express at Army Public School. Today I want to share how teamwork makes every project brighter!”' },
            { title: 'One Habit for a Greener Planet', text: '“Namaste! Did you know turning off unused classroom lights and carrying a reusable bottle saves huge energy every week? Let us all be Green Campus Champions together!”' },
            { title: 'My Favourite Book Review', text: '“Hi everyone! This week I read an amazing adventure story from our school library. It taught me that curiosity and courage can solve even the toughest puzzle!”' },
            { title: 'Why I Love Science', text: '“Hello young explorers! Ever wondered how rainbows appear after rain? Sunlight splits through tiny water droplets into seven vibrant colours — science is magic we can understand!”' },
          ],
          ctaLabel: 'Animate Your Character on Adobe Express',
          demoArt: 'animate',
          demoBadge: 'Demo Preview',
          demoPromptLabel: 'Script used for this demo: ',
          demoPromptText: '“Jai Hind, friends! Welcome to our Army Public School creative showcase. Using Adobe Express, we can turn our ideas into posters, comics, and talking animations in just minutes. Let us create together!”',
          linkLabel: 'Paste Your Activity 3: Animated Character Adobe Express Link',
          linkPlaceholder: 'https://new.express.adobe.com/...',
        },
      ],
      aimCapsule: {
        prefix: 'To Explore more activities, ',
        highlight: 'Visit AIM',
        badge: 'More Student Activities',
        subtitle: 'AIM — Activity Implementation Plan Portal',
        buttonLabel: 'Click Here',
      },
    },
  },

  /* ------------------------------------------------------------------------
   * 14. EDUCATOR SECTION COPY
   * --------------------------------------------------------------------- */
  educator: {
    login: {
      badge: 'Step-by-Step Guide',
      title: 'How to Sign Up',
      lead: 'Set up your Army Public School educator account on Adobe Express in minutes.',
      body: 'Watch this quick step-by-step walkthrough to see how Army Public School educators sign up and verify their official educator account to unlock classroom-safe AI, lesson templates, worksheets, and creative tools at no cost.',
      videoTitle: 'Army Public School Educator Sign Up Walkthrough',
      videoBadge: 'Must Watch',
      ctaLabel: 'Open Sign Up Document',
      secondaryCtaLabel: 'Sign in to Adobe Express',
    },
    cpd: {
      badge: 'Professional Development',
      title: 'Teacher Training / CPD',
      description: 'Build digital creativity skills and earn official CPD recognition designed specifically for Army Public School educators.',
      cardBadge: 'For APS Teachers',
      cardTitle: 'Elevate your teaching practice at Army Public School with structured, certified CPD learning.',
      cardDescription: 'The Army Public School CPD Foundation Programme helps educators integrate Adobe Express into everyday teaching through guided lessons, interactive digital pedagogy assessments, and applied classroom projects.',
      cardTags: ['🛡️ Official CPD Certification', '⚡ Interactive Digital Pedagogy', '📜 CPD Certificate on Completion'],
      cpdButtonLabel: 'Open APS CPD Portal',
      certButtonLabel: 'CPD Certificate Portal',
    },
  },

  /* ------------------------------------------------------------------------
   * 15. DEMO DATA (Used only if credentials.enabled === true and Sheet empty)
   * --------------------------------------------------------------------- */
  demoData: {
    students: [
      { school_code: 'APS-DLC', class: 'Class 6', section: 'A', roll_no: '1', admission_no: 'DLC-2026-0601', student_name: 'Aarav Sharma', student_id: 'aarav.sharma@aps-demo.edu.in', password: 'Aps@6A01' },
      { school_code: 'APS-DLC', class: 'Class 8', section: 'B', roll_no: '5', admission_no: 'DLC-2026-0805', student_name: 'Kabir Mehta', student_id: 'kabir.mehta@aps-demo.edu.in', password: 'Aps@8B05' },
    ],
    teachers: [
      { school_code: 'APS-DLC', teacher_name: 'Mrs. Neha Kapoor', employee_id: 'DLC-T-101', login_id: 'neha.kapoor@aps-demo.edu.in', password: 'Teach@101' },
    ],
  },
};
