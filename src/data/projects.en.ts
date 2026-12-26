import type { ProjectDetail, ProjectId } from './types';

/** Texts of each project's own page (/projects/<id>/). Keep projects.es.ts in step. */
export const projectDetails: Record<ProjectId, ProjectDetail> = {
  sigap: {
    metaTitle: 'SIGAP: Prepaid Lunch PWA with QR Tickets · Luis Varela',
    metaDescription:
      'How SIGAP works: a lunch PWA and cafeteria panel built with React, Supabase and PostgreSQL, with QR tickets that are redeemed once and never oversold.',
    tagline: 'Pay for lunch ahead, show a QR code, eat. One app for buyers and one panel for the cafeteria, on the same database.',
    facts: [
      { label: 'Type', value: 'Buyer PWA + staff web panel' },
      { label: 'Built', value: 'Nov – Dec 2026' },
      { label: 'My part', value: 'Product, design, full stack and deployment' },
      { label: 'Status', value: 'Live MVP, with simulated payments' },
    ],
    overview: [
      'SIGAP is a prepaid lunch system for the cafeteria of the Facultad de Minas at UNAL Medellín. Buyers choose a menu, pay before they arrive and get a QR ticket. At the counter, the cashier scans it and serves the lunch.',
      'The hard part is not the menu, it is the rules around it: a limited number of lunches per menu, student discounts that apply once per day, and tickets that must work exactly once, even with several cashiers scanning at the same time. All of those rules live in the database, so no app can skip them.',
    ],
    features: [
      { title: 'Sign in without a password', text: 'A 6-digit code arrives by email. Only institutional addresses can create an account.', icon: 'lucide:mail-check' },
      { title: 'Buy ahead', text: 'Menus for the coming days, with the lunches left and the buyer’s discount already applied.', icon: 'lucide:utensils' },
      { title: 'QR ticket', text: 'In the app and by email. Once opened, it also shows without a connection.', icon: 'lucide:qr-code' },
      { title: 'Scan at the counter', text: 'The panel reads the QR with the camera, or the code can be typed in.', icon: 'lucide:scan-line' },
      { title: 'Live dashboard', text: 'Sold, redeemed and available lunches update as orders and scans happen.', icon: 'lucide:activity' },
      { title: 'Run the cafeteria', text: 'Admins manage menus, capacity, roles and discounts, and see sales analytics.', icon: 'lucide:sliders-horizontal' },
    ],
    diagrams: [
      {
        type: 'steps',
        title: 'From menu to lunch',
        text: 'The path of one ticket, and every answer the cashier can get.',
        steps: [
          { title: 'Choose', text: 'The buyer picks a menu. The app sends only the menu’s id, never a price.' },
          { title: 'Order', text: 'The database checks role, date and lunches left, works out the price and creates the order and its ticket together.' },
          { title: 'Receive', text: 'The ticket shows in the app and is sent by email.' },
          { title: 'Scan', text: 'The cashier scans the QR. The ticket is checked and marked as used in one operation.' },
        ],
        outcomes: [
          { title: 'Valid', text: 'Serve the lunch', ok: true },
          { title: 'Already redeemed', text: 'Used before', ok: false },
          { title: 'Another day', text: 'Not for today', ok: false },
          { title: 'Expired', text: 'Its day has passed', ok: false },
          { title: 'Not found', text: 'Unknown code', ok: false },
        ],
      },
      {
        type: 'layers',
        title: 'Architecture',
        text: 'One TypeScript monorepo holds both apps, their shared rules and design system, and the backend.',
        layers: [
          {
            label: 'Apps',
            nodes: [
              { title: 'Buyer PWA', text: 'React, installable, works offline', icon: 'lucide:smartphone' },
              { title: 'Cafeteria panel', text: 'React, camera QR scanner', icon: 'lucide:monitor' },
            ],
            link: 'HTTPS requests · live updates',
          },
          {
            label: 'Supabase',
            nodes: [
              { title: 'Auth', text: 'Email codes, institutional addresses only', icon: 'lucide:key-round' },
              { title: 'Edge Functions', text: 'Orders, ticket emails, user changes', icon: 'lucide:zap' },
              { title: 'Realtime', text: 'Order and ticket changes', icon: 'lucide:radio' },
            ],
            link: 'SQL functions · row-level security',
          },
          {
            label: 'Database',
            nodes: [
              { title: 'PostgreSQL', text: 'Menus, orders, tickets and scan log, plus the business rules', icon: 'lucide:database' },
              { title: 'Nightly job', text: 'Marks unused tickets as expired', icon: 'lucide:clock' },
            ],
          },
        ],
      },
    ],
    decisions: [
      { title: 'The last lunch is sold once', text: 'Creating an order locks the menu’s row while it counts the lunches sold. If several people buy the last one at the same moment, one gets it and the others see “sold out”.' },
      { title: 'A ticket works once', text: 'Redeeming is a single database update that only matches a valid ticket for today. Two cashiers scanning the same code can’t both get a green screen.' },
      { title: 'One discount per day', text: 'A buyer can order more than one lunch, but the discount goes to the first of each day. A lock per buyer and day stops parallel requests from getting it twice.' },
      { title: 'The browser is never trusted', text: 'Prices, roles and discounts are decided on the server, and every table has row-level security, so buyers can only read their own orders and tickets.' },
      { title: 'A slow email never blocks a sale', text: 'The order waits a few seconds for the email at most, then it finishes in the background. If the email fails, the ticket is still in the app.' },
      { title: 'Races are tested for real', text: '157 database checks cover permissions, prices and redemption, and a separate script fires simultaneous purchases and scans. Both run automatically in GitHub Actions, with lint, type checks and unit tests.' },
    ],
    limits: [
      'Payments are simulated. A real payment gateway is the main step left before charging anyone.',
      'The interface is in Spanish only, the language of its users.',
      'The source code is private. I’m happy to walk through it on a call.',
    ],
  },

  pounce: {
    metaTitle: 'Pounce: Vertical Jump Meter that Works Offline · Luis Varela',
    metaDescription:
      'How Pounce measures a vertical jump from a phone video: flight-time physics, on-device pose detection, and an offline PWA built with Astro and Svelte.',
    tagline: 'Film a jump, find out how high it was. Everything happens on the phone: no account, no server, no upload.',
    facts: [
      { label: 'Type', value: 'Mobile-first PWA' },
      { label: 'Built', value: 'Dec 2026' },
      { label: 'My part', value: 'Product, design and development' },
      { label: 'Status', value: 'Live, in English and Spanish' },
    ],
    overview: [
      'Measuring a vertical jump usually takes a contact mat, a wall-mounted device or a paid app. Pounce does it with a phone camera and one piece of physics: the time you spend in the air tells how high you went.',
      'You record a jump or import a slow-motion clip, and mark the frame where your feet leave the ground and the one where they touch it again. Pounce can also look for both frames by itself. Each jump gets a height, an animal rank from Frog to Legend, and a place in your history.',
    ],
    features: [
      { title: 'Record or import', text: 'Use the in-app camera, or a slow-motion clip for more precision.', icon: 'lucide:video' },
      { title: 'Frame by frame', text: 'Step through the clip and place both marks. The air time updates as you go.', icon: 'lucide:scissors' },
      { title: 'Automatic detection', text: 'Pose detection suggests the marks. You can always move them or mark by hand.', icon: 'lucide:person-standing' },
      { title: 'Progress', text: 'Personal records, averages, improvement and consistency, with charts.', icon: 'lucide:chart-line' },
      { title: 'Share', text: 'Record cards as images and QR codes, made on the device.', icon: 'lucide:share-2' },
      { title: 'Your data is yours', text: 'Export everything as JSON or CSV, and import it on another phone.', icon: 'lucide:hard-drive-download' },
    ],
    diagrams: [
      {
        type: 'jump',
        title: 'The physics',
        text: 'Half of the air time goes up and half comes down, so air time alone gives the height. The more frames per second, the smaller the error of being one frame off.',
        labels: {
          takeoff: 'Takeoff',
          landing: 'Landing',
          height: 'Height',
          airTime: 'Air time',
          fps: 'Frame rate',
          frames: 'Frames in the air',
          error: 'One frame off',
          example: 'Example: 0.5 s in the air = 30.7 cm',
        },
      },
      {
        type: 'steps',
        title: 'Automatic detection',
        text: 'It runs in a background thread, so the screen stays responsive, and it can be cancelled at any time.',
        steps: [
          { title: 'Ask first', text: 'The pose model is a download of about 9 MB. It happens once, and only if you accept.' },
          { title: 'Quick pass', text: 'MediaPipe Pose looks at up to 90 frames across the clip to find the flight.' },
          { title: 'Fine pass', text: 'It checks every frame around the takeoff and the landing.' },
          { title: 'Cross-check', text: 'With your height set, the rise of the hips gives a second estimate to compare.' },
          { title: 'You decide', text: 'The marks come with a confidence level, ready to confirm or adjust.' },
        ],
      },
      {
        type: 'layers',
        title: 'Architecture',
        text: 'There is no backend. The site is a set of static files, and the phone does the rest.',
        layers: [
          {
            label: 'Delivery',
            nodes: [
              { title: 'Cloudflare Pages', text: 'Static pages in two languages', icon: 'lucide:cloud' },
              { title: 'Service worker', text: 'Keeps the app on the phone, offline', icon: 'lucide:wifi-off' },
            ],
            link: 'First visit, then from the phone',
          },
          {
            label: 'Interface',
            nodes: [
              { title: 'Astro pages', text: 'Light static shells', icon: 'lucide:layout-template' },
              { title: 'Svelte screens', text: 'One interactive island per page', icon: 'lucide:component' },
            ],
            link: 'Plain TypeScript calls',
          },
          {
            label: 'Core',
            nodes: [
              { title: 'Jump logic', text: 'Physics, ranks, statistics, backups', icon: 'lucide:calculator' },
              { title: 'Pose worker', text: 'MediaPipe on GPU, or CPU if needed', icon: 'lucide:cpu' },
              { title: 'IndexedDB', text: 'Jumps stored on the device', icon: 'lucide:database' },
            ],
          },
        ],
      },
    ],
    decisions: [
      { title: 'Air time stays the answer', text: 'The hip-rise estimate only warns when something looks wrong, for example a tilted camera. The result shown always comes from the flight-time method, which is easy to check.' },
      { title: 'Private by construction', text: 'Videos are never stored or uploaded. The pose library includes usage telemetry, so the worker blocks every request to another site before the library loads.' },
      { title: 'A light install', text: 'The pose model stays out of the initial download. People who mark by hand never pay for it, and after the first use it works offline too.' },
      { title: 'Detection you can test', text: 'The code that finds the jump is separate from the pose library, so unit tests feed it synthetic jumps: noisy, with dropped frames, with a double bounce or with no jump at all.' },
    ],
    limits: [
      'Bending the knees before landing adds air time and inflates the result. The app explains how to film a good jump.',
      'Automatic detection is tested with synthetic data. Measuring its accuracy on many real videos is the next step.',
      'The source code is private. I’m happy to walk through it on a call.',
    ],
  },

  hydrodrag: {
    metaTitle: 'Hydrodrag: Swimming Drag Simulator in Rust · Luis Varela',
    metaDescription:
      'How Hydrodrag estimates a swimmer’s drag in real time: a 16-segment body, form, friction and wave drag, a Rust and Bevy app, and automated releases.',
    tagline: 'Pose a swimmer in the water and see which parts of the body slow them down, as you move them.',
    facts: [
      { label: 'Type', value: 'Desktop app' },
      { label: 'Built', value: 'Dec 2026, now at v0.2.1' },
      { label: 'Runs on', value: 'Windows, Linux and macOS' },
      { label: 'License', value: 'Source available, free for noncommercial use' },
    ],
    overview: [
      'In the water, a small change of position can cost more than a lot of training gives back. The usual way to study it is computational fluid dynamics (CFD): accurate, but slow and hard to use at the side of a pool.',
      'Hydrodrag trades some of that accuracy for an instant answer. It models the swimmer as 16 body segments and recalculates the drag whenever a joint, the speed or the depth changes, so coaches and athletes can compare positions and see where the resistance comes from. As a competitive swimmer, it is the tool I wanted to have.',
    ],
    features: [
      { title: 'Live heatmap', text: 'Colors on the body show where the water pushes back the most.', icon: 'lucide:flame' },
      { title: 'Every joint', text: 'Neck, back, shoulders, elbows, wrists, hips, knees and ankles, within human limits.', icon: 'lucide:person-standing' },
      { title: 'Full strokes', text: 'Freestyle, backstroke, breaststroke, butterfly and dolphin kick, with a timeline to play and edit.', icon: 'lucide:waves' },
      { title: 'Compare', text: 'Pin a position or a stroke and see each change in newtons and percent.', icon: 'lucide:git-compare' },
      { title: 'Your body', text: 'Height, mass and limb lengths change the model.', icon: 'lucide:ruler' },
      { title: 'Save and share', text: 'Positions and strokes are saved as JSON files.', icon: 'lucide:file-json' },
    ],
    diagrams: [
      {
        type: 'drag',
        title: 'Same swimmer, same speed',
        text: 'Drag estimated by the app’s own solver for a swimmer 1.85 m tall and 78 kg, moving at 2.0 m/s. Only the position or the depth changes.',
        labels: { form: 'Form', friction: 'Skin friction', wave: 'Wave', pose: 'Position', total: 'Total', table: 'Show the numbers', axis: 'Drag in newtons (N)' },
        poses: ['Tight streamline', 'Same, at the surface', 'Head up', 'Loose arms and feet', 'Knees bent'],
      },
      {
        type: 'steps',
        title: 'From a pose to a number',
        text: 'One pass takes a few milliseconds, fast enough to follow a slider.',
        steps: [
          { title: 'Pose', text: 'Joint angles place the 16 segments in 3D.' },
          { title: 'Sample', text: 'Points on the skin are kept only if they are in the water.' },
          { title: 'Shield', text: 'A depth buffer finds what the flow really reaches: a head behind the arms is protected.' },
          { title: 'Add forces', text: 'Each point adds form drag, skin friction and, near the surface, wave drag.' },
          { title: 'Show', text: 'Totals per body part, plus the heatmap and force arrows.' },
        ],
      },
      {
        type: 'layers',
        title: 'Architecture',
        text: 'The physics knows nothing about windows or graphics, so it can be tested alone and reused.',
        layers: [
          {
            label: 'Used by',
            nodes: [
              { title: 'Desktop app', text: 'Bevy for 3D, egui for the controls', icon: 'lucide:monitor' },
              { title: 'Website', text: 'Astro, in five languages, with charts from the solver', icon: 'lucide:globe' },
            ],
            link: 'Rust library · exported data',
          },
          {
            label: 'Core',
            nodes: [
              { title: 'Body', text: 'Segments, joints and proportions', icon: 'lucide:bone' },
              { title: 'Drag solver', text: 'Form, friction and wave drag', icon: 'lucide:wind' },
              { title: 'Strokes', text: 'Keyframes and full-cycle analysis', icon: 'lucide:refresh-cw' },
            ],
          },
        ],
      },
      {
        type: 'steps',
        title: 'Release pipeline',
        text: 'Publishing a version is one Git tag. GitHub Actions does the rest, and no file is built on a personal computer.',
        steps: [
          { title: 'Tag', text: 'Pushing a version tag starts the workflow.' },
          { title: 'Test', text: 'The physics tests must pass before anything is built.' },
          { title: 'Build', text: 'Three systems in parallel: Windows installer and zip, Linux AppImage and tar.gz, macOS universal dmg.' },
          { title: 'Sign the origin', text: 'Each file gets a checksum and a signed proof of which commit it came from.' },
          { title: 'Publish', text: 'They go to a GitHub Release, and the website always links to the latest one.' },
        ],
      },
    ],
    decisions: [
      { title: 'An estimate, on purpose', text: 'The model uses known engineering formulas instead of simulating the fluid. It is adjusted so a good streamline gives about 57 N at 2 m/s, inside the 50–80 N reported for elite swimmers.' },
      { title: 'Shielding matters most', text: 'Adding up body parts one by one would miss the point of a streamline. Checking what each part hides from the flow is what makes raising the head cost so much here, as it does in the pool.' },
      { title: 'Strokes without freezing', text: 'A full stroke is analyzed at 96 moments in a background task, in about 0.3 s, so the interface keeps moving while it is calculated.' },
      { title: 'Three systems from one code base', text: 'Rust and Bevy compile natively for Windows, Linux and macOS, and every pull request is built on all three.' },
    ],
    limits: [
      'It is not CFD. Use it to compare positions, not to read absolute values.',
      'The stroke model is not calibrated yet: it ignores vortices, so it undercounts the push of the kick. Read when drag and thrust happen, not their totals.',
      'The apps are not code-signed, so Windows and macOS show a warning the first time.',
    ],
  },
};
