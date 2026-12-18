/* ==========================================================================
   PROJECTS — every case study lives here.

   ADD A NEW CASE STUDY IN 3 STEPS
   1. Put its images in  assets/projects/<your-id>/
   2. Copy the TEMPLATE at the bottom of this file, paste it into the list,
      and fill it in. Leave out any section you don't have content for —
      it simply won't appear.
   3. Save. It shows up on the Work page automatically, and its case study
      lives at  case-study.html?p=<your-id>

   By default, sections appear in this order (only the ones you include):
   overview, problem, goals, role, process, research, persona, journey, ia,
   flows, wireframes, exploration, final, prototype, learnings

   To use your own sections, order and titles, add to the project:
     sectionOrder: ["problem", "research", "myOwnSection"],
     sectionTitles: { problem: "The problem", myOwnSection: "Anything" }

   Block types you can use inside a section:
   { type: "p", text: "..." }                          paragraph
   { type: "lead", text: "..." }                       larger intro paragraph
   { type: "h3", text: "..." }                         small heading
   { type: "list", items: ["...", "..."] }
   { type: "stats", items: [{ value: "8", label: "..." }] }
   { type: "cards", items: [{ kicker, title, text }] }
   { type: "quotes", items: [{ text, who }] }
   { type: "bars", question, items: [{ label, value }], note }   // value = %
   { type: "image", src, alt, caption }               // add size: "medium" for a smaller image
   { type: "gallery", items: [{ src, alt, caption }] }  // add size: "screens" for phone-sized screens
   { type: "phases", items: [{ label, title, when, items: [] }] }
   { type: "flows", items: [{ name, steps: [{ title, text }] }] }
   { type: "persona", name, tagline, image, facts: [{ label, value }],
       bio, groups: [{ title, items: [] }] }
   { type: "journey", stages: [{ stage, doing, pain, opportunity }] }
   { type: "tree", root, children: [{ label, children: [...] }] }
   { type: "swatches", items: [{ name, hex }] }
   { type: "compare", items: [{ title, before, after }] }
   { type: "callout", title, text }
   { type: "links", items: [{ label, href }] }
   ========================================================================== */

const TRACTO = "assets/projects/tracto/";
const PTA = "assets/projects/parent-teacher-app/";
const CP = "assets/projects/careplus/";

