window.PORTFOLIO_CASES = [
  {
    id: 'second-life',
    order: '01',
    category: 'product',
    categoryLabel: 'Product & Interaction Design',
    kicker: 'UXID / CASE STUDY · CIRCULAR FASHION',
    title: 'Second Life',
    subtitle: 'Give your clothes a second chance.',
    summary:
      'A circular fashion platform concept uniting pre-loved shopping, garment resale, and confident donation in one structured 36-screen mobile experience.',
    meta: [
      { label: 'Discipline', value: 'End-to-End UXID & Figma Prototype' },
      { label: 'Survey Sample', value: '28 responses (5 questions)' },
      { label: 'Deliverables', value: '36 UI screens · 28-page design paper' }
    ],
    tags: ['Circular Fashion', 'Mobile App', 'Survey (n=28)', 'IA & Wireframing', '36 UI Screens'],
    accent: 'terracotta',
    pdfUrl: 'assets/docs/Second_Life_UX_Case_Study.pdf',
    metrics: [
      { value: '75%', label: 'Have bought pre-loved or want to try (21/28)' },
      { value: '53.6%', label: 'Cite hygiene & cleanliness as main barrier' },
      { value: '57.1%', label: 'Want verified clothing with quality checks' },
      { value: '36', label: 'Mobile UI screens across 3 core journeys' }
    ],
    spotlight: {
      badge: '01 · Flagship Product Case Study',
      headline: 'Designed for a longer clothing life.',
      copy: 'Combines Shop, Resell, and Donate inside one circular ecosystem backed by literature synthesis and a 28-response user survey.',
      stats: [
        { k: '28', v: 'Survey responses' },
        { k: '3', v: 'Core journeys' },
        { k: '36', v: 'UI screens' }
      ]
    },
    detail: {
      heroNote: 'Academic UXID Project · Double Diamond Process · Concept & Interactive Prototype',
      context: {
        problem:
          'Wearable clothes often sit unused in wardrobes or get discarded. Buying second-hand, reselling, and donating usually require separate platforms and fragmented workflows.',
        hmw: 'How might we make sustainable choices feel as easy as everyday fashion shopping?',
        linearModel: ['Purchase', 'Wear', 'Discard'],
        circularModel: ['Purchase', 'Wear', 'Resell or donate', 'Reuse']
      },
      doubleDiamond: [
        {
          phase: '01 · Discover',
          mode: 'Explore the problem',
          items: ['Problem identification', 'Literature review (2024 studies)', '28-response Google Forms survey']
        },
        {
          phase: '02 · Define',
          mode: 'Focus the opportunity',
          items: ['4 affinity research themes', '2 behavioural proto-personas', 'Feature prioritisation']
        },
        {
          phase: '03 · Develop',
          mode: 'Explore solutions',
          items: ['Brainstorm & mind map', '5-tab IA & 3 user flows', 'Hand-drawn low-fi wireframes']
        },
        {
          phase: '04 · Deliver',
          mode: 'Refine the concept',
          items: ['Moodboard & visual identity', '36 high-fidelity UI screens', 'Proposed usability evaluation plan']
        }
      ],
      literature: [
        {
          title: 'The value of clothing after first use',
          authors: 'Pera & Ferrulli, 2024',
          doi: 'doi:10.1002/bse.3616',
          finding:
            'Textile disposal practices reflect social, emotional, functional, and moral value. Reuse, resale, and donation let garments retain value beyond their first owner.',
          implication:
            'Support multiple ways to circulate unworn garments—resale and donation—rather than focusing solely on purchasing.'
        },
        {
          title: 'A more confident second-hand purchase',
          authors: 'Das, Moons & Du Bois, 2024',
          doi: 'doi:10.1017/pds.2024.96',
          finding:
            'Second-hand clothing acquisition is shaped by garment search, product presentation, quality inspection, and the relationship between price and quality.',
          implication:
            'Provide effective discovery filters alongside richer garment condition details and proposed verification cues.'
        }
      ],
      surveyQuestions: [
        {
          id: 'Q1',
          question: 'How often do you buy new clothes?',
          note: 'Single choice · n = 28',
          takeaway: '75% buy clothes monthly or every few months (21 of 28).',
          items: [
            { label: 'Every few months', count: 12, pct: 42.9 },
            { label: 'Once or twice a month', count: 9, pct: 32.1 },
            { label: 'Every week', count: 3, pct: 10.7 },
            { label: 'Special occasions only', count: 2, pct: 7.1 },
            { label: 'Rarely', count: 2, pct: 7.1 }
          ]
        },
        {
          id: 'Q2',
          question: 'What happens to unworn clothes?',
          note: 'Single choice · n = 28',
          takeaway: '39.3% keep unworn clothes in their wardrobe; 35.7% donate them.',
          items: [
            { label: 'Keep in wardrobe', count: 11, pct: 39.3 },
            { label: 'Donate', count: 10, pct: 35.7 },
            { label: 'Give to friends / family', count: 5, pct: 17.9 },
            { label: 'Sell online or offline', count: 2, pct: 7.1 }
          ]
        },
        {
          id: 'Q3',
          question: 'Have users purchased pre-loved clothing?',
          note: 'Single choice · n = 28',
          takeaway: '75% have bought pre-loved clothing or would like to try it (21 of 28).',
          items: [
            { label: 'No, would like to try', count: 10, pct: 35.7 },
            { label: 'Yes, a few times', count: 7, pct: 25.0 },
            { label: 'No, prefer new clothes', count: 7, pct: 25.0 },
            { label: 'Yes, frequently', count: 4, pct: 14.3 }
          ]
        },
        {
          id: 'Q4',
          question: 'What would stop people from buying?',
          note: 'Single choice · n = 28',
          takeaway: '53.6% selected hygiene and cleanliness as their main concern (15 of 28).',
          items: [
            { label: 'Hygiene & cleanliness', count: 15, pct: 53.6 },
            { label: 'Quality & condition', count: 6, pct: 21.4 },
            { label: 'No concerns', count: 4, pct: 14.3 },
            { label: 'Incorrect size or fit', count: 2, pct: 7.1 },
            { label: 'Lack of trust in sellers', count: 1, pct: 3.6 }
          ]
        },
        {
          id: 'Q5',
          question: 'What users want in a thrift app',
          note: 'Multiple selection allowed · 53 selections across n = 28',
          takeaway: 'Quality checks led (16/28), followed by discovery filters (12/28) and detailed imagery (11/28).',
          items: [
            { label: 'Verified clothing with quality checks', count: 16, pct: 57.1 },
            { label: 'Filters for size, price, category & fabric', count: 12, pct: 42.9 },
            { label: 'Detailed images & condition descriptions', count: 11, pct: 39.3 },
            { label: 'Donation & doorstep pickup', count: 7, pct: 25.0 },
            { label: 'Easy resale of unused clothes', count: 7, pct: 25.0 }
          ]
        }
      ],
      themes: [
        {
          title: 'Unworn clothing',
          evidence: '11/28 keep old clothes · 10/28 usually donate',
          need: 'Simple ways to release garments via clear resale and donation entry points.'
        },
        {
          title: 'Trust & transparency',
          evidence: '15/28 select hygiene · 6/28 select quality/condition',
          need: 'Confidence before purchase through clear garment condition, photos, and verification cues.'
        },
        {
          title: 'Discovery',
          evidence: '12/28 want filters · 11/28 want detailed images',
          need: 'Find the right item quickly via structured search, filters, and product pages.'
        },
        {
          title: 'Adoption openness',
          evidence: '11/28 have tried thrift · 10/28 would like to try',
          need: 'An accessible first-use experience with familiar, low-friction shopping patterns.'
        }
      ],
      archetypes: [
        {
          name: 'The Conscious Shopper',
          tagline: 'Wants to find second-hand clothing with confidence.',
          goals: 'Discover suitable, affordable pre-loved garments and assess condition before buying.',
          friction: 'Hygiene concerns and uncertainty around garment quality, sizing, and fit.',
          response: 'Search & category browsing, transparent product detail pages, and structured checkout.',
          evidence: '10/28 would like to try thrift · 15/28 cite hygiene · 16/28 want quality checks'
        },
        {
          name: 'The Wardrobe Circulator',
          tagline: 'Wants to give unused garments another life.',
          goals: 'Clear wardrobe space through convenient resale or donation.',
          friction: 'Unsure where to donate reliably or how to estimate a garment’s resale value.',
          response: 'Garment Lens scan & AI evaluation concept, donation centre/pickup options, and wallet tracking.',
          evidence: '11/28 keep unworn clothes · 10/28 usually donate · 7/28 want resale & pickup'
        }
      ],
      ia: [
        { tab: 'Home', items: ['Search & filters', 'Collection categories', 'Editorial discovery', 'Wishlist'] },
        { tab: 'Second Life', highlight: true, items: ['Resell clothes', 'Garment Lens / details', 'AI evaluation & eligibility', 'Donate clothes', 'Centre / pickup / drop-off', 'Wallet'] },
        { tab: 'Thrift', items: ['Browse pre-loved clothing', 'Category filters', 'Product detail & checks', 'Add to cart'] },
        { tab: 'Cart', items: ['Cart review', 'Apply wallet credits', 'Checkout', 'Order confirmation'] },
        { tab: 'Profile', items: ['Account information', 'Wallet & transactions', 'Orders / resales', 'Donation tracking & impact'] }
      ],
      flows: [
        { name: 'Shop', steps: ['Browse & filter', 'Review garment details', 'Cart & checkout', 'Order confirmation'] },
        { name: 'Resell', steps: ['Scan garment', 'Review AI estimate', 'Check eligibility', 'Submit resale request'] },
        { name: 'Donate', steps: ['Select donation method', 'Choose centre / pickup', 'Confirm arrangement', 'Track donation'] }
      ],
      visualIdentity: {
        colors: [
          { name: 'Forest Green', hex: '#1B2C26', role: 'Primary' },
          { name: 'Terracotta', hex: '#CE4E2E', role: 'Accent' },
          { name: 'Blush Pink', hex: '#F6E5DF', role: 'Secondary' },
          { name: 'Pure White', hex: '#FFFFFF', role: 'Background' },
          { name: 'Soft Grey', hex: '#EAEAE8', role: 'Neutral' },
          { name: 'Sage Grey', hex: '#C0C6C4', role: 'Supporting' }
        ],
        fonts: [
          { name: 'Playfair Display', note: 'Editorial elegance and a premium fashion personality.' },
          { name: 'Satoshi', note: 'Clean contemporary sans-serif specified for readable interface text.' }
        ]
      },
      screenInventory: [
        { category: 'Account, wallet & tracking', count: 10 },
        { category: 'Garment entry / resale', count: 7 },
        { category: 'Discovery & shopping', count: 6 },
        { category: 'Cart & checkout', count: 5 },
        { category: 'Donation', count: 5 },
        { category: 'Onboarding / sign-in', count: 3 }
      ],
      evaluationPlan: [
        {
          scenario: 'Find and buy a pre-loved garment',
          observe: 'Discover a suitable item; inspect condition and size; understand the cart total.',
          success: 'Completes checkout task and correctly explains garment details.'
        },
        {
          scenario: 'Resell an unused garment',
          observe: 'Find resale, scan/upload, review evaluation and understand eligibility.',
          success: 'Submits a concept request and understands what happens next.'
        },
        {
          scenario: 'Donate wearable clothing',
          observe: 'Choose centre, pickup or drop-off and confirm the arrangement.',
          success: 'Selects a method and locates donation tracking.'
        }
      ],
      limitations:
        'The prototype is a concept, not a launched marketplace. The 28-response survey is descriptive (aggregate Google Forms summaries only) and usability testing remains proposed future work.'
    }
  },
  {
    id: 'fomo',
    order: '02',
    category: 'research',
    categoryLabel: 'Qualitative UX Research',
    kicker: 'UXID / ACADEMIC TEAM RESEARCH · AUGUST 2026',
    title: 'The Psychology of FoMO',
    subtitle: 'Understanding how the fear of missing out shapes emotions, behaviours and everyday decisions.',
    summary:
      'Qualitative interview study conducted across UPES and GEU exploring what triggers FoMO among university students, how it disrupts sleep and study routines, and how individuals cope.',
    meta: [
      { label: 'Method', value: 'Qualitative interviews (3–4 min)' },
      { label: 'Locations', value: 'UPES & GEU · 5–11 Aug 2026' },
      { label: 'Output', value: '5 patterns · Behaviour map · UX opportunities' }
    ],
    tags: ['Qualitative Interviews', 'Behavioural Mapping', 'Student Well-being', 'Research Ethics'],
    accent: 'lime',
    pdfUrl: 'assets/docs/FoMO_UX_Research_Case_Study.pdf',
    metrics: [
      { value: '6', label: 'Open-ended interview guide dimensions' },
      { value: '5', label: 'Recurring behavioural patterns synthesized' },
      { value: '2', label: 'Distinct coping modes (digital & offline)' },
      { value: 'UPES & GEU', label: 'University campus study context' }
    ],
    spotlight: {
      badge: '02 · Qualitative UX Research',
      headline: 'A sense of being left out.',
      copy: 'Field interviews at UPES & GEU revealed how social exclusion ripples into mood, social media habits, sleep, and study focus—and why UX needs user control over one-size-fits-all alerts.',
      stats: [
        { k: '5', v: 'Core patterns' },
        { k: '6', v: 'Guide prompts' },
        { k: '3', v: 'UX hypotheses' }
      ]
    },
    detail: {
      heroNote: 'Academic Team Research · Qualitative Interviews · 5–11 August 2026 · UPES & GEU',
      researchQuestion:
        'How does FoMO influence emotional responses, behaviour and everyday decisions among people in a university setting?',
      processSteps: [
        { step: 'Frame the topic', desc: 'Identify FoMO as the research focus.' },
        { step: 'Ask & listen', desc: 'Explore lived experiences through 3–4 minute interviews.' },
        { step: 'Review responses', desc: 'Document recurring observations and direct quotes.' },
        { step: 'Reflect', desc: 'Identify behavioural patterns and unanswered questions.' }
      ],
      interviewGuide: [
        { topic: 'Triggers', prompt: 'Describe a recent experience of FoMO.' },
        { topic: 'Emotions', prompt: 'How did being excluded make you feel?' },
        { topic: 'Physical sensations', prompt: 'Did you notice any physical sensations?' },
        { topic: 'Immediate response', prompt: 'What did you do after feeling FoMO?' },
        { topic: 'Daily impact', prompt: 'Did it change sleep, study or plans?' },
        { topic: 'Coping strategies', prompt: 'How did you manage the feeling?' }
      ],
      ethics:
        'Voluntary participation, a clear explanation of academic purpose, and participant codes to protect personal information.',
      patterns: [
        { num: '01', title: 'Social exclusion', desc: 'Not being invited to a gathering or feeling overlooked was a major trigger.' },
        { num: '02', title: 'Social media behaviour', desc: 'Some participants responded to exclusion by using social media more.' },
        { num: '03', title: 'Emotional responses', desc: 'Jealousy, insecurity and anxiety were reported; others said they could ignore the feeling.' },
        { num: '04', title: 'Routine disruption', desc: 'Some described disrupted sleep or study plans. Others could distract themselves and continue.' },
        { num: '05', title: 'Coping strategies', desc: 'Music, streaming, social interaction, the gym and adjusting social media use helped some participants cope.' }
      ],
      quotes: [
        {
          tag: 'Social Exclusion',
          quote: '“I felt left out and anxious, wonder why I was not included.”',
          context: 'A participant described feeling anxious and sad after not being invited to a party or gathering.'
        },
        {
          tag: 'Everyday Impact',
          quote: '“Because of fomo it does affect my sleep schedule and I try to focus on Studies but sometimes that is also compromised because of fomo,”',
          context: 'The participant explained that FoMO affected sleep and made it harder to focus on studies.'
        },
        {
          tag: 'Coping Response',
          quote: '“Doesn\'t take social media break rather I just stop checking out friends account and stories and also I stop using snapchat”',
          context: 'A participant stopped viewing friends’ accounts and stories and stopped using Snapchat after feeling excluded.'
        }
      ],
      behaviourMap: [
        { stage: 'Stage 1', title: 'Trigger', desc: 'Seeing friends gather without you, or not being invited.' },
        { stage: 'Stage 2', title: 'Emotional response', desc: 'Feeling left out, anxious, insecure or jealous; some feel little impact.' },
        { stage: 'Stage 3', title: 'Behaviour', desc: 'Checking social media, avoiding friends’ stories, or getting distracted.' },
        { stage: 'Stage 4', title: 'Possible impact', desc: 'Sleep or study disruption for some; others redirect their focus.' }
      ],
      copingPaths: {
        digital: 'Streaming, listening to music, checking social media more, or avoiding selected accounts and stories.',
        offline: 'Exercise, talking to someone, or redirecting attention to another activity.'
      },
      uxOpportunities: [
        { title: 'Give users control', desc: 'Explore optional ways to manage social updates and visibility.' },
        { title: 'Support intentional use', desc: 'Explore configurable notifications and non-intrusive focus features.' },
        { title: 'Respect different coping needs', desc: 'Avoid one-size-fits-all solutions; offer flexible settings and preferences.' }
      ],
      openQuestions: [
        'Why do some people report physical sensations while others do not?',
        'Why are some people less affected by FoMO?',
        'Which coping approaches work for which people?'
      ],
      limitations:
        'Participant count and demographic breakdown were not documented in the supplied report. Findings describe reported experiences rather than measured frequencies, and design hypotheses have not yet been validated.'
    }
  },
  {
    id: 'lecture-to-youtube',
    order: '03',
    category: 'research',
    categoryLabel: 'Design Research Methods',
    kicker: 'UXID / DESIGN RESEARCH METHODS · DECEMBER 2026',
    title: 'From Lecture to YouTube',
    subtitle: 'Why do students attend lectures and still turn to online video to understand the same topic?',
    summary:
      'Literature synthesis, conceptual learning framework, and a nested mixed-methods field research protocol investigating how self-paced online video complements classroom instruction.',
    meta: [
      { label: 'Completed', value: 'Literature Review & Conceptual Model' },
      { label: 'Next Phase', value: 'Mixed-Methods Field Study' },
      { label: 'Target Group', value: 'Undergraduate Design Students' }
    ],
    tags: ['Literature Review', 'Mixed-Methods Design', 'EdTech UX', 'Research Protocol'],
    accent: 'mist',
    pdfUrl: 'assets/docs/Lecture_to_YouTube_UX_Research_Case_Study.pdf',
    metrics: [
      { value: '89%', label: 'Ireland medical students supplementing via video' },
      { value: '82.6%', label: 'Korea dental students preferring video clarity' },
      { value: '60–100', label: 'Planned survey sample in field protocol' },
      { value: '4', label: 'Triangulated research instruments' }
    ],
    detail: {
      heroNote: 'Design Research Methods · December 2026 · Literature Review & Proposed Field Study',
      problem:
        'Attendance does not always mean understanding. Some students revisit the same topic on YouTube after class—prompting the question of whether this reflects unmet needs, healthy self-directed study, or both.',
      hmw: 'How might we understand what online videos provide that the classroom experience does not?',
      objectives: [
        { title: 'Frequency & timing', desc: 'When and how often do students turn to video?' },
        { title: 'Motivation & gaps', desc: 'What was missing or unclear in the lecture?' },
        { title: 'Learning behaviour', desc: 'How do students review and choose videos?' },
        { title: 'Trust & preference', desc: 'What makes a resource useful and reliable?' }
      ],
      literatureEvidence: [
        { stat: '89%', place: 'Ireland · medical students', detail: 'Frequently used social media, especially online videos, to supplement physiology study (University College Cork).' },
        { stat: '78.6%', place: 'Saudi Arabia · health sciences', detail: 'Believed social media improved their subject knowledge after lectures (Jouf & Northern Border universities).' },
        { stat: '72.8%', place: 'Malaysia · university students', detail: 'Preferred structured platforms such as Google Classroom or lecturer-introduced tools (UiTM).' },
        { stat: '82.6%', place: 'Korea · dental students', detail: 'Found instructor-made video lectures easier to understand than face-to-face lectures (Dankook University).' }
      ],
      candidateExplanations: [
        { num: '01', title: 'Pacing & control', desc: 'Pause, replay or slow down difficult concepts.', badge: 'Learning-science support' },
        { num: '02', title: 'Alternative explanation', desc: 'Use visuals, diagrams and worked examples to see an idea differently.', badge: 'Learning-science support' },
        { num: '03', title: 'Private review', desc: 'Revisit confusion without the social pressure of asking in class.', badge: 'Hypothesis to test' },
        { num: '04', title: 'Knowledge gaps', desc: 'Clarify unfamiliar terms, vocabulary or prior knowledge.', badge: 'Hypothesis to test' },
        { num: '05', title: 'Assessment preparation', desc: 'Revisit material to prepare for assignments and exams.', badge: 'Evidence suggests exam-related use' }
      ],
      centralInsight: 'Students may not be leaving the course. They may be completing it.',
      fieldStudyPlan: [
        { count: '60–100', method: 'Survey (~8 min)', desc: 'How often, when and why students use video.' },
        { count: '8', method: 'Interviews (30–40 min)', desc: 'Explore recent experiences, confusion and resource choices.' },
        { count: '6', method: 'Diary Study (7 days)', desc: 'Record learning gap, search behaviour and perceived outcome.' },
        { count: '3', method: 'Observations (up to 30 min)', desc: 'Watch real study sessions: pause, rewind, skip and use notes.' }
      ],
      designOpportunities: [
        { num: '01', title: 'Concept-clip library', desc: 'Short, chaptered explanations for difficult topics.' },
        { num: '02', title: 'Visual worked examples', desc: 'Alternate formats, diagrams and demonstrations.' },
        { num: '03', title: 'Private confusion marker', desc: 'A low-risk way to flag unclear lecture moments.' },
        { num: '04', title: 'Curated review resources', desc: 'Trusted videos, glossary terms and guiding questions.' }
      ],
      limitations:
        'Most published data comes from health and science education rather than design students. The proposed convenience sample cannot establish causation; the field study should run before testing design concepts.'
    }
  },
  {
    id: 'theory-vs-practical',
    order: '04',
    category: 'research',
    categoryLabel: 'Academic Team UX Research',
    kicker: 'UXID / ACADEMIC TEAM RESEARCH · CLASSROOM ENGAGEMENT',
    title: 'Theory vs Practical',
    subtitle: 'Exploring student engagement during lectures and hands-on learning sessions.',
    summary:
      'Mixed-methods classroom research combining observation, 5 interviews, and 56 survey responses to diagnose why theory lectures lose student attention and how active elements bridge the gap.',
    meta: [
      { label: 'Primary Research', value: 'Classroom Observation & 5 Interviews' },
      { label: 'Survey Data', value: '56 responses across 10 charts' },
      { label: 'Key Gap', value: '+26.8 pp higher engagement in practicals' }
    ],
    tags: ['Classroom Observation', 'Survey (n=56)', 'Quantitative & Qualitative', 'Learning UX'],
    accent: 'sage',
    pdfUrl: 'assets/docs/Theory_vs_Practical_UX_Research_Case_Study.pdf',
    metrics: [
      { value: '62.5%', label: 'Rated practical sessions very engaging (vs 35.7% theory)' },
      { value: '82.1%', label: 'Said practicals improve concept understanding (46/56)' },
      { value: '76.8%', label: 'Lose focus in theory lectures at least sometimes' },
      { value: '76.8%', label: 'Believe interactive activities improve theory lectures' }
    ],
    detail: {
      heroNote: 'Academic Team Research · Classroom Observation, 5 Interviews & 56 Survey Responses',
      hmw: 'How might we make theory lectures more engaging and easier to understand?',
      engagementCompare: {
        theory: [
          { label: 'Very engaging', pct: 35.7, count: 20 },
          { label: 'Moderately engaging', pct: 50.0, count: 28 },
          { label: 'Not engaging', pct: 14.3, count: 8 }
        ],
        practical: [
          { label: 'Very engaging', pct: 62.5, count: 35 },
          { label: 'Moderately engaging', pct: 33.9, count: 19 },
          { label: 'Not engaging', pct: 3.6, count: 2 }
        ]
      },
      surveyHighlights: [
        {
          question: 'Which class do you prefer?',
          items: [
            { label: 'Both equally', pct: 48.2, count: 27 },
            { label: 'Practical sessions', pct: 41.1, count: 23 },
            { label: 'Theory lectures', pct: 10.7, count: 6 }
          ]
        },
        {
          question: 'Which helps you learn better?',
          items: [
            { label: 'Both equally', pct: 51.8, count: 29 },
            { label: 'Practical sessions', pct: 39.3, count: 22 },
            { label: 'Theory lectures', pct: 8.9, count: 5 }
          ]
        },
        {
          question: 'What makes theory less engaging?',
          items: [
            { label: 'Few practical examples', pct: 42.9, count: 24 },
            { label: 'Long explanations', pct: 41.1, count: 23 },
            { label: 'Less interaction', pct: 16.1, count: 9 }
          ]
        },
        {
          question: 'Which activity keeps you most engaged?',
          items: [
            { label: 'Real-life examples', pct: 41.1, count: 23 },
            { label: 'Practical activities', pct: 37.5, count: 21 },
            { label: 'Group discussions', pct: 21.4, count: 12 }
          ]
        }
      ],
      observations: [
        { label: 'Behaviour', desc: 'Attention declined during longer lectures; mobile phones sometimes distracted students.' },
        { label: 'Learning', desc: 'Dense theory and limited demonstrations made some concepts difficult to follow.' },
        { label: 'Interaction', desc: 'Students had limited discussion opportunities and less collaboration.' },
        { label: 'Engagement', desc: 'Interest and participation increased during demonstrations and hands-on activities.' }
      ],
      workarounds:
        'Discussing with classmates, taking key notes, asking questions after class, using online resources, connecting theory with practical examples, and revising independently.',
      designOpportunities: [
        { title: 'Break up long explanations', desc: 'Use bite-sized concept explanations with short reflection breaks.' },
        { title: 'Connect theory to practice', desc: 'Include demos, real-world examples and small applied exercises.' },
        { title: 'Make participation easier', desc: 'Add low-pressure questions, polls and peer discussions.' },
        { title: 'Reduce avoidable distractions', desc: 'Create structured moments for interaction, notes and focused attention.' }
      ],
      limitations:
        'The original report lists 50 survey participants while the supplied Google Forms charts show 56 responses per question; this case study uses the chart totals and derives counts from rounded percentages. Proposed ideas have not yet been tested.'
    }
  }
];
