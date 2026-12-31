import { qrFastStore } from './shared';
import { themesInStore } from './themes';
import type { ProjectDetail, ProjectId } from './types';

/** Texts of each project's own page (/projects/<id>/). Keep projects.es.ts in step. */
export const projectDetails: Record<ProjectId, ProjectDetail> = {
  melondice: {
    metaTitle: 'Melondice: Language Practice with AI Feedback · Luis Varela',
    metaDescription:
      'How Melondice grades translations in five languages: a React Native Android app with a Hono API, D1 and Workers AI, all on Cloudflare.',
    tagline: 'Translate a sentence and see how close you got. AI scores it, improves it and tells you why.',
    facts: [
      { label: 'Type', value: 'Android app' },
      { label: 'Built', value: 'Dec 2026' },
      { label: 'Covers', value: '5 languages, 20 directions, levels A1 to C2' },
      { label: 'Status', value: 'Website live, app coming soon to Google Play' },
    ],
    overview: [
      'Many language exercises ask you to recognize the answer: pick an option or put words in order. Writing a sentence from nothing is harder, and it is what you need in a real conversation. Melondice is only about that.',
      'You choose two languages and a level, read a sentence and translate it by typing or speaking. A few moments later you get a score out of 10, a better version with the changes marked, and a short explanation in the language of your app. The first month is free, and after that it works with a subscription.',
    ],
    features: [
      { title: 'Write it yourself', text: 'No multiple choice. You build the whole sentence in your own words.', icon: 'lucide:pencil' },
      { title: 'Feedback that explains', text: 'A score, a better version with the changes marked, and the reason behind them.', icon: 'lucide:message-square-text' },
      { title: 'Any direction', text: 'English, Spanish, German, French and Italian, from any of them into any other.', icon: 'lucide:languages' },
      { title: 'Say it out loud', text: 'The phone turns your voice into text, and you can edit it before checking.', icon: 'lucide:mic' },
      { title: 'Progress', text: 'Your streak, your average at each level and your last 20 translations.', icon: 'lucide:chart-line' },
      { title: 'Daily reminder', text: 'At the time you choose. The phone schedules it, without a server.', icon: 'lucide:bell' },
    ],
    diagrams: [
      {
        type: 'steps',
        title: 'What happens when you check a translation',
        text: 'The AI is one step of five. The rest makes sure the answer is fair, useful and within the daily limit.',
        steps: [
          { title: 'Clean', text: 'Only letters, digits and usual punctuation get through, up to 200 characters.' },
          { title: 'Verify', text: 'The server confirms that it gave you that sentence.' },
          { title: 'Hold', text: 'One check is taken from your daily limit before calling the AI.' },
          { title: 'Grade', text: 'Gemma 4 judges meaning first, then grammar, with notes for each language.' },
          { title: 'Review', text: 'The server checks the reply’s format and fixes contradictions in it.' },
        ],
        outcomes: [
          { title: 'Graded', text: 'Saved in your history', ok: true },
          { title: 'Reply can’t be read', text: 'Asked once more, without you noticing', ok: false },
          { title: 'The AI fails', text: 'You get the check back', ok: false },
        ],
      },
      {
        type: 'layers',
        title: 'Architecture',
        text: 'One Cloudflare Pages project serves the website and the API.',
        layers: [
          {
            label: 'Phone',
            nodes: [
              { title: 'React Native app', text: 'Built with Expo, in five languages', icon: 'lucide:smartphone' },
              { title: 'Phone services', text: 'Speech to text and the daily reminder', icon: 'lucide:mic' },
            ],
            link: 'HTTPS, with a session',
          },
          {
            label: 'Cloudflare',
            nodes: [
              { title: 'Hono API', text: 'Accounts, limits and grading, in Pages Functions', icon: 'lucide:server' },
              { title: 'D1', text: 'Sentences, places and history', icon: 'lucide:database' },
              { title: 'Workers AI', text: 'Gemma 4 26B grades each answer', icon: 'lucide:brain' },
            ],
            link: 'Only when needed',
          },
          {
            label: 'Other services',
            nodes: [
              { title: 'Google', text: 'Sign-in and Play subscriptions', icon: 'lucide:key-round' },
              { title: 'Resend', text: 'Email with the sign-in code', icon: 'lucide:mail' },
              { title: 'Firebase', text: 'Announcements to every phone', icon: 'lucide:bell' },
            ],
          },
        ],
      },
    ],
    decisions: [
      { title: 'More than one right answer', text: 'The bus is an autobús, a camión or a colectivo depending on the country. The grader has notes on the varieties of each language, so a regional word shouldn’t lower the score.' },
      { title: 'The AI grades, it doesn’t write the exercises', text: 'The sentences come from a bank of 3,000, sorted by language and level. Practice stays predictable, and the AI is only paid for where it helps.' },
      { title: 'Don’t trust the AI’s reply', text: 'If the score and the verdict disagree, the verdict wins. If the better version is the same as what you wrote, you get a 10, because there was nothing to fix.' },
      { title: 'Failures are free', text: 'The check is held before calling the AI and returned if something fails. Several requests at the same time can’t get past the limit either.' },
      { title: 'A translation is not an order', text: 'Someone could write instructions for the AI in the box. The server limits the symbols and the length, only grades sentences it served, and tells the model to treat the text as data.' },
      { title: 'A hundred sentences per row', text: 'D1 counts the rows it reads, not their size. Storing the sentences in groups of 100 makes each practice session cost far fewer reads.' },
    ],
    limits: [
      'The AI can be wrong. The score is a guide, not a language certificate.',
      'It needs a connection to bring new sentences and to check them.',
      'It is for Android only. There is no iPhone version, and the website has just a short demo.',
      'The streak and the averages in the screenshots come from a demo account.',
      'The source code is private. I’m happy to walk through it on a call.',
    ],
  },

  'canasta-al-dia': {
    metaTitle: 'Canasta al Día: Grocery Prices in Colombia · Luis Varela',
    metaDescription:
      'How Canasta al Día compares 20 foods across eight Colombian supermarkets: a static Astro site with prices updated daily by GitHub Actions.',
    tagline: 'Same groceries, different price. See which supermarket in Colombia sells each product for less.',
    facts: [
      { label: 'Type', value: 'Web app' },
      { label: 'Built', value: 'Dec 2026' },
      { label: 'Covers', value: '20 foods in 8 supermarket chains' },
      { label: 'Status', value: 'Live, in Spanish and English' },
    ],
    overview: [
      'The same bag of rice can cost much more in one supermarket than in another, but it is hard to notice: every chain has its own website, its own pack sizes and its own offers. Canasta al Día puts them side by side, in Colombian pesos.',
      'It follows 20 foods at D1, Ara, Éxito, Carulla, Jumbo, Olímpica, Megatiendas and PriceSmart. A small program reads the prices every morning, checks them and publishes the site again. No server or database is running behind it.',
    ],
    features: [
      { title: 'Compare a product', text: 'Every chain in order, from the cheapest, with the price for the same amount.', icon: 'lucide:scale' },
      { title: 'Build your basket', text: 'Choose how many of each product you buy, and every chain’s total updates instantly.', icon: 'lucide:shopping-basket' },
      { title: 'Split the shopping', text: 'It also adds up what you would pay buying each thing where it is cheapest.', icon: 'lucide:split' },
      { title: 'Price history', text: 'A chart for each product, which grows when a price changes.', icon: 'lucide:chart-line' },
      { title: 'Date and source', text: 'Each price says when it was seen and links to where it came from.', icon: 'lucide:calendar-check' },
      { title: 'Food inflation', text: 'The official DANE figures, to see how food prices move against the rest.', icon: 'lucide:trending-up' },
    ],
    diagrams: [
      {
        type: 'steps',
        title: 'Every morning at 6:07',
        text: 'How a new price reaches the page without anyone touching it.',
        steps: [
          { title: 'Read', text: 'GitHub Actions starts the tracker. It makes one request at a time to each store, with a pause between them.' },
          { title: 'Check', text: 'Sold-out products and sudden jumps are left out.' },
          { title: 'Test', text: 'The automatic tests run on the new data.' },
          { title: 'Save', text: 'The prices are committed to the repository.' },
          { title: 'Publish', text: 'Cloudflare Pages builds the site again.' },
        ],
        outcomes: [
          { title: 'New price', text: 'Published with today’s date', ok: true },
          { title: 'Store fails or sells out', text: 'Keeps the last price and its original date', ok: false },
          { title: 'Strange jump', text: 'Ignored and written in the log', ok: false },
          { title: 'Tests fail', text: 'Nothing is published', ok: false },
        ],
      },
      {
        type: 'layers',
        title: 'Architecture',
        text: 'The repository is the database. The site is a set of static files built from it.',
        layers: [
          {
            label: 'Sources',
            nodes: [
              { title: 'Online stores', text: 'Five chains, read daily', icon: 'lucide:store' },
              { title: 'Flyers', text: 'Ara, which does not sell online', icon: 'lucide:newspaper' },
              { title: 'Added by hand', text: 'Éxito and PriceSmart, from time to time', icon: 'lucide:pencil' },
            ],
            link: 'Checked prices',
          },
          {
            label: 'Repository',
            nodes: [
              { title: 'JSON files', text: 'Current prices and their history', icon: 'lucide:file-json' },
              { title: 'GitHub Actions', text: 'Daily reading and tests', icon: 'lucide:clock' },
            ],
            link: 'Each commit rebuilds the site',
          },
          {
            label: 'Browser',
            nodes: [
              { title: 'Astro pages', text: 'Static, in two languages', icon: 'lucide:layout-template' },
              { title: 'Basket and charts', text: 'Plain TypeScript and SVG', icon: 'lucide:chart-line' },
            ],
          },
        ],
      },
    ],
    decisions: [
      { title: 'The same amount, always', text: 'A 900 ml bottle and a 3 litre jug can’t be compared by their price tag. Every price is converted to the same amount before it is ranked.' },
      { title: 'Regular prices only', text: 'An offer ends in a few days and would make a store look cheaper than it is. If a product is on sale, the regular price is used.' },
      { title: 'A missing product is not a discount', text: 'A basket without coffee costs less, but it is not the same basket. A chain that lacks something you chose is shown apart and never wins.' },
      { title: 'Old prices don’t compete', text: 'A price older than 90 days is still shown, with its date, but it can’t be the cheapest.' },
      { title: 'Doubt a sudden jump', text: 'If a price falls below 0.4 times the last one or goes over 2.5 times, it is probably a reading error. It is ignored until someone confirms it.' },
      { title: 'Take no for an answer', text: 'If a store refuses the tracker, it stops there and doesn’t look for a way around. Those prices are added from time to time, and the page says so.' },
    ],
    limits: [
      'Prices are the ones on each website or flyer. They may be different in your city or your neighborhood.',
      'Not every chain has all 20 products. Ara has the fewest, because its prices come from flyers.',
      'Daily tracking began in December 2026, so most price histories are still short.',
      'The 20 foods are inspired by the groups DANE uses to measure inflation. It is not an official list.',
      'It is an independent project, not related to the supermarkets.',
      'The source code is private. I’m happy to walk through it on a call.',
    ],
  },

  'streets-simulator': {
    metaTitle: 'Streets Simulator: Medellín Traffic Model · Luis Varela',
    metaDescription:
      'How Streets simulator works: a traffic model of Medellín in the browser, built with TypeScript, Web Workers and WebGL on open city data.',
    tagline: 'Change a street in Medellín and watch the traffic answer. The whole model runs in your browser.',
    facts: [
      { label: 'Type', value: 'Web app' },
      { label: 'Built', value: 'Dec 2026' },
      { label: 'Covers', value: 'The ten municipalities of the Valle de Aburrá' },
      { label: 'Status', value: 'Live, in Spanish and English' },
    ],
    overview: [
      'Everyone in Medellín has an idea to fix the traffic: one more lane, another metro line, no more pico y placa (the rule that keeps some license plates off the street each weekday). Streets simulator lets you try it. You edit the city on a map, and a traffic model sends everyone on their way again and shows what was gained or lost.',
      'It starts from public data: the streets of OpenStreetMap, the 2025 travel survey, the city’s traffic counts and a population map. The model works out how people travel and which way they drive, for one hour of a weekday at a time. It is made to compare scenarios, not to predict what will happen at one corner.',
    ],
    features: [
      { title: 'Edit the streets', text: 'Add or remove lanes, close a street, or draw a new one between two junctions.', icon: 'lucide:route' },
      { title: 'Grow the transit', text: 'Add service to the lines of today, open the Metro de la 80, or draw a metro, tram, cable or bus lane.', icon: 'lucide:tram-front' },
      { title: 'Change the traffic', text: 'Move the number of cars, motorcycles and freight, or suspend pico y placa.', icon: 'lucide:car' },
      { title: 'Any hour of the day', text: 'From the morning rush to the middle of the night, on a normal weekday.', icon: 'lucide:clock' },
      { title: 'Compare with today', text: 'Average speed, hours lost in traffic, vehicles on the street and Metro riders.', icon: 'lucide:chart-no-axes-column' },
      { title: 'Undo and share', text: 'Every change can be undone, and a link holds your whole city.', icon: 'lucide:share-2' },
    ],
    diagrams: [
      {
        type: 'steps',
        title: 'From a change to a result',
        text: 'What happens each time you edit the city.',
        steps: [
          { title: 'Trips', text: 'The survey says how many trips go from each area to another. The model splits them into 207 zones.' },
          { title: 'Mode', text: 'Each trip is shared among car, motorcycle, taxi, bus and rail, depending on travel time.' },
          { title: 'Route', text: 'Drivers take the quickest way. Streets slow down as they fill up.' },
          { title: 'Balance', text: 'Routes are adjusted, round after round, until switching hardly saves anyone time.' },
          { title: 'Compare', text: 'The map and the figures show the difference with today.' },
        ],
      },
      {
        type: 'layers',
        title: 'Architecture',
        text: 'There is no backend. The heavy data work is done once, before publishing, and the browser does the rest.',
        layers: [
          {
            label: 'Data scripts',
            nodes: [
              { title: 'Sources', text: 'Streets, travel survey, counts and population', icon: 'lucide:database' },
              { title: 'City build', text: 'Joins the sources and solves today’s traffic', icon: 'lucide:hammer' },
              { title: 'Calibration', text: 'Tunes the model to published figures', icon: 'lucide:sliders-horizontal' },
            ],
            link: 'City files · 1.8 MB',
          },
          {
            label: 'Browser',
            nodes: [
              { title: 'Map and tools', text: 'MapLibre, editing, undo and links', icon: 'lucide:map' },
              { title: 'Vehicle layer', text: 'Moving vehicles, drawn with WebGL', icon: 'lucide:car' },
            ],
            link: 'Your scenario · its result',
          },
          {
            label: 'Web Worker',
            nodes: [
              { title: 'Traffic model', text: 'Plain TypeScript, with no page or network access', icon: 'lucide:cpu' },
            ],
          },
        ],
      },
    ],
    decisions: [
      { title: 'One model, three places', text: 'The traffic model knows nothing about the page or the network. The browser, the tests and the data scripts all run the same code, so what is calibrated is what you use.' },
      { title: 'Start from today', text: 'Today’s traffic comes already solved in the city files. A change starts from that solution instead of from empty streets.' },
      { title: 'The page never waits', text: 'The model runs in a Web Worker, away from the page, so you can keep moving the map while drivers look for new routes.' },
      { title: 'A link is a city', text: 'Your changes are compressed into the address itself, with no account or database. Links can be edited by anyone, so each value is checked before it is used.' },
      { title: 'Tests that ask real questions', text: 'More cars must slow the city down, closing the Avenida Regional must hurt, and changing nothing must change almost nothing. The tests check that the model answers that way.' },
      { title: 'The accuracy is published', text: 'The research notes list the sources, the assumptions and how far the model is from the counts, including where the match is weak.' },
    ],
    limits: [
      'It can’t predict one junction. The total traffic at 92 counted junctions matches the city’s counts at 7:00, but a typical junction is off by about half.',
      'It has not been checked against a real before and after. The speeds and totals that match were used to tune it.',
      'It leaves out traffic lights, crashes, rain, parking, weekends and people who move house because a road opened.',
      'The counts are from 2017 to 2019, and the travel survey is from 2025.',
      'It is an independent project, not affiliated with the city, the Área Metropolitana or Metro de Medellín.',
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

  'qr-fast': {
    metaTitle: 'QR fast: Styled QR Code Chrome Extension · Luis Varela',
    metaDescription:
      'How QR fast works: a Chrome extension that draws QR codes in 16 styles with your logo, test-scans every change and keeps everything on your device.',
    tagline: 'Turn any page into a QR code in one click, give it your own look, and know that it scans before you print it.',
    facts: [
      { label: 'Type', value: 'Chrome extension' },
      { label: 'Built', value: 'Dec 2026' },
      { label: 'My part', value: 'Product, design and development' },
      { label: 'Status', value: qrFastStore ? 'In the Chrome Web Store, in English and Spanish' : 'Version 1.0, coming soon to the Chrome Web Store' },
    ],
    overview: [
      'Most QR code generators are websites. You leave the page you are on, paste its address and get a plain black square, and a nice design often costs a subscription. QR fast lives in the browser toolbar: it already knows the page you are on, and the code is ready when it opens.',
      'The hard part of a styled code is that it still has to scan. Hearts instead of squares, a logo in the middle or soft colors can all break it. So QR fast reads every design back before you use it, and tells you when it is hard to read.',
    ],
    features: [
      { title: '16 styles', text: 'Pixel art, retro, ASCII, neon, sketch, mosaic, hearts and more, with your own colors.', icon: 'lucide:palette' },
      { title: 'Your logo', text: 'In the middle of the code, with the size and shape you choose.', icon: 'lucide:image' },
      { title: 'Motion', text: '6 animations that work with every style, saved as GIF.', icon: 'lucide:sparkles' },
      { title: 'More than links', text: 'Wi-Fi, contacts, WhatsApp, events, locations and other content, 12 kinds in total.', icon: 'lucide:layout-grid' },
      { title: 'Scan', text: 'Read a code from the page, a selected area, an image or the camera.', icon: 'lucide:scan-line' },
      { title: 'Save and share', text: 'PNG, JPG, SVG or GIF, copy, print, or up to 500 codes in one ZIP.', icon: 'lucide:download' },
    ],
    diagrams: [
      {
        type: 'steps',
        title: 'The test scan',
        text: 'It runs after every change, so you see the problem while you can still fix it.',
        steps: [
          { title: 'Change', text: 'You pick a style, a color, a logo or an animation.' },
          { title: 'Draw', text: 'The whole code is drawn again, exactly as it will be saved.' },
          { title: 'Read', text: 'A decoder reads it back at up to seven sizes. Looping animations are checked at four moments.' },
          { title: 'Compare', text: 'The text it reads has to be identical to the original.' },
        ],
        outcomes: [
          { title: 'Passed', text: 'Ready to use', ok: true },
          { title: 'Passed, light on dark', text: 'Warns that some old scanners can’t read it', ok: true },
          { title: 'Failed', text: 'Suggests what to change', ok: false },
        ],
      },
      {
        type: 'layers',
        title: 'Architecture',
        text: 'There is no server and no build step: Chrome loads the same files I write.',
        layers: [
          {
            label: 'In Chrome',
            nodes: [
              { title: 'Popup and window', text: 'Editor, scanner, history and settings', icon: 'lucide:app-window' },
              { title: 'Service worker', text: 'Right-click menus and screen capture', icon: 'lucide:cog' },
              { title: 'Page overlay', text: 'Area selection and scan result', icon: 'lucide:square-dashed-mouse-pointer' },
            ],
            link: 'JavaScript modules',
          },
          {
            label: 'Core',
            nodes: [
              { title: 'Drawing', text: 'Styles and motion, on canvas or as SVG', icon: 'lucide:brush' },
              { title: 'Reader', text: 'Chrome’s own detector, or jsQR', icon: 'lucide:scan-qr-code' },
              { title: 'Export', text: 'Images, GIF and ZIP', icon: 'lucide:package' },
            ],
            link: 'Saved on the device',
          },
          {
            label: 'Storage',
            nodes: [{ title: 'Chrome local storage', text: 'Settings, last design and optional history', icon: 'lucide:database' }],
          },
        ],
      },
    ],
    decisions: [
      { title: 'It asks for little', text: 'QR fast can only see a page when you use it there, instead of asking for access to every site you visit. Reading the clipboard is a separate permission, requested only if you use that feature.' },
      { title: 'Checked by a second reader', text: 'The extension tests codes with jsQR. The automated tests also read every style with ZXing, an independent decoder, so a code isn’t approved only by the library that ships with it.' },
      { title: 'One drawing for every format', text: 'A style is described once, as shapes. The same description paints the preview, the image files and the SVG, so what you see is what you save.' },
      { title: 'Two ways to scan an image', text: 'Some websites don’t let an extension load their images. When that happens, QR fast finds the image on the screen and reads it from there.' },
    ],
    limits: [
      'The test scan is done by software. Before printing many copies, try the code with a real phone.',
      'Chrome doesn’t let extensions read some pages, such as its own settings or the Chrome Web Store, so codes there can’t be scanned.',
      'The source code is private. I’m happy to walk through it on a call.',
    ],
  },

  'chrome-themes': {
    metaTitle: 'Google Chrome Themes, Light and Dark · Luis Varela',
    metaDescription:
      'Original light and dark themes for Google Chrome: Lane 4 for swimmers, and Ciudad Blanca, a campus in green or wine red. Free and with no tracking.',
    tagline: 'A small scene at the bottom of every new tab, and a browser in the same colors. Each theme comes in light and dark.',
    facts: [
      { label: 'Type', value: 'Google Chrome themes' },
      { label: 'Built', value: 'Dec 2026' },
      { label: 'My part', value: 'Illustration, design and development' },
      { label: 'Status', value: themesInStore ? 'In the Chrome Web Store, with more on the way' : 'Coming soon to the Chrome Web Store' },
    ],
    overview: [
      'Many Chrome themes are a photo with a few colors around it. The photo gets cropped on a wide screen, and the text on top of it is hard to read. I wanted themes where the picture and the browser look like one design, starting with two things I know well: swimming and my university.',
      'I don’t paint them by hand. Each theme is a short Python file with its colors and the instructions to draw its scene. One command turns all of them into finished packages, so a new theme only needs a new file.',
    ],
    features: [
      { title: 'Light and dark', text: 'Every theme has both versions, each one with its own scene and colors.', icon: 'lucide:sun-moon' },
      { title: 'Fits any window', text: 'The scene repeats without a visible seam, from a small laptop to an ultrawide screen.', icon: 'lucide:move-horizontal' },
      { title: 'Easy to read', text: 'The text on tabs, the toolbar, the address bar and new tabs keeps a contrast of at least 4.5 to 1.', icon: 'lucide:contrast' },
      { title: 'Incognito too', text: 'The window frame has its own incognito colors, so you can tell it apart in the light themes.', icon: 'lucide:venetian-mask' },
      { title: 'Light to load', text: 'Each package weighs less than 50 KB, images included.', icon: 'lucide:feather' },
      { title: 'Private by design', text: 'Only colors and images: no code that runs, no permissions and no data collected.', icon: 'lucide:shield-check' },
    ],
    diagrams: [
      {
        type: 'steps',
        title: 'From a file to a theme',
        text: 'The same command builds every theme, in both versions.',
        steps: [
          { title: 'Describe', text: 'A Python file lists the colors and the shapes of the scene.' },
          { title: 'Check', text: 'The contrast of ten pairs of text and background is measured.' },
          { title: 'Draw', text: 'The scene and the icon are drawn larger and then reduced, so the edges come out smooth.' },
          { title: 'Pack', text: 'The images and Chrome’s manifest go into a ZIP, ready for the store.' },
        ],
        outcomes: [
          { title: 'Readable', text: 'The package and its store image are saved', ok: true },
          { title: 'Hard to read', text: 'The build stops and names the text that fails', ok: false },
        ],
      },
    ],
    decisions: [
      { title: 'Two packages instead of one', text: 'Chrome themes can’t follow the light or dark setting of the system. So each version is a separate theme, and you choose the one you want.' },
      { title: 'Waves that meet at the edges', text: 'Hills and water are sums of sine waves with a whole number of cycles. The right edge ends exactly where the left one starts, and the picture can repeat forever.' },
      { title: 'White text on every new tab', text: 'When a theme has a background image, Chrome writes in white on the new tab and ignores the color the theme asks for. That is why even the light themes have a deep background there.' },
      { title: 'A pale bar for the wine theme', text: 'When the window is not in use, Chrome paints the new tab button with the toolbar’s icon color. In the wine theme it disappeared against the red, so the bar turns pale pink.' },
    ],
    limits: [
      'A theme can’t change the Google logo, the search box or the shape of the buttons. Chrome decides that.',
      'If your system switches between light and dark during the day, the theme won’t switch with it.',
      'Ciudad Blanca is a tribute, not an official product of the Universidad Nacional de Colombia.',
      'More themes are on the way.',
    ],
  },
};