window.PROJECTS = [
  /* ------------------------------------------------------------------------
     TRACTO — team project, every step done together, so the copy says "we".
     ------------------------------------------------------------------------ */
  {
    id: "tracto",
    title: "Tracto",
    headline: "Tracto: health data that tells you what to do next",
    summary:
      "A fitness and health tracking app for busy professionals that turns raw numbers — recovery, calories, strain — into a clear next step.",
    category: "Health & fitness",
    tags: ["Mobile app", "Data visualisation", "Design system"],
    skills: ["User research", "Ideation", "UI design", "Design system", "Data visualisation"],
    date: "2026-11",
    year: "2026",
    featured: true,
    thumbnail: TRACTO + "cover.webp",
    thumbnailPosition: "50% 100%",   // trim the empty top of the cover, not the screens
    thumbnailAlt: "Three dark-mode Tracto screens: Nutrition, Home with an 88/100 recovery score, and Activity.",
    context: "IIT Roorkee · UI/UX programme team project",
    highlights: [
      { value: "4", label: "in-depth interviews" },
      { value: "8 → 3", label: "concepts sketched, three made it into the final design" }
    ],
    // "Behind every design is a story" panel on the project card (Home and Work)
    story: {
      problem: "People track their health every day but don't know what the numbers mean for them.",
      user: "Working professionals aged 25–34 who use a phone and a wearable.",
      solution: "Home, Nutrition and Activity screens that pair every key number with a recommendation.",
      solutionLabel: "Our solution",
      outcome: "Test-ready design. Next: moderated testing with 8 participants."
    },
    cover: TRACTO + "cover.webp",
    coverAlt: "Three dark-mode Tracto screens: Nutrition with a calorie ring and targets, Home with an 88/100 recovery score, and Activity with a weekly strain report and evening run.",
    note: "Team project: we worked on every step together. Initiated in the IIT Roorkee UI/UX programme. Usability testing is planned, not yet run — this case study says so where it matters.",
    meta: {
      role: "Product designer — research, ideation, UI and design system",
      timeline: "Nov 2026",
      platform: "Mobile, paired with a smartwatch",
      team: "Team project",
      tools: "Figma, FigJam"
    },
    sectionOrder: ["overview", "problem", "research", "learned", "process", "ideas", "final", "decisions", "system", "evaluation", "reflection"],
    sectionTitles: {
      overview: "At a glance",
      problem: "The problem",
      research: "Research",
      learned: "What we learned",
      process: "Process",
      ideas: "Exploring ideas",
      final: "From wireframe to final design",
      decisions: "Key design decisions",
      system: "Design system",
      evaluation: "Evaluating the design",
      reflection: "Reflection"
    },
    sections: {
      overview: [
        { type: "cards", items: [
          { kicker: "The problem", text: "People who track their health daily collect plenty of numbers but don't know what to do with them. Manual logging is tedious, devices don't sync, and missing one day often means giving up." },
          { kicker: "What we did", text: "Interviewed 4 people, ran a survey and a literature review, sketched 8 concepts, and designed three core screens plus a small design system. We then reviewed the design against our research and wrote a usability test plan." },
          { kicker: "What came of it", text: "A high-fidelity design for Home, Nutrition and Activity that pairs every key number with a recommendation. The next step is moderated testing with 8 participants." }
        ] }
      ],
      problem: [
        { type: "p", text: "Fitness apps and smartwatches are very good at collecting data. Steps, heart rate, sleep, calories — it's all there. But when we asked people what they do with those numbers, most had no answer." },
        { type: "p", text: "We focused on working professionals aged 25–34 who track something every day, using both a phone and a wearable. They're motivated, but short on time, and they have little patience for friction." }
      ],
      research: [
        { type: "p", text: "We combined four sources: one-on-one interviews, a short survey, published research on why people stop self-tracking, and a review of the apps our participants already used." },
        { type: "stats", items: [
          { value: "4", label: "in-depth interviews" },
          { value: "5", label: "recurring pain points" },
          { value: "5", label: "core motivations" },
          { value: "7", label: "feature preferences" }
        ] },
        { type: "p", text: "The interviews surfaced details a survey never would:" },
        { type: "quotes", items: [
          { text: "If I'm not able to track food once, I feel like the whole day is wasted — and then the whole week gets wasted.", who: "Interview participant" },
          { text: "Before AI it was tough. I didn't know how much I needed to push.", who: "Interview participant, uses a fitness band" }
        ] },
        { type: "list", items: [
          "One participant checks whether their watch is charged before every workout, and charges it during a short warm-up if it isn't.",
          "People named apps they liked, then the moment they stopped trusting them: a paywall on adjusting calorie targets, a watch that recorded less activity than they'd done, weighing cooked versus raw food giving different numbers.",
          "The person who found tracking easiest wore a band all day and checked their recovery score first thing in the morning — “If the recovery score is good, I can push myself.”"
        ] }
      ],
      learned: [
        { type: "cards", items: [
          { kicker: "01", title: "Numbers without meaning", text: "People collect data but can't say what it means for them. “What does a resting heart rate of 58 actually tell me?”" },
          { kicker: "02", title: "All-or-nothing tracking", text: "Missing one log — usually food — makes people abandon tracking entirely, rather than carrying on with partial data." },
          { kicker: "03", title: "Manual entry is the biggest chore", text: "Logging meals is tedious enough that records end up incomplete, which makes every insight less accurate." },
          { kicker: "04", title: "Sync failures break trust", text: "When the watch and phone disagree, people stop believing all of the numbers, even the correct ones." },
          { kicker: "05", title: "Guidance is what people value most", text: "The features people loved were the ones that told them what to do: whether to push or rest today." }
        ] },
        { type: "p", text: "The survey added what people track most — steps, workout progress, sleep and heart rate — and what they want: all their metrics in one place, progress over time, easy-to-understand reports, gentle reminders, and a health assistant." }
      ],
      process: [
        { type: "p", text: "We worked in short, agile loops rather than a single linear pass. Design is iterative and needs regular testing, and this project was small enough to move from sketch to screen and back several times a week." }
      ],
      ideas: [
        { type: "p", text: "We sketched eight different ways a home screen could work, each one a different answer to “what should someone see first?”" },
        { type: "image", size: "medium", src: TRACTO + "crazy-8s.webp", alt: "Eight wireframe sketches: big ring with nothing else, morning check-in, one-day timeline, coach chat, swipe card stack, week-first calendar, build-your-own widgets, and today's one thing.", caption: "Crazy 8s. Three of these made it into the final design: the big ring, the one-day timeline and the week-first calendar." },
        { type: "p", text: "Rather than pick one, we gave each main screen the concept that best matched its job:" },
        { type: "cards", items: [
          { kicker: "Home", title: "Big ring, nothing else", text: "One score answers “how am I today?” Everything else is a scroll away." },
          { kicker: "Nutrition", title: "One-day timeline", text: "Meals and water on one timeline, so a missed log is a gap — not a failed day." },
          { kicker: "Activity", title: "Week-first calendar", text: "See the week's strain first, then today's workout in detail below it." },
          { kicker: "Everywhere", title: "A next step with every number", text: "From “Coach chat” and “Today's one thing”: each metric comes with a plain-language suggestion." }
        ] }
      ],
      final: [
        { type: "p", text: "We built every screen in greyscale first to get the hierarchy right, then added colour only where it carries meaning." },
        { type: "gallery", size: "screens", items: [
          { src: TRACTO + "lofi-home.webp", alt: "Low-fidelity Home wireframe with a large ring, two small metrics, three quick actions and summary tiles.", caption: "Lo-fi" },
          { src: TRACTO + "hifi-home.webp", alt: "Final Home screen: recovery score 88/100, sleep and resting heart rate, quick actions, a daily summary and a recommended training window.", caption: "Hi-fi · Home" }
        ] },
        { type: "p", text: "Home. The recovery score leads; the recommendation card at the bottom turns it into an action: “Prime window: 17:30–19:00. Recommended: threshold intervals or heavy resistance work.”" },
        { type: "gallery", size: "screens", items: [
          { src: TRACTO + "lofi-nutrition.webp", alt: "Low-fidelity Nutrition wireframe with a ring, three target tiles, a hydration bar and a list of meals.", caption: "Lo-fi" },
          { src: TRACTO + "hifi-nutrition.webp", alt: "Final Nutrition screen: 1,840 of 2,400 kcal with 560 remaining, macro targets, hydration with quick-add buttons and a meal timeline.", caption: "Hi-fi · Nutrition" }
        ] },
        { type: "p", text: "Nutrition. One-tap water buttons (+250 ml, +500 ml, bottle) cut manual entry. The planned dinner shows what's left of the day's budget, so falling behind feels recoverable." },
        { type: "gallery", size: "screens", items: [
          { src: TRACTO + "lofi-activity.webp", alt: "Low-fidelity Activity wireframe with a recovery card, weekday icons, a route chart and stat tiles.", caption: "Lo-fi" },
          { src: TRACTO + "hifi-activity.webp", alt: "Final Activity screen: 22 hours until optimal readiness, a weekly strain report, an evening tempo run with route and stats.", caption: "Hi-fi · Activity" }
        ] },
        { type: "p", text: "Activity. Instead of a bare recovery percentage, it says when you'll be ready for the next hard session: “Tomorrow at 4:30 PM.”" }
      ],
      decisions: [
        { type: "cards", items: [
          { kicker: "Decision", title: "Every number comes with a next step", text: "<strong>Why.</strong> The biggest gap in the research was interpretation. A recovery score of 88 means little; “your best training window is 17:30–19:00” is something you can act on." },
          { kicker: "Decision", title: "Make partial progress visible", text: "<strong>Why.</strong> All-or-nothing thinking made people quit. Progress bars, a meal timeline with gaps and a remaining calorie budget show the day is still recoverable." },
          { kicker: "Decision", title: "Reduce typing wherever possible", text: "<strong>Why.</strong> Manual entry was the top chore. Quick-add buttons for water and quick actions on Home (log water, log meal, start workout) keep logging to one tap." },
          { kicker: "Decision", title: "Dark UI with one signal colour", text: "<strong>Why.</strong> People check these screens first thing in the morning and mid-workout. A near-black base keeps it calm; a single lime accent marks progress and the primary action, so it's obvious what to look at." }
        ] }
      ],
      system: [
        { type: "p", text: "We set up the foundations before the screens, so the three screens would stay consistent and new ones would be quick to add." },
        { type: "swatches", items: [
          { name: "Background", hex: "#0E141A" },
          { name: "Surface", hex: "#1A2026" },
          { name: "Signal lime", hex: "#C3F400" },
          { name: "Text", hex: "#EEEEEE" }
        ] },
        { type: "list", items: [
          "Type scale: a 1.25 ratio (major third), from 8 px up to 61 px.",
          "Spacing: a doubling scale — 2, 4, 8, 16, 32, 64 px.",
          "Components: metric, progress, macro card, meal card, meal thumbnail, hydration, quick log, section heading, navigation, nav item, button, badge, icon and avatar.",
          "Accessibility: we wrote guidelines for contrast, touch targets and text size alongside the system."
        ] },
        { type: "p", text: "Our first palette explored warmer colours — orange, magenta and brown. The final design settled on a dark base with a single accent." }
      ],
      evaluation: [
        { type: "p", text: "We haven't tested Tracto with users yet, and we don't want to dress up assumptions as findings. Here's what we've done instead." },
        { type: "p", text: "<strong>A review against our research.</strong> We checked the mockups against every pain point we found. The strengths: a single view of fitness, nutrition and recovery; clear hierarchy; and recovery advice with a specific “unlock time”. The gaps: some screens still show raw numbers without interpretation, and the design doesn't yet show what happens when the watch fails to sync." },
        { type: "p", text: "<strong>A usability test plan, ready to run:</strong>" },
        { type: "list", items: [
          "Moderated, task-based sessions with 8 participants across ages, fitness experience and wearable use, thinking aloud.",
          "A heuristic evaluation by three evaluators against Nielsen's 10 heuristics.",
          "The System Usability Scale after each session.",
          "Fictional data throughout, and no questions about anyone's medical history."
        ] }
      ],
      reflection: [
        { type: "p", text: "<strong>Design for missing data, not just perfect data.</strong> Real tracking is patchy — a flat watch, a skipped meal log. The next version needs clear states for “no data”, “estimated” and “out of sync”, because that's exactly when people lose trust." },
        { type: "p", text: "<strong>People don't need more charts.</strong> The interviews made it clear that the value is in explaining what the numbers mean, not in showing more of them. That idea shaped every screen." },
        { type: "p", text: "<strong>Next:</strong> run the usability study, then redesign around what breaks." }
      ]
    }
  },

  /* ------------------------------------------------------------------------
     PROGRESS APP — content mirrors the "Progress App case study" artifact
     (claude.ai/code/artifact/6b51e48c-8e22-43b9-9548-13958a4ea1f4).
     Screens exported from Figma "Progress App · Design System v1".
     ------------------------------------------------------------------------ */
  {
    id: "parent-teacher-app",
    title: "Progress App",
    headline: "Progress App: one clear monthly card for parents, a few taps for teachers",
    summary:
      "A parent–teacher progress app for Indian primary schools: one calm monthly summary of how a child is doing, in the parent's language, and a simple way to reply. Teachers with 40 children can fill it in within minutes.",
    category: "EdTech",
    tags: ["Mobile app", "User research", "Design system"],
    skills: ["User research", "Interviews", "User flows", "UI design", "Design system"],
    date: "2026-12",
    year: "2026",
    featured: true,
    thumbnail: PTA + "cover.webp",
    thumbnailPosition: "50% 20%",
    thumbnailAlt: "Three Progress App screens: a parent's weekly home check, a child's progress card with skill ratings, and a teacher rating a child.",
    context: "IIT Roorkee · UI/UX programme project",
    highlights: [
      { value: "2", label: "parent interviews, built around real messages" },
      { value: "v1 → v3", label: "three design rounds, from three features to one loop" }
    ],
    story: {
      problem: "School updates get lost in busy group chats, only go one way, and often aren't in the parent's language.",
      user: "Parents of children in classes 1 to 5 in Indian schools, and their teachers.",
      solution: "One calm monthly progress card in the parent's language, with a simple way to reply. Teachers fill it in within minutes.",
      outcome: "Prototype ready to test: 5 core screens and a v1 design system."
    },
    cover: PTA + "cover.webp",
    coverAlt: "Three screens of the Progress App: the weekly home check, a parent's progress card, and a teacher rating a child in a few taps.",
    note: "Project initiated in the IIT Roorkee UI/UX programme. Concept and prototype, not yet tested with users — this case study says so where it matters.",
    meta: {
      role: "UX designer: interviews, flows, UI, design system",
      timeline: "Nov – Dec 2026",
      platform: "Mobile app, parent and teacher views",
      team: "Solo",
      tools: "Figma, FigJam, Google Sheets"
    },
    // links: [ { label: "View prototype", href: "https://..." } ],
    sectionOrder: ["overview", "problem", "research", "learned", "direction", "rounds", "loop", "decisions", "system", "reflection", "next"],
    sectionTitles: {
      overview: "At a glance",
      problem: "The problem",
      research: "Research",
      learned: "What I learned",
      direction: "Defining the direction",
      rounds: "Three rounds of design",
      loop: "The parent–teacher loop",
      decisions: "Key design decisions",
      system: "Design system",
      reflection: "Reflection",
      next: "What's next"
    },
    sections: {
      overview: [
        { type: "lead", text: "School updates a parent can <em>act on</em>, not scroll past." },
        { type: "p", text: "Parents of young children in Indian schools hear about school through busy WhatsApp groups and apps that only talk one way. I designed a progress app that gives each parent one calm summary of how their child is doing, in their own language, and a simple way to reply. Teachers with 40 children can fill it in within minutes." },
        { type: "cards", items: [
          { kicker: "01 Problem", title: "Updates arrive as a flood", text: "Notices, homework and assessments get lost in group chats. Parents can't reply, and some can't read the language." },
          { kicker: "02 What I did", title: "Interviewed parents, designed 3 rounds", text: "Turned three separate features into one parent–teacher loop that runs on a fixed monthly rhythm." },
          { kicker: "03 Result", title: "5 core screens and a design system", text: "A test-ready prototype for parents and teachers, built on a v1 design system made for low-literacy and multilingual reading." }
        ] }
      ],
      problem: [
        { type: "lead", text: "Parents get more messages than ever, and still miss what matters." },
        { type: "p", text: "In many Indian primary schools, a parent hears about school through a class WhatsApp group, a school app, and a monthly parent–teacher meeting. None of them answers the simple question every parent has: <em>how is my child doing, and what can I do about it?</em>" },
        { type: "cards", items: [
          { kicker: "01", title: "Too many messages", text: "Several subject teachers post at once. An assessment posted a week ago is buried under today's homework." },
          { kicker: "02", title: "Only one way", text: "Teachers post and parents follow. A call back can take a while, and texting a teacher can feel rude." },
          { kicker: "03", title: "Not in my language", text: "Updates come in English. Parents who read Hindi or Tamil more easily ask other parents what a message means." }
        ] }
      ],
      research: [
        { type: "lead", text: "I asked parents to show me their last school message." },
        { type: "p", text: "I ran 30-minute semi-structured interviews with parents of children in classes 1 to 5. A short screener kept only parents who had sent or received a progress message in the past month. The core of each session was recent stories: parents scrolled through their own WhatsApp and school app while we talked, so I saw real messages instead of opinions about them." },
        { type: "p", text: "<strong>Interview flow:</strong> screener → warm-up (who tracks school at home) → recent stories → frustrations and workarounds → wrap-up." },
        { type: "cards", items: [
          { kicker: "Child in class 4 · English, Hindi, Tamil", title: "Parent A", text: "Uses a WhatsApp group and a school app with daily notes.<br>Missed an assessment posted a week earlier and had to rush it.<br>Asks other parents when a message is unclear." },
          { kicker: "Child in class 2 · English, Hindi", title: "Parent B", text: "Uses WhatsApp, calls, and a monthly in-person meeting.<br>Missed a day-off notice shared only on WhatsApp.<br>Finds the language the hardest part, and gets reminders late at night." }
        ] },
        { type: "p", text: "Names are withheld to protect participants and their children." }
      ],
      learned: [
        { type: "lead", text: "The problem isn't too little information. It's no summary and no reply." },
        { type: "quotes", items: [
          { text: "We have one way of communication. They just post and we do it. We need something responsive.", who: "Parent A, child in class 4" }
        ] },
        { type: "cards", items: [
          { kicker: "1", title: "A stream is not a status", text: "Parents scroll a feed of tasks but never get a picture of how their child is doing. Important items sink under daily ones.<br><em>Both parents had missed something important: an assessment, a holiday notice.</em>" },
          { kicker: "2", title: "Parents want to answer, not just read", text: "The only ways to reply are a phone call that may not be returned, or a text that feels too informal for a teacher.<br><em>“Need something responsive.” A teacher's call back took about 20 minutes.</em>" },
          { kicker: "3", title: "Language is a barrier, not a setting", text: "Parents who are more at ease in Hindi or Tamil depend on other parents to explain messages and meetings.<br><em>Called “the most annoying part” of keeping up with school.</em>" },
          { kicker: "4", title: "Timing matters as much as content", text: "Messages land late at night or with no warning. Nobody knows when the next update will come, so everyone checks all the time.<br><em>Late-night reminders; notices posted only on one channel.</em>" }
        ] }
      ],
      direction: [
        { type: "lead", text: "Design for two people with very little time." },
        { type: "p", text: "Every screen had to work for two users at once. If teachers find it slow, they won't fill it in, and parents get nothing." },
        { type: "cards", items: [
          { kicker: "Parent", title: "Reads slowly, or in a second language", text: "Needs one summary per month, in their language, with something specific to do at home, and a polite way to ask a teacher for help." },
          { kicker: "Teacher", title: "40 children, little time", text: "Needs to rate a child in a few taps, see what parents did at home, and never write the same note 40 times." }
        ] },
        { type: "callout", title: "How might we", text: "How might we give every parent a clear picture of their child's progress, and a way to respond, without adding work for teachers?" },
        { type: "cards", items: [
          { kicker: "Principle", title: "Readable first", text: "Body text never goes below 15px; anything a parent must understand uses 17px." },
          { kicker: "Principle", title: "Never colour alone", text: "Every status is an icon, a word and a colour, so it reads without colour vision or strong reading skills." },
          { kicker: "Principle", title: "Big, calm targets", text: "Everything tappable is 44 to 48px tall, with space between choices." },
          { kicker: "Principle", title: "The parent's language", text: "One type family covers Latin and Devanagari, so Hindi sits beside English without looking pasted in." }
        ] }
      ],
      rounds: [
        { type: "lead", text: "From three features to one loop to one rhythm." },
        { type: "p", text: "Each round started by asking what the previous one left a parent unable to do." },
        { type: "cards", items: [
          { kicker: "v1 · Three features", title: "A progress card, a home check and a rating screen", text: "Parents got a monthly card with a simple rating per subject. Teachers rated in three taps. It was clear, but each screen stood alone: a parent could see “Needs help” in maths and had nowhere to go next." },
          { kicker: "v2 · One loop", title: "What the parent does at home feeds the teacher's next rating", text: "I connected the screens. Ratings now show change since last month. The teacher's home task comes back to the parent as “Did you try it?”, and the teacher sees those answers before rating. A Needs-help subject suggests the right teacher to meet." },
          { kicker: "v3 · One rhythm", title: "Everyone knows when the next step happens", text: "Deadlines and dates on every screen, a softer “Needs attention” tag, and a new teacher screen that turns a meeting into one activity in the parent's next home check. This closes the loop." }
        ] },
        { type: "h3", text: "v1 · Three separate features" },
        { type: "gallery", size: "screens", items: [
          { src: PTA + "v1-progress-card.webp", alt: "Version 1 parent progress card: November ratings for five subjects, a teacher's note, a home task, and Book slot and Seen buttons.", caption: "Parent · Progress card" },
          { src: PTA + "v1-home-check.webp", alt: "Version 1 weekly home check: three questions about what the child practised, how it went, and a note for teachers.", caption: "Parent · Weekly home check" },
          { src: PTA + "v1-teacher-rate.webp", alt: "Version 1 teacher rating screen: Good, Improving or Needs help for each subject, preset notes and a home task.", caption: "Teacher · Rate a child" }
        ] },
        { type: "p", text: "v1 — three separate features. Each screen worked, but they didn't talk to each other." },
        { type: "h3", text: "v2 · One parent–teacher loop" },
        { type: "image", src: PTA + "v2-loop.webp", alt: "Version 2 loop: parent shares, teacher reviews, teacher assesses, parent acts, then back to the parent.", caption: "The four-step loop that connects the v2 screens." },
        { type: "gallery", size: "screens", items: [
          { src: PTA + "v2-progress-card.webp", alt: "Version 2 progress card: change since October for each subject, a teacher's note, and Meet a teacher and I've read this buttons.", caption: "Parent · Progress card" },
          { src: PTA + "v2-meet-teacher.webp", alt: "Version 2 Meet a teacher sheet: Mr. Verma for Maths suggested, at school or phone call, and time slots.", caption: "Parent · Meet a teacher" },
          { src: PTA + "v2-home-check.webp", alt: "Version 2 weekly home check: the teacher's task with Did you try it, followed by three quick questions.", caption: "Parent · Weekly home check" },
          { src: PTA + "v2-teacher-rate.webp", alt: "Version 2 teacher rating screen: what the parent shared from home this month above the subject ratings.", caption: "Teacher · Rate a child" }
        ] },
        { type: "p", text: "v2 — one parent–teacher loop. The home check feeds the rating, and the rating suggests who to meet." }
      ],
      loop: [
        { type: "lead", text: "Five steps, one shared calendar." },
        { type: "p", text: "A fixed rhythm answers “when will I hear?” before anyone asks, and keeps messages out of late evenings." },
        { type: "cards", items: [
          { kicker: "1 · Home check", title: "Parent shares", text: "Weekly home check, about a minute. “Did you try it?” for each task." },
          { kicker: "2 · Rate a child", title: "Teacher reviews", text: "“From home this month” sits beside last month's ratings." },
          { kicker: "3 · Rate a child", title: "Teacher assesses", text: "Ratings, a note, and next month's home task." },
          { kicker: "4 · Progress card · Meet a teacher", title: "Parent acts", text: "Sees the change since last month, and meets the right teacher." },
          { kicker: "5 · After the meeting", title: "Teacher follows up", text: "Records what was agreed and sends one activity home." }
        ] },
        { type: "p", text: "↺ Step 5 feeds step 1: the agreed activity arrives as a “New” task in the next home check." },
        { type: "stats", items: [
          { value: "Sunday", label: "every week: home check due" },
          { value: "30th", label: "teacher cards due" },
          { value: "1st", label: "parents get their card" },
          { value: "Fri 2–3 pm", label: "teacher meetings" }
        ] }
      ],
      decisions: [
        { type: "lead", text: "What I chose, and what I said no to." },
        { type: "h3", text: "Decision 1 · A monthly card, not another feed" },
        { type: "p", text: "The parent's home screen is one card: a single-line summary, a rating per subject with the change since last month, the teacher's note, and one thing to do at home." },
        { type: "p", text: "<strong>Why.</strong> Both parents missed things because updates arrived as a stream. A card that replaces the previous one can't be buried." },
        { type: "p", text: "<strong>What I rejected.</strong> A chat or timeline. It is familiar from WhatsApp, but it would recreate the same flood." },
        { type: "gallery", size: "screens", items: [
          { src: PTA + "progress-card.webp", alt: "Parent progress card: Aarav's progress from Ms. Rao, a summary that he is better than October in 2 skills and maths needs attention, ratings per subject, a teacher's note, a home task, and buttons to meet a teacher or mark as read.", caption: "Progress card — final. “Better than October in 2 skills” is the first thing a parent reads." }
        ] },
        { type: "h3", text: "Decision 2 · Three words instead of marks" },
        { type: "p", text: "Every subject is Good, Improving or Needs help. Each has its own icon, word and colour, plus a line saying whether it went up or down." },
        { type: "p", text: "<strong>Why.</strong> Parents asked “is my child OK?”, not “what was the score?”. Three options also let a teacher rate a whole class in one sitting." },
        { type: "p", text: "<strong>What I rejected.</strong> Marks or percentages. More precise, but slower to rate and harder to read in a second language." },
        { type: "gallery", size: "screens", items: [
          { src: PTA + "teacher-rate.webp", alt: "Teacher rating screen for Class 2B, 12 of 40 rated, with what the parent shared from home this month, a three-option rating per subject, tap-to-add notes, and next week's home task.", caption: "Rate a child — final. What the parent did at home sits above the ratings, so the teacher sees it before deciding." }
        ] },
        { type: "h3", text: "Decision 3 · Replies with structure, not open chat" },
        { type: "p", text: "Parents respond in three ways: “I've read this”, a one-minute weekly home check, and “Meet a teacher” with real free slots. The teacher for a Needs-help subject is suggested first." },
        { type: "p", text: "<strong>Why.</strong> Parents wanted a response; teachers can't answer 40 chats in the evening. Structured replies give parents a voice and teachers something they can act on." },
        { type: "p", text: "<strong>What I changed in v3.</strong> The suggestion tag was red in v2 and read as a warning about the teacher. It is now teal and says “Needs attention”." },
        { type: "p", text: "<strong>What I rejected.</strong> Free messaging, which brings back late-night messages and pressure to reply." },
        { type: "gallery", size: "screens", items: [
          { src: PTA + "meet-teacher.webp", alt: "Meet a teacher sheet: the maths teacher is suggested and tagged needs attention, with options to meet at school or by phone, free time slots, and an optional note about what to discuss.", caption: "Meet a teacher — final. An optional note lets the teacher prepare." }
        ] },
        { type: "h3", text: "Decision 4 · Listen, and switch language, on every screen" },
        { type: "p", text: "A Listen button reads the card aloud, and the language switch sits at the top of every parent screen. The type family covers Devanagari, so the layout holds in Hindi." },
        { type: "p", text: "<strong>Why.</strong> Language was the most annoying part of keeping up for one parent. Listening also helps parents who read slowly in any language." },
        { type: "p", text: "<strong>What I rejected.</strong> Translation hidden in settings. A parent who struggles with English may never find it." },
        { type: "gallery", size: "screens", items: [
          { src: PTA + "home-check.webp", alt: "Weekly home check with a due date, the teacher's task with Did you try it options, a new task from the maths meeting, what the child practised, how practice went with face icons, and an optional note.", caption: "Weekly home check — final. Five quick questions, about a minute, with a clear deadline." }
        ] },
        { type: "h3", text: "Decision 5 · A meeting ends with one thing to do" },
        { type: "p", text: "After meeting a parent, the teacher picks one activity and how long it runs. It arrives in the parent's next home check as a “New” task, and the teacher sees whether they tried it." },
        { type: "p", text: "<strong>Why.</strong> Without this, advice from a meeting is forgotten by the next week. This is the step that turns three features into a loop." },
        { type: "p", text: "<strong>What I rejected.</strong> Free-text meeting minutes. Useful for the record, but a parent can't act on a paragraph." },
        { type: "gallery", size: "screens", items: [
          { src: PTA + "after-meeting.webp", alt: "Teacher meeting notes: the parent's question about mixing up 6 and 9, what was agreed, a choice of activities to add to the home check, and a duration.", caption: "After the meeting — new in v3. One tap sends an activity into the parent's home check." }
        ] },
        { type: "callout", title: "Assumption to test", text: "Three ratings give parents enough detail. Some parents may want to know <em>why</em> a subject needs help, which could need a short reason per rating." }
      ],
      system: [
        { type: "lead", text: "Calm colour, generous type." },
        { type: "p", text: "I built the foundations before the screens so parent and teacher views would feel like one product. Deep teal is the brand: calm and trustworthy. Marigold is a small warm accent and is never used for a status." },
        { type: "swatches", items: [
          { name: "Brand", hex: "#0F766E" },
          { name: "Brand pressed", hex: "#0B5A53" },
          { name: "Brand subtle", hex: "#EEFAF7" },
          { name: "Accent", hex: "#FBBF24" },
          { name: "Text primary", hex: "#1C1917" },
          { name: "Page", hex: "#F7F7F5" }
        ] },
        { type: "swatches", items: [
          { name: "✓ Good", hex: "#166534" },
          { name: "↗ Improving", hex: "#92400E" },
          { name: "! Needs help", hex: "#991B1B" }
        ] },
        { type: "p", text: "Status colours differ in lightness as well as hue, and always come with an icon and a word." },
        { type: "list", items: [
          "<strong>Display</strong> · Bold 28/36 — November progress",
          "<strong>H2</strong> · SemiBold 18/26 — What did Aarav practise this week?",
          "<strong>Body large</strong> · 17/26 — Reads short stories on his own. हिंदी में सुनें",
          "<strong>Label</strong> · SemiBold 15/20 — Save and next child"
        ] },
        { type: "cards", items: [
          { kicker: "Spacing", text: "4px base. 16 inside cards, 24 between sections, 8 between related items." },
          { kicker: "Shape", text: "Radius 8, 12 and 16. Chips and badges are fully rounded so the app feels friendly." },
          { kicker: "Icons", text: "Outline icons on a 24px grid with a 2px stroke, recoloured through one variable." }
        ] }
      ],
      reflection: [
        { type: "lead", text: "What this project taught me." },
        { type: "p", text: "<strong>Screens aren't the product; the loop is.</strong> v1 looked finished. Only when I asked “what does the parent do next?” did I see that each screen was a dead end." },
        { type: "p", text: "<strong>A colour can say the wrong thing.</strong> Red on a “Suggested” teacher read as a warning about the teacher. Words and colours need checking together." },
        { type: "p", text: "<strong>The second user decides if it works.</strong> If rating 40 children feels slow, teachers skip it and parents get nothing. I designed the teacher screen as carefully as the parent's." },
        { type: "p", text: "<strong>Two interviews is a start, not proof.</strong> The patterns were strong, but I only spoke to parents. Teachers' needs are based on assumptions I still need to check." }
      ],
      next: [
        { type: "lead", text: "Test it with parents and teachers." },
        { type: "p", text: "Next I'll run moderated sessions with the prototype: parents reading the card in English and in Hindi, and teachers rating a full class. These are the signals I'd use to judge whether it works." },
        { type: "cards", items: [
          { kicker: "Signal", title: "Understands the card", text: "A parent can say how their child is doing, and what to do at home, after one read." },
          { kicker: "Signal", title: "Fast for teachers", text: "Time to rate one child, and to finish a class of 40, compared with how they report today." },
          { kicker: "Signal", title: "Loop completion", text: "Share of home checks sent by Sunday, and of Needs-help subjects that lead to a meeting." },
          { kicker: "Signal", title: "Fewer missed items", text: "Parents who miss a notice or assessment in a month, before and after." }
        ] }
      ]
    }
  },

  /* ------------------------------------------------------------------------
     CAREPLUS — content comes only from Apsana's Behance case study
     https://www.behance.net/gallery/259135223/CarePlus (15 boards).
     Her decisions (2026-12-14): solo project, "CarePlus" everywhere, only
     numbers from the detail boards, no participant names, no prototype link.
     Screens were cut from the full-size boards.
     ------------------------------------------------------------------------ */
  {
    id: "careplus",
    title: "CarePlus",
    headline: "CarePlus: the right doctor, fast — even in an emergency",
    summary:
      "A healthcare app for people in busy Indian cities: describe how you feel to find the right doctor, see which doctors people you know have visited, and get priority help in three steps when it's an emergency.",
    category: "Healthcare",
    tags: ["Mobile app", "User research", "Usability testing"],
    skills: ["User research", "Survey", "Competitive analysis", "Persona", "User flows", "Wireframing", "UI design", "Usability testing"],
    date: "2026-11",
    year: "2026",
    featured: true,
    thumbnail: CP + "cover.webp",
    thumbnailPosition: "50% 50%",
    thumbnailAlt: "Three CarePlus screens: the emergency request form, the home screen with doctor categories, and AI recommendations for an ENT doctor.",
    context: "Personal project",
    highlights: [
      { value: "8", label: "in-depth interviews, plus 20 survey responses" },
      { value: "100%", label: "task completion in a 3-person usability test" }
    ],
    story: {
      problem: "Finding the right doctor is slow, uncertain and hard to trust, especially in an emergency.",
      user: "Patients and their families in busy Indian cities.",
      solution: "AI search in plain language, endorsements from people you know, and a 3-step emergency SOS.",
      outcome: "Tested with 3 people: 100% task completion."
    },
    cover: CP + "cover.webp",
    coverAlt: "Three CarePlus screens: an emergency form asking only for essential details, the home screen with a search bar that says “Search or describe how you feel”, and AI recommendations listing ENT doctors near the user.",
    note: "Personal project. I tested it with 3 people, a small first round, and this case study says so where it matters.",
    meta: {
      role: "Product designer: research, synthesis, flows, UI and usability testing",
      timeline: "8 weeks, 2026",
      platform: "Mobile app for patients and their families",
      team: "Solo",
      tools: "Figma, FigJam, Figma Make"
    },
    sectionOrder: ["overview", "problem", "research", "learned", "competitors", "persona", "define", "flows", "wireframes", "final", "testing", "changes", "reflection"],
    sectionTitles: {
      overview: "At a glance",
      problem: "The problem",
      research: "Research",
      learned: "What I learned",
      competitors: "What other apps do",
      persona: "Who I designed for",
      define: "From observations to two solutions",
      flows: "Three core flows",
      wireframes: "Wireframes",
      final: "Final design",
      testing: "Usability testing",
      changes: "Changes after testing",
      reflection: "Reflection"
    },
    sections: {
      overview: [
        { type: "lead", text: "Finding the right doctor is harder than booking one." },
        { type: "p", text: "CarePlus is for people who face difficulty getting healthcare, especially in metropolitan cities. It helps patients and their families find the right doctor, trust that choice, and get help quickly when it's an emergency." },
        { type: "cards", items: [
          { kicker: "01 Problem", title: "Slow, uncertain and hard to trust", text: "People don't know if a doctor is available in an emergency, doubt online reviews, and struggle to find the right specialist." },
          { kicker: "02 What I did", title: "Interviews, survey, competitors, double diamond", text: "8 interviews, 20 survey responses and a review of 4 healthcare apps, then flows, wireframes and a high-fidelity design." },
          { kicker: "03 Result", title: "Three core flows, tested with 3 people", text: "AI search in plain language, peer endorsements and a 3-step emergency SOS. All 3 test participants completed their tasks." }
        ] }
      ],
      problem: [
        { type: "lead", text: "When people need a doctor, the apps aren't where they go." },
        { type: "p", text: "Healthcare apps like Practo, Apollo 24/7, Tata 1mg and MediBuddy are built around transactions and pharmacy sales. Their 5-star ratings aren't trusted, and nothing gets priority when it's urgent. So people ask friends, call the hospital, or wait." },
        { type: "cards", items: [
          { kicker: "01", title: "Emergency situations", text: "In an emergency, people don't know if the doctor is available, which makes the situation hard to handle. They don't want to browse categories; they want help now." },
          { kicker: "02", title: "Lack of trust in doctors", text: "People ask friends and family for a recommendation because they suspect online reviews might be fake." },
          { kicker: "03", title: "Finding the right doctor", text: "It's hard to find a verified specialist whose timings, distance and free slots all fit, so people don't end up with the most appropriate doctor." }
        ] }
      ],
      research: [
        { type: "lead", text: "I talked to patients and their families, then checked the patterns with a survey." },
        { type: "p", text: "I ran semi-structured, one-on-one interviews with patients and their family members, and a short survey to see which problems were most common. I wrote up the interviews in a report and summarised the research in a 7-slide deck." },
        { type: "stats", items: [
          { value: "8", label: "in-depth interviews" },
          { value: "20", label: "survey responses" },
          { value: "4", label: "healthcare apps compared" },
          { value: "2", label: "patient groups" }
        ] },
        { type: "quotes", items: [
          { text: "People usually ask relatives, neighbours, acquaintances or search Google before choosing a doctor. One participant said it took 1–2 days to find the right doctor, while another consulted 2–3 doctors before settling on one.", who: "Participants, 27 and 50, software developer and businessman" },
          { text: "Family, friends and previous doctors strongly influence the choice. Some participants continue with the same doctor once they find someone they trust.", who: "Participant, 27, businesswoman" },
          { text: "People call the hospital, use old prescriptions for phone numbers, visit the hospital, or even send family members to check whether the doctor is there.", who: "Participant, 49, home-maker" },
          { text: "People prefer appointments because they reduce waiting, but they still arrive early and wait. In one case, a patient waited from 10 AM to 4 PM before learning about appointment booking.", who: "Participant, 27, software developer" }
        ] },
        { type: "list", items: [
          "Some doctors don't accept reports from other hospitals or labs, so patients repeat tests, and a far-away lab can mean another hospital visit.",
          "Healthcare is more than the visit: people mentioned forgetting medicines, needing reminders, finding nearby labs and medical stores, and insurance paperwork."
        ] },
        { type: "p", text: "19 of the 20 people who took the survey answered the questions below, so the percentages are out of 19." },
        { type: "bars", question: "When you need a doctor, how do you usually find one?", items: [
          { label: "Family/friends recommendation", value: 47.4 },
          { label: "Nearby clinic/hospital", value: 26.3 },
          { label: "I always visit the same doctor", value: 15.8 },
          { label: "Google search", value: 5.3 },
          { label: "Healthcare apps (Practo, Apollo, etc.)", value: 5.3 }
        ], note: "Only 5.3% use a healthcare app to find a doctor." },
        { type: "bars", question: "Which one problem frustrates you the most?", items: [
          { label: "Long waiting time", value: 68.4 },
          { label: "Finding the right doctor", value: 15.8 },
          { label: "Getting an appointment", value: 5.3 },
          { label: "Finding medicines/lab nearby", value: 5.3 }
        ] },
        { type: "p", text: "Finding the right doctor was also the most time-consuming part of a visit (36.8%), ahead of waiting at the clinic (31.6%). And 57.9% said they would definitely use one app that lets them find doctors, book appointments, and find nearby labs and medical stores; another 26.3% said probably." }
      ],
      learned: [
        { type: "lead", text: "People trust people, not ratings, and urgent care has no fast path." },
        { type: "cards", items: [
          { kicker: "1", title: "Recommendations beat reviews", text: "Nearly half find a doctor through family and friends. Apps and Google are barely used, because ratings feel fake." },
          { kicker: "2", title: "Finding the doctor is the slow part", text: "It took one participant 1–2 days; another saw 2–3 doctors before settling on one." },
          { kicker: "3", title: "No one knows if the doctor is there", text: "People phone the hospital or send a family member to check. In an emergency, that uncertainty is the hardest part." },
          { kicker: "4", title: "Waiting is the biggest frustration", text: "Even with an appointment, people arrive early and wait, once for six hours." }
        ] },
        { type: "p", text: "From this I listed what CarePlus needed: a way to find the right doctor by describing the problem in plain language, rather than digging through categories, and a live view of a doctor's availability and queue." }
      ],
      competitors: [
        { type: "lead", text: "To beat the market, I first needed to meet it." },
        { type: "p", text: "I benchmarked four apps (Practo, Tata 1mg, Apollo 24/7 and MediBuddy) on five capabilities. I also counted one indirect competitor: family and friends, the place most people actually go." },
        { type: "cards", items: [
          { kicker: "Gap 01", title: "Trust in doctors", text: "Apps rely on anonymous reviews and generic star scores; none use the user's own network. CarePlus shows how many of your contacts have visited a doctor." },
          { kicker: "Gap 02", title: "Emergency situations", text: "Emergency help is buried in menus, limited to non-emergencies or a hotline banner. CarePlus keeps a 3-step SOS one tap away." },
          { kicker: "Gap 03", title: "AI support", text: "Search means rigid drop-downs, manual search or a basic symptom checker. In CarePlus you describe the problem in your own words and get the most appropriate doctors, with filters." }
        ] },
        { type: "p", text: "Two more capabilities stayed on the list for the future: live queue status for zero-wait appointments, and fully upfront fees with no hidden booking charges." }
      ],
      persona: [
        { type: "p", text: "The research pointed to two groups: working professionals and caretakers (29–48), who book for themselves and their family, and mature adults (49–65+) managing ongoing conditions like cardiac, orthopaedic or diabetic care. I turned the first group's behaviour into a persona." },
        { type: "persona", name: "Active Ranveer", tagline: "The time-constrained tech professional", facts: [
          { label: "Age", value: "35" },
          { label: "Work", value: "Software developer" },
          { label: "Location", value: "Jaipur" },
          { label: "Sees a doctor", value: "About once in 3 months" }
        ], bio: "Ranveer is health-conscious, but his desk job comes first, so he only books a doctor when something actually hurts. He doesn't want unpredictable hospital waits. When something goes wrong, he relies on friends and people he trusts over anonymous ratings.", groups: [
          { title: "Goals", items: ["Reach the right specialist as early as possible", "Keep all his medical records in one place", "Know his queue position so he can arrive on time"] },
          { title: "Needs", items: ["One place for appointments, prescriptions and lab tests", "Real-time availability of doctors", "The right doctor on the first attempt"] },
          { title: "Pain points", items: ["Long waits and chaotic hospital desks", "Struggles to find the right doctor", "Forgets prescribed medicines during busy sprints"] },
          { title: "Influences", items: ["Close friends and relatives", "Google, to cross-check a hospital's standing", "His corporate health insurance"] }
        ] }
      ],
      define: [
        { type: "lead", text: "I used the double diamond to go wide, then narrow, twice." },
        { type: "p", text: "<strong>The problem diamond.</strong> I gathered 28 notes from the interviews on an affinity board: people rely on doctors they already know, doctors are sometimes unavailable even after booking, every doctor asks for new tests, and nobody knows if a doctor is free in an emergency. I narrowed these to one question: how might we make the process fast for emergency cases?" },
        { type: "p", text: "<strong>The solution diamond.</strong> I explored 14 ideas, including a Slack-style status for doctors, a panic bell in the app, a Snapchat-style live map of the nearest doctor, and an AI router that sends patients to the right specialist. I narrowed them to two:" },
        { type: "cards", items: [
          { kicker: "Solution 01", title: "Emergency help with priority", text: "An emergency entry that tells people which doctor is nearest and available, so treatment starts faster." },
          { kicker: "Solution 02", title: "Real-time doctor availability", text: "Show on the app whether a doctor is actually available, so people stop calling around and wait less." }
        ] },
        { type: "p", text: "Alongside these, I mind-mapped and sketched Crazy 8s. The winning idea was an instant 3-step SOS instead of a deep menu, because in an emergency people don't have time to navigate the app." }
      ],
      flows: [
        { type: "flows", items: [
          { name: "A · Rapid doctor discovery", steps: [
            { title: "Smart search", text: "Describe the problem in plain language." },
            { title: "Results", text: "A list of doctors, with drop-downs to adjust what you need." },
            { title: "Selection", text: "Tags like “Recommended” make choosing easy." },
            { title: "Book", text: "Pick a slot and book the appointment." }
          ] },
          { name: "B · Trust in doctors", steps: [
            { title: "Categories", text: "Pick the right category." },
            { title: "List of doctors", text: "See the doctors in that category." },
            { title: "Social recommendations", text: "See how many of your contacts went to each doctor." },
            { title: "Book", text: "Pick a slot and book the appointment." }
          ] },
          { name: "C · Emergency care", steps: [
            { title: "Discovery", text: "Two entry points: the bottom navigation bar, and while booking an appointment." },
            { title: "Basic details", text: "Enter just enough for the team to decide the priority." },
            { title: "Priority help", text: "The request is prioritised and relevant doctors are listed." },
            { title: "Book", text: "Pick a slot and book the appointment." }
          ] }
        ] }
      ],
      wireframes: [
        { type: "p", text: "I sketched lo-fi wireframes to solve the three problems (emergencies, trust and finding the right doctor) and test navigation before any visual design." },
        { type: "gallery", size: "screens", items: [
          { src: CP + "wf-1.webp", alt: "Wireframe of a doctor list where a highlighted card says 3 people in your contacts visited the same doctor, with a link to sync contacts.", caption: "Trust in doctors: recommendations from people you know" },
          { src: CP + "wf-2.webp", alt: "Wireframe of a search feed: a typed request for an ENT doctor under ₹800, filter chips, and a doctor card with physical or video consult options.", caption: "Easy discovery: describe the problem, then adjust" },
          { src: CP + "wf-3.webp", alt: "Wireframe of an emergency form: name, age, gender, a box to describe the problem, appointment type and a submit button, with Emergency highlighted in the bottom bar.", caption: "Priority emergency care: one easy entry" },
          { src: CP + "wf-4.webp", alt: "Wireframe of a payment screen: request approved, ₹500 to pay, options to use insurance, government benefits or offers, and pay later at the hospital.", caption: "Benefits: insurance or government schemes when paying" }
        ] }
      ],
      final: [
        { type: "lead", text: "Turning the ideas into an interface people can use." },
        { type: "h3", text: "Home screen" },
        { type: "gallery", size: "screens", items: [
          { src: CP + "home.webp", alt: "CarePlus home: location HSR Layout, Bangalore, a search bar reading Search or describe how you feel, shortcuts for doctor consultation, lab reports, medical stores and government schemes, specialist categories, and a recommended dentist at ₹500 per consultation.", caption: "Home: browse or just describe how you feel" }
        ] },
        { type: "cards", items: [
          { kicker: "01", title: "Category-based navigation", text: "Familiar icons and quick consultation cards take patients to a specialist list in one tap." },
          { kicker: "02", title: "Natural language search", text: "The search bar says “describe how you feel”, so people can ask in their own words." },
          { kicker: "03", title: "Emergency care", text: "A high-visibility Emergency button sits in the bottom bar, within easy reach of the thumb." },
          { kicker: "04", title: "Upfront pricing", text: "The ₹500 consultation fee is shown before booking, so there are no surprises at checkout." }
        ] },
        { type: "h3", text: "Flow 01 · Finding the right doctor with AI" },
        { type: "p", text: "Instead of remembering medical terms, people type what they need, like an ENT doctor nearby, under ₹800, available today. CarePlus shows the most suitable doctors, with drop-down filters to fine-tune." },
        { type: "gallery", size: "screens", items: [
          { src: CP + "ai-1.webp", alt: "Home screen with the search bar highlighted.", caption: "Entry point: type in your own words" },
          { src: CP + "ai-2.webp", alt: "Search open with the request: I need an ENT doctor near me, preferably under ₹800, available today, and an Ask AI button.", caption: "Ask AI: symptom, budget and location at once" },
          { src: CP + "ai-3.webp", alt: "AI recommendations: found 3 doctors near HSR Layout, Bangalore, with filters for ENT, ₹300–₹800 and within 2 km, and two ENT specialists at ₹500.", caption: "Results with filters to adjust" }
        ] },
        { type: "h3", text: "Flow 02 · Emergency care in three steps" },
        { type: "p", text: "If a patient says it's an emergency, a quick check gives them priority help." },
        { type: "gallery", size: "screens", items: [
          { src: CP + "sos-1.webp", alt: "Home screen with the Emergency button in the bottom bar highlighted.", caption: "Step 1: tap Emergency" },
          { src: CP + "sos-2.webp", alt: "Emergency form asking for patient name, age, gender, what happened and go to clinic or online, with a red Submit request button.", caption: "Step 2: essential details only" },
          { src: CP + "sos-3.webp", alt: "Loading screen: Finding the best specialist for you. Your request is being handled as a priority.", caption: "The team checks whether it's urgent" },
          { src: CP + "sos-4.webp", alt: "Priority request active banner above a list of emergency medicine doctors who are available now.", caption: "Step 3: matched as a priority request" }
        ] },
        { type: "p", text: "There's a second way in. While booking a normal appointment, people can switch on “Need immediate attention” to ask for an emergency slot. They're notified if the doctor approves it, and the team gives them a time." },
        { type: "gallery", size: "screens", items: [
          { src: CP + "sos-slot.webp", alt: "Appointment booking with an ENT specialist: date and standard slots, and an Emergency slots toggle labelled Need immediate attention.", caption: "Emergency slot toggle in standard booking" }
        ] },
        { type: "h3", text: "Flow 03 · Trust from people you know" },
        { type: "p", text: "People trust friends more than Google reviews, so I built on that. Each doctor shows how many patients they've treated, and if people sync their contacts, CarePlus shows how many people they know have visited that doctor." },
        { type: "gallery", size: "screens", items: [
          { src: CP + "trust.webp", alt: "Doctor card for an emergency medicine doctor showing treated 1261 patients, available now, ₹500 per consultation, and 3+ friends visited this doctor.", caption: "Patients treated, and friends who visited" }
        ] }
      ],
      testing: [
        { type: "lead", text: "Three people, four questions." },
        { type: "p", text: "On 5 September 2026 I ran a task-based usability study with three people: a businessman, a home-maker and a chartered accountant. I used moderated and unmoderated task scenarios and watched how they moved through the app. The two key tasks were the emergency SOS and AI search." },
        { type: "cards", items: [
          { kicker: "Question 1", text: "How easily can users navigate and find services?" },
          { kicker: "Question 2", text: "What are common issues during booking?" },
          { kicker: "Question 3", text: "How intuitive is the emergency function?" },
          { kicker: "Question 4", text: "How well does the app build trust in doctors?" }
        ] },
        { type: "stats", items: [
          { value: "100%", label: "completed their tasks" },
          { value: "3", label: "participants" },
          { value: "2", label: "key tasks: SOS and AI search" },
          { value: "1", label: "critical issue: finding the Emergency button" }
        ] },
        { type: "p", text: "Participants had trouble finding the Emergency button because their eyes went to the categories first, and that frustrated them. But they liked the simple design and the clear way the product was presented." },
        { type: "list", items: [
          "<strong>What worked.</strong> “No app as of now shows emergency options.” The flow felt intuitive, and the design built trust in the doctors.",
          "<strong>What didn't.</strong> The Emergency button was hard to locate.",
          "<strong>A fair question.</strong> “In an emergency, why would I use your app? I can use Google.”",
          "<strong>Out of place.</strong> A “download prescription” button appeared before booking, where it made no sense."
        ] }
      ],
      changes: [
        { type: "cards", items: [
          { kicker: "Change 01", title: "Show that AI search exists", text: "I replaced the passive placeholder with example symptom chips, like “Migraine since morning”, so people see straight away that they can type in plain language instead of browsing categories." },
          { kicker: "Change 02", title: "Prescription only after the visit", text: "I moved “download prescription” out of the booking flow and into the summary after the consultation, so nothing before booking is confusing." },
          { kicker: "Change 03 · Planned", title: "Make Emergency easy to find", text: "Testers looked at the categories first and missed the Emergency button in the bottom bar. I haven't made this change yet. Next I'll make Emergency stand out on Home and test it again, to check that people can find it fast when it matters." }
        ] }
      ],
      reflection: [
        { type: "p", text: "<strong>The most important button has to be the easiest to find.</strong> Emergency was the heart of CarePlus, yet testers looked at the categories first. Putting it in the bottom bar wasn't enough on its own." },
        { type: "p", text: "<strong>People trust people.</strong> Almost half of my survey found doctors through family and friends, and only 5.3% through an app. Showing friends who visited a doctor brings that behaviour into the product." },
        { type: "p", text: "<strong>Three testers is a first round, not proof.</strong> Everyone finished their tasks, but the “why not just Google?” question shows the emergency value still needs to be made clear." },
        { type: "p", text: "<strong>Next:</strong> make Emergency easier to spot and test it again, then explore the ideas I set aside for later: a live queue counter and fully upfront fees." }
      ]
    }
  }

  /* ------------------------------------------------------------------------
     TEMPLATE — copy from here, paste above (add a comma after the previous
     project's closing brace), and fill in.
  ,{
    id: "my-new-project",                 // used in the URL: case-study.html?p=my-new-project
    title: "Project name",
    headline: "Project name: one-line story",
    summary: "One or two sentences for the project card.",
    category: "Fintech",                  // used for the Work page filters
    tags: ["Mobile app", "UX research"],
    skills: ["User research", "Wireframing", "Prototyping"],
    date: "2026-12",                      // YYYY-MM — newest appears first
    year: "2026",
    featured: true,                       // true = also show on the home page
    thumbnail: "assets/projects/my-new-project/thumb.png",   // card image
    thumbnailAlt: "Describe the image for screen readers and SEO.",
    context: "Personal project",          // small line on the card, e.g. company or programme
    highlights: [ { value: "5", label: "interviews" } ],   // optional — 1–2 numbers for the card
    cover: "assets/projects/my-new-project/cover.png",       // optional — big image at the top of the case study
    coverAlt: "",
    note: "",                             // optional — e.g. team project or testing status
    meta: { role: "", timeline: "", platform: "", team: "", tools: "" },
    links: [ { label: "View prototype", href: "https://..." } ],
    sections: {
      overview:  [ { type: "lead", text: "" } ],
      problem:   [ { type: "p", text: "" } ],
      goals:     [ { type: "list", items: [""] } ],
      role:      [ { type: "list", items: [""] } ],
      process:   [ { type: "phases", items: [{ label: "01", title: "", items: [""] }] } ],
      research:  [ ],
      persona:   [ ],
      journey:   [ ],
      ia:        [ ],
      flows:     [ ],
      wireframes:[ { type: "image", src: "", alt: "", caption: "" } ],
      exploration:[ ],
      final:     [ ],
      prototype: [ ],
      learnings: [ ]
    }
  }
  ------------------------------------------------------------------------ */
];
