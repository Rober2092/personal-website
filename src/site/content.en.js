// English text for the whole site. The Spanish copy is in content.es.js (same shape).

const en = {
  ui: {
    bookCall: 'Book a call',
    seeWork: 'See the work',
    menu: 'Menu',
    close: 'Close',
    running: 'running',
    problem: 'The problem',
    built: 'What we built',
    result: 'The result',
    step: 'Step',
    orWrite: 'Or write to',
    name: 'Name',
    companyField: 'Company',
    email: 'Email',
    message: 'What do you need help with?',
    send: 'Send message',
    switchTo: 'Español',
    switchCode: 'ES',
    trademark: 'Product names are trademarks of their owners. Not affiliated with Microsoft or Open Dental.',
    backHome: 'Back to the main site',
    tagline: 'Business apps, automation and AI on Microsoft 365 and Azure.',
    iconCredit: 'Brain icon by Icons8',
    backToTop: 'Back to top',
    openDentalNav: 'Open Dental',
    openDentalLink: 'For Open Dental practices',
  },

  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Engineering', href: '#engineering' },
    { label: 'About', href: '#about' },
  ],

  hero: {
    eyebrow: 'Microsoft 365 · Azure · AI',
    title: 'The apps and automation your team runs on.',
    body:
      'Alvarado AI Systems designs, builds and looks after business software on the Microsoft platform: Power Apps, SharePoint, Azure and AI. We replace spreadsheets and double entry with systems your staff use every day.',
    diagram: {
      caption: 'How a system we build fits together',
      layers: [
        { label: 'Your team', title: 'Apps they open every day', items: ['Power Apps', 'SharePoint', 'Teams'] },
        { label: 'Behind the scenes', title: 'Automation that never forgets', items: ['Azure Functions', 'Background jobs', 'AI assistants'] },
        { label: 'Your other systems', title: 'Kept in agreement', items: ['Billing', 'Records', 'Reporting'] },
      ],
    },
  },

  proof: [
    { figure: '300+', label: 'projects delivered for businesses: websites and business applications' },
    { figure: '20,000+', label: 'records migrated in one project, with zero duplicates' },
    { figure: '2 companies', label: 'on one multi-tenant app, each with its own data and jobs' },
    { figure: '100%', label: 'of loads backed up first and read back after' },
  ],

  servicesHead: {
    eyebrow: 'Services',
    title: 'What we do',
    body: 'Each one stands alone. Most clients end up using two or three together.',
  },
  services: [
    {
      code: '01',
      title: 'Power Apps and SharePoint',
      body: 'Custom apps for scheduling, intake, case tracking and approvals, built on the Microsoft 365 licenses you already pay for.',
      points: ['Canvas apps and SharePoint lists', 'Custom SharePoint screens in React (SPFx)', 'Power Automate flows'],
    },
    {
      code: '02',
      title: 'Azure integrations and background jobs',
      body: 'Your app talking to your other systems, on a schedule, without anyone copying data by hand.',
      points: ['Azure Functions and WebJobs', 'Open Dental and other vendor API integrations', 'Monitoring, alerts and daily health checks'],
    },
    {
      code: '03',
      title: 'Data migrations and reporting',
      body: 'Moving years of records into a new system safely, then turning them into reports leadership can trust.',
      points: ['Test run first, then production', 'Backup before, verification after', 'Power BI dashboards and scheduled reports'],
    },
    {
      code: '04',
      title: 'AI assistants and automation',
      body: 'Practical AI inside the tools your team already uses: drafting, summarizing, checking and routing work.',
      points: ['Assistants grounded in your own documents', 'Scheduled agents that prepare reports', 'A person stays in the loop'],
    },
  ],
  websites: {
    code: '05',
    title: 'Websites and member portals',
    body: 'Fast, modern websites for businesses and associations, built so your own staff can update them. When you need more than pages, we add logins, payments and private areas.',
    points: ['Business and association websites', 'Member login, subscriptions and private resources', 'Hosting, domains and a monthly care plan'],
    stat: { figure: '300+', label: 'websites and business applications delivered' },
  },
  dentalBanner: {
    text: 'Running Open Dental? See what we build for dental groups.',
    cta: 'Open Dental services',
  },

  calculator: {
    eyebrow: 'Calculator',
    title: 'What is double entry costing you?',
    body: 'Move the sliders to match your team. Most owners are surprised by the yearly number.',
    staff: 'People who retype or copy data',
    minutes: 'Minutes each one spends on it per day',
    wage: 'Average hourly cost of that person',
    perYear: 'per year spent retyping',
    hours: 'hours per year',
    note: 'Based on 250 working days a year. An estimate, not a quote.',
    cta: 'Talk about getting that time back',
  },

  workHead: {
    eyebrow: 'Selected work',
    title: 'Systems in daily use',
    body: "Real projects in production today, described without the client's private details.",
  },
  work: [
    {
      dental: true,
      tag: 'Migration and multi-tenant design',
      title: '20,000+ patients migrated into one multi-tenant platform',
      client: 'Multi-location dental care provider',
      metrics: [
        { figure: '20,000+', label: 'patient records migrated' },
        { figure: '117', label: 'facilities moved' },
        { figure: '0', label: 'duplicates' },
        { figure: '1', label: 'weekend to cut over' },
      ],
      problem: 'A second company ran on its own software and spreadsheets. Leadership wanted both companies in the same scheduling and care coordination apps, without ever mixing their data.',
      built: 'A multi-tenant design: one app and one codebase, where every record belongs to a company and each company has its own background jobs, integration keys and reports. Then a staged migration, rehearsed in a test environment, loaded facility by facility and checked for duplicates after every batch.',
      result: 'Two companies now run on one platform. The first one kept working through the whole cutover.',
      stack: ['Power Apps', 'SharePoint', 'Azure WebJobs', 'C#', 'Python'],
      tenancy: {
        title: 'What multi-tenant means here',
        shared: { label: 'Shared by everyone', items: ['One app', 'One codebase', 'One release process'] },
        tenants: [
          { label: 'Company A', items: ['Its own records', 'Its own background jobs', 'Its own integration keys'] },
          { label: 'Company B', items: ['Its own records', 'Its own background jobs', 'Its own integration keys'] },
        ],
        note: 'Adding a third company is a setup task, not a rebuild.',
      },
    },
    {
      dental: true,
      tag: 'Open Dental integration',
      title: 'Enter it once, see it everywhere',
      client: 'Multi-location dental care provider',
      metrics: [{ figure: '~1 min', label: 'from the app to Open Dental' }],
      problem: 'Staff typed every new patient twice: once in the operations app and again in Open Dental.',
      built: 'A two-way sync through the Open Dental API, with separate keys and jobs for each region and a daily check that both sides agree.',
      result: 'One place to enter a patient.',
      stack: ['Open Dental API', 'Azure WebJobs', 'Azure Functions', 'C#', 'Microsoft Graph'],
    },
    {
      dental: true,
      tag: 'Data engineering',
      title: 'History loaded overnight, verified by morning',
      client: 'Multi-location dental care provider',
      metrics: [{ figure: '4,125 of 4,125', label: 'records verified after the load' }],
      problem: 'Years of treatment history lived only in Open Dental, so the app could not apply its own scheduling rules for one region.',
      built: 'Python scripts that read the history through the Open Dental API, match it to the right patients, back up the current values, write, then read every record back. Rehearsed in test, then run unattended out of hours.',
      result: 'The rule worked for the new region from day one, with a backup to roll back to.',
      stack: ['Python', 'Open Dental API', 'Microsoft Graph', 'SQL'],
    },
    {
      tag: 'Custom app',
      title: 'Scheduling built into SharePoint',
      client: 'Multi-location dental care provider',
      metrics: [{ figure: '1 screen', label: 'to build, confirm and email a day of visits' }],
      problem: 'Building a day of visits across many facilities took too many screens and too many clicks.',
      built: 'A custom scheduling screen inside SharePoint, written in React and TypeScript, with call lists, confirmations and email previews.',
      result: 'Schedulers do the whole job in one place.',
      stack: ['SPFx', 'React', 'TypeScript', 'Microsoft Graph'],
    },
    {
      tag: 'Delivery',
      title: 'Releases without surprises',
      client: 'Multi-location dental care provider',
      metrics: [{ figure: 'Every push', label: 'builds and deploys to the test environment' }],
      problem: 'Changes reached production by hand, and it was hard to know which version was running where.',
      built: 'Azure DevOps pipelines that build and deploy to test automatically, a controlled branch for production fixes, and a written runbook for every release.',
      result: 'Fixes are tested by the people who asked for them before they go live.',
      stack: ['Azure DevOps', 'Pipelines', 'Git', 'SPFx'],
    },
    {
      dental: true,
      tag: 'Reporting',
      title: 'Numbers leadership can check',
      client: 'Multi-location dental care provider',
      metrics: [{ figure: '5 years', label: 'of production reported straight from the source' }],
      problem: 'Owners and managers asked the same questions every month, and the answers came from exports and hand-built spreadsheets.',
      built: 'Power BI reports on the live app data, plus production and visit reports queried directly from Open Dental, each with the rule behind every number written down.',
      result: 'One version of the numbers, and anyone can trace a total back to its records.',
      stack: ['Power BI', 'SQL', 'Open Dental API', 'SharePoint', 'Excel'],
    },
  ],

  engineering: {
    eyebrow: 'Engineering',
    title: 'Senior engineering, end to end',
    body: 'One person who can design the system, write the code, run the release and answer for it afterwards.',
    items: [
      { title: 'Architecture and data design', body: 'How the data is shaped, who can see what, and how the system grows when you add a team or a region.' },
      { title: 'Python and C# automation', body: 'Scripts and services for migrations, integrations and scheduled work, written to be rerun safely.' },
      { title: 'CI/CD with Azure DevOps', body: 'Source control, pull requests and pipelines, so every change is built, tested and traceable.' },
      { title: 'Reporting and Power BI', body: 'Dashboards and scheduled reports where every total can be traced back to its records.' },
      { title: 'Monitoring and reliability', body: 'Logs, alerts and a daily check that every job ran and every number adds up.' },
      { title: 'Security and access', body: 'Least-privilege logins, secrets kept out of code, and reviews of who has admin rights.' },
      { title: 'Code review and team lead', body: "Reviewing other developers' work, setting standards and unblocking a mixed team." },
      { title: 'Documentation and handover', body: 'A runbook your next developer can follow: how it works, how to deploy it, what to do when it breaks.' },
    ],
  },
  stackGroups: [
    { label: 'Microsoft platform', items: ['Power Apps', 'Power Automate', 'SharePoint', 'SPFx', 'Microsoft Graph', 'Power BI'] },
    { label: 'Azure', items: ['Azure Functions', 'Azure WebJobs', 'App Service', 'Storage', 'Application Insights'] },
    { label: 'Code', items: ['Python', 'C# / .NET', 'TypeScript', 'React', 'Node.js', 'SQL'] },
    { label: 'Integrations and delivery', items: ['Open Dental API', 'REST and vendor APIs', 'Azure DevOps', 'Git and CI/CD pipelines', 'Claude and LLM APIs'] },
  ],

  approachHead: {
    eyebrow: 'Approach',
    title: 'Test first. Go live carefully.',
    body: 'The same four steps on every project, whether it takes two weeks or six months.',
  },
  approach: [
    { title: 'Understand the work', body: 'We sit with the people who do the job and map what really happens, including the spreadsheet nobody mentions.' },
    { title: 'Build in a test environment', body: 'You try a working version with your own data before anything touches the live system.' },
    { title: 'Go live carefully', body: 'Backup first, then the change, then a check that every record landed. Out of hours when it matters.' },
    { title: 'Stay with it', body: 'Daily health checks, fixes and improvements for a fixed monthly fee, or by the hour.' },
  ],

  promise: {
    eyebrow: 'Our go-live promise',
    title: 'Nothing reaches your live system until it has been proven.',
    body: 'A bad launch costs more than the project. So we put how we work in writing.',
    items: [
      { title: 'Tested first', body: 'Every change runs in a test environment with your data before it goes live.' },
      { title: 'Backed up first', body: 'We save what is there before we change it, every time.' },
      { title: 'Verified after', body: 'We read the result back and show you the count: what was written, and what matched.' },
      { title: 'Rolled back if not', body: 'If a load does not check out, we restore the backup before your team starts work.' },
    ],
  },

  about: {
    eyebrow: 'About',
    title: 'Led by an engineer who has worked the floor',
    role: 'Founder and lead engineer',
    paragraphs: [
      'Alvarado AI Systems is led by Hugo Alvarado. Before software, Hugo spent ten years in patient care at UCLA Health, so he knows what it is like to depend on a system in the middle of a shift.',
      'Today he is the lead engineer on a healthcare operations platform that runs across two regions: Power Apps, SharePoint, Azure functions and background jobs, integrations and reporting.',
      'You work with the person who builds your system, from the first call to the day it goes live and after.',
    ],
    facts: [
      { label: 'Delivered', value: '300+ websites and business applications' },
      { label: 'Based in', value: 'Los Angeles, California' },
      { label: 'Works with', value: 'Healthcare, associations and small to mid-size businesses' },
      { label: 'Languages', value: 'English and Spanish' },
    ],
  },

  faqHead: { eyebrow: 'Questions', title: 'What clients ask first' },
  faq: [
    { q: 'Do we need new licenses?', a: 'Usually not. Most of what we build runs on the Microsoft 365 and Azure accounts you already have. If something needs a paid add-on, you see the cost before we start.' },
    { q: 'Who owns the code and the accounts?', a: 'You do. Everything is built in your own tenant and your own repositories, so you are never locked in to us.' },
    { q: 'How do you price a project?', a: 'A fixed fee for a defined scope, paid by milestone, plus an optional monthly fee for support. Extra work outside the scope is quoted by the hour.' },
    { q: 'Can you take over a system someone else built?', a: 'Yes. We start by reading what is there and writing down how it works, then fix the urgent problems first.' },
    { q: 'Is our data safe during a migration?', a: 'Every load is rehearsed in a test environment, backed up before it runs, and verified record by record after.' },
    { q: 'Do you work in Spanish?', a: 'Yes. Calls, documents and training can be in English or Spanish.' },
  ],

  contact: {
    eyebrow: 'Contact',
    title: 'Tell us what is slowing your team down',
    body: 'A 30-minute call, no charge. You leave with a clear idea of what it would take, even if you build it with someone else.',
  },

  dental: {
    metaTitle: 'Open Dental integrations and custom apps | Alvarado AI Systems',
    eyebrow: 'For dental groups on Open Dental',
    title: 'Custom apps, integrations and reporting for Open Dental practices.',
    body: 'We connect Open Dental to the apps your team works in, move patient data safely, and build the reports the standard screens do not give you. Built for groups with several locations, mobile dentistry and more than one company.',
    proof: [
      { figure: '20,000+', label: 'patients migrated with zero duplicates' },
      { figure: '~1 min', label: 'from your app to Open Dental' },
      { figure: '2', label: 'Open Dental databases behind one app' },
      { figure: '5 years', label: 'of production reported from the source' },
    ],
    servicesHead: {
      eyebrow: 'What we build',
      title: 'Everything around Open Dental',
      body: 'Open Dental stays your system of record. We build what sits around it.',
    },
    services: [
      { title: 'Two-way patient sync', body: 'Patients created or changed in your app reach Open Dental in about a minute, and changes made in Open Dental come back.' },
      { title: 'Migrations and mergers', body: 'Bring a new office, region or acquired practice onto your platform, rehearsed in test and checked for duplicates.' },
      { title: 'Production and visit reports', body: 'Reports queried straight from Open Dental, with the rule behind every number written down, in Power BI or Excel.' },
      { title: 'Custom scheduling and care apps', body: 'Power Apps and SharePoint screens for scheduling, case tracking and care coordination that Open Dental does not cover.' },
      { title: 'One-time history loads', body: 'Pull years of procedure history out of Open Dental into your app, backed up first and verified after.' },
      { title: 'Daily health checks', body: 'A morning check that every sync ran and both systems agree, so problems are found before staff find them.' },
    ],
    workHead: {
      eyebrow: 'Proof',
      title: 'Done in production, not in a demo',
      body: "Open Dental projects running today, described without the client's private details.",
    },
    faqHead: { eyebrow: 'Questions', title: 'What dental groups ask' },
    faq: [
      { q: 'Are you part of Open Dental?', a: 'No. We are an independent firm that builds on the official Open Dental API.' },
      { q: 'Does our Open Dental version matter?', a: 'Yes. What the API can do depends on your version, so the first thing we do is check yours and tell you what is possible today and what needs an update.' },
      { q: 'What do we need to get started?', a: 'API access enabled for your Open Dental database and someone who knows how your team uses it. We walk you through both.' },
      { q: 'How do you protect patient data?', a: 'We read only what a task needs, keep keys out of code and out of email, test on a copy first, and back up before any write.' },
      { q: 'We have more than one Open Dental database. Is that a problem?', a: 'No. We have built one app that works with two separate Open Dental databases, each with its own keys and jobs.' },
    ],
    contact: {
      eyebrow: 'Contact',
      title: 'Tell us what you need Open Dental to do',
      body: 'A 30-minute call, no charge. We will tell you plainly whether the API can do it on your version.',
    },
  },
};

export default en;
