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
    activity1Tutorial: 'https://youtu.be/yo18LrVT1jk',
    activity3Demo: '',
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
    submissionWebAppUrl: 'https://script.google.com/macros/s/AKfycbzfh9emA0TImjWGWGE7mUyscwmMDIB7xMNlI4zpPMAT-3HsQspJe2NzNcfJ6JXCQq8v/exec',
    lookupRateLimit: { max: 10, windowMinutes: 10 },
  },
  credentials: {
    enabled: false, // flip to true when Google Sheets credential lookup is ready
  },

  /* ------------------------------------------------------------------------
   * 10. CERTIFICATE (PARTICIPATION)
   * --------------------------------------------------------------------- */
  certificate: {
    code: 'PART',
    sealText: 'APS',
    badgeLabel: 'Participation Certificate',
    fullName: 'Student Digital Creativity Activities',
    title: 'Certificate of Participation',
    validFrom: '2026-04-01',
    validTo: '2027-03-31',
    statement: 'has enthusiastically participated in the Army Public School X Adobe Express for Education creative activities (Make a Comic Strip, Generate an Image, and Animate a Character).',
    signatories: [
      { name: '', title: 'Principal' },
      { name: '', title: 'Programme Coordinator' },
    ],
  },

  /* ------------------------------------------------------------------------
   * 11. GOOGLE ANALYTICS 4
   * --------------------------------------------------------------------- */
  analytics: {
    ga4MeasurementId: 'G-BMN2251KGE',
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
   * 13. STUDENT SECTION COPY & 3 ACTIVITIES (PARTICIPATION PROGRAMME)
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
      titleAccent: 'Participation Certificate',
      description: 'Hello, Army Public School students and teachers! Every classroom is full of stories, ideas and imagination. Now it’s your turn to bring them to life using Adobe Express. Jai Hind! Complete all three activities below, paste each creation link in its activity box, and click Get Certificate to download your participation certificate.',
      statusPill: 'Complete all 3 activities below and submit your work to earn your participation certificate',
      detailsHeading: 'Army Public School X Adobe Express for Education — Student Details',
      detailsSub: 'Please enter your details carefully — your name and school will appear on your participation certificate.',
      schoolLabel: 'Name of the School (Army Public School, station/location)',
      gradeLabel: 'Class',
      sectionLabel: 'Section (Optional)',
      consentLabel: 'I agree that my name will be used for my participation certificate.',
      getCertificateLabel: 'Get Certificate',
      activities: [
        {
          id: 'comic-strip',
          number: 1,
          title: 'Activity 1: Make a Comic Strip',
          skills: ['Creative thinking', 'Storytelling', 'Visual communication', 'Digital design'],
          description: 'Imagine you are a comic book author! Think of a short story, create your own characters, and type your story into the Adobe Express Comic Strip maker. Add fun dialogues and bright pictures to bring it to life.',
          promptsHeading: 'Story ideas (pick one or write your own):',
          prompts: [
            { title: 'The water saver', text: 'A student at Army Public School notices a tap left running in the school washroom every day. She puts up reminder posters, and soon the whole school starts saving water.' },
            { title: 'Clean classroom challenge', text: 'An APS class is always messy after lunch. The students make a game out of cleaning up with discipline and teamwork, and their classroom wins the cleanest class award.' },
            { title: 'The new student', text: 'A new student joins the class after his family is posted to a new station and feels shy and alone. One kind classmate invites him to play, and soon he has a group of friends.' },
            { title: 'The science fair surprise', text: 'A team’s volcano model stops working on the day of the science fair. They work together like a true team, fix it just in time, and learn what went wrong.' },
            { title: 'Plant a tree day', text: 'A group of friends plant a small tree in the school garden. They take turns watering it, and years later it gives shade to new students.' },
            { title: 'Road safety hero', text: 'A girl teaches her little brother how to cross the road safely: stop, look both ways, and use the zebra crossing.' },
            { title: 'The Republic Day parade', text: 'A class practises hard for the school Republic Day parade. One student keeps missing the step, but his friends help him practise, and on the big day the whole class marches proudly with the tricolour.' },
            { title: 'A raindrop’s journey (for teachers)', text: 'Explain the water cycle as a comic. A raindrop called Drip falls from a cloud, flows into a river, warms up in the sun, and rises back into the sky.' },
          ],
          ctaLabel: 'Click here to make your Comic Strip on Adobe Express',
          tutorialLabel: 'Watch Video Guide',
          tutorialVideoKey: 'activity1Tutorial',
          demo: {
            type: 'image',
            badge: 'Demo: Comic Strip',
            image: 'assets/activities/demo-comic-strip.jpg',
            alt: 'One Choice Makes a Difference — 5-panel student comic strip demo',
            captionLabel: 'Demo Comic: ',
            captionText: 'One Choice Makes a Difference — 5-panel comic strip created on Adobe Express showing students choosing to recycle together. Tap image to enlarge.',
          },
          linkLabel: 'Paste Your Activity 1: Comic Strip Adobe Express Link',
          linkPlaceholder: 'https://new.express.adobe.com/...',
        },
        {
          id: 'generate-image',
          number: 2,
          title: 'Activity 2: Generate an Image',
          skills: ['Imagination', 'Prompt writing', 'Observation', 'Visual design'],
          description: 'Think of a place, an idea or a moment you would love to see as a picture. Go to the Adobe Express homepage and click Generate image. Describe your picture in words: who or what is in it, where it is, and what style you want. Not happy with the result? Add more details and try again!',
          promptsHeading: 'Prompt ideas (pick one or write your own):',
          prompts: [
            { title: 'My dream Army Public School', text: 'A colourful school building with a rooftop garden, a big library with bean bags, a flagpole with the tricolour, and children playing in a sunny playground, cartoon style.' },
            { title: 'Classroom of the future', text: 'A bright classroom in the year 2050, with floating screens, friendly robot helpers and students working together, 3D cartoon style.' },
            { title: 'Solar system', text: 'The eight planets of the solar system lined up around a glowing sun, with stars and a small rocket flying past, bright and fun.' },
            { title: 'Republic Day celebration', text: 'Schoolchildren marching in neat rows with the Indian tricolour on Republic Day, with a band playing and a clear blue sky, joyful and proud, cartoon style.' },
            { title: 'Forest friends', text: 'A deer, a rabbit, an owl and a squirrel having a picnic in a green forest clearing, soft and cute storybook style.' },
            { title: 'Busy market', text: 'A busy outdoor market with fruit and vegetable stalls, people shopping, and bright umbrellas over the shops, warm morning light.' },
            { title: 'Mountain adventure', text: 'Children on a nature trek in green mountains with a clear stream, tents and a campfire at sunset, adventurous and bright, watercolour style.' },
            { title: 'Festival celebration', text: 'Families celebrating a festival together at night, with lights, music, colourful clothes and fireworks in the sky, joyful and festive.' },
          ],
          ctaLabel: 'Click here to generate your image on Adobe Express',
          demo: {
            type: 'collage',
            badge: 'Demo: Generated Images',
            images: [
              { src: 'assets/activities/demo-gen-1.jpg', alt: 'Demo generated image 1 — sunrise shoreline silhouettes' },
              { src: 'assets/activities/demo-gen-2.jpg', alt: 'Demo generated image 2 — coastal boats at golden dawn' },
              { src: 'assets/activities/demo-gen-3.jpg', alt: 'Demo generated image 3 — fishermen walking along beach at dawn' },
              { src: 'assets/activities/demo-gen-4.jpg', alt: 'Demo generated image 4 — morning sea horizon silhouettes' },
            ],
            captionLabel: 'Demo Gallery: ',
            captionText: 'Four sample creations generated with Adobe Express Generate Image. Tap any image to view full size.',
          },
          linkLabel: 'Paste Your Activity 2: Generated Image Adobe Express Link',
          linkPlaceholder: 'https://new.express.adobe.com/...',
        },
        {
          id: 'animate-character',
          number: 3,
          title: 'Activity 3: Animate a Character',
          skills: ['Public speaking', 'Scriptwriting', 'Confidence', 'Digital storytelling'],
          description: 'Pick a cartoon character and give it your voice! Write a short script, record it in your own voice, and watch your character speak. Keep it under 30 seconds, and speak slowly and clearly.',
          promptsHeading: 'Script ideas (pick one or write your own):',
          prompts: [
            { title: 'Save water', text: 'Hello friends! I am Riya. Did you know that a running tap wastes many litres of water every minute? Always close the tap while brushing your teeth, and fix leaking taps at home. Every drop counts!' },
            { title: 'Plant a tree', text: 'Hi! I am Arjun. Last month I planted a small tree outside my house. Trees give us clean air, shade and a home for birds. This year, let’s all plant one tree each!' },
            { title: 'Stay fit, stay healthy', text: 'Hello everyone! I am Meera. Every morning I do some exercise and eat fruits and vegetables. They give me energy to play and study. Try some exercise and add one fruit to your lunchbox today!' },
            { title: 'Road safety', text: 'Hi! I am Kabir. Before crossing the road, I always stop, look left, look right, and look left again. I use the zebra crossing and never run across. Stay safe on the road!' },
            { title: 'My favourite book', text: 'Hello! I am Sara, and I love reading. My favourite book is ___ because ___. Reading takes me to new places without leaving my room. What is your favourite book?' },
            { title: 'Say no to plastic', text: 'Hi friends! I am Aman. Plastic bags take hundreds of years to break down. I carry a cloth bag when I go shopping with my family. Will you do the same?' },
            { title: 'Teacher’s welcome (for teachers)', text: 'Good morning, class! I am ___, your ___ teacher. This year we will learn, explore and create amazing things together. Remember, there are no silly questions. Let’s have a great year!' },
            { title: 'Introduce yourself', text: 'Hello! My name is ___ and I study in Class ___ at Army Public School. My favourite subject is ___. In my free time I love to ___. When I grow up, I want to be a ___!' },
          ],
          ctaLabel: 'Click here to animate your character on Adobe Express',
          demo: {
            type: 'video',
            badge: 'Demo: Animate a Character',
            videoKey: 'activity3Demo',
            poster: 'assets/activities/demo-animate-character.jpg',
            alt: 'Animate a Character on Adobe Express studio thumbnail — pick a character, background, and record your voice under 30 seconds',
            overlayTitle: 'Animate a Character on Adobe Express',
            overlaySub: 'Your voice · Your character · Under 30 seconds',
            captionLabel: 'How it works: ',
            captionText: 'Choose a cartoon character, pick a classroom or campus backdrop, and record your voice under 30 seconds on Adobe Express.',
          },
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
      thumbImage: 'assets/img/cpd-training-thumb.jpg',
      thumbAlt: 'Continuous Professional Development (CPD) Foundation Program — Elevate your teaching practice with structured, certified learning',
      cardBadge: 'For APS Teachers',
      cardTitle: 'Elevate your teaching practice at Army Public School with structured, certified CPD learning.',
      cardDescription: 'The Army Public School CPD Foundation Programme helps educators integrate Adobe Express into everyday teaching through guided lessons, interactive digital pedagogy assessments, and applied classroom projects.',
      cardTags: ['🛡️ Official CPD Certification', '⚡ Interactive Digital Pedagogy', '📜 CPD Certificate on Completion'],
      cpdButtonLabel: 'Open APS CPD Portal',
      certButtonLabel: 'CPD Certificate Portal',
    },
    cpdQuickGuide: {
      badge: '⚡ Automated Quick Guide',
      title: 'CPD Quick Certificate Guide',
      subtitle: 'An automated quick-access guide for Army Public School educators — watch the tutorial, remix the template, submit your Adobe Express link, and avail your official CPD certificate within a minute.',
      cardPill: '⚡ Avail in Under 1 Minute',
      cardTitle: 'Avail Your Official CPD Certificate Within a Minute',
      cardDescription: 'This automated quick-access portal brings the entire CPD series together in one place — guided tutorial videos, remixable Adobe Express templates, and instant link verification. Complete your activity, paste your shareable link, and generate & download your verified CPD certificate in under a minute.',
      chips: [
        '⚡ Automated Quick Guide',
        '⏱️ Certificate in 1 Minute',
        '🎨 Tutorials & Remixable Templates',
        '📜 Instant Download',
      ],
      ctaLabel: 'Open CPD Quick Certificate Guide',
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
