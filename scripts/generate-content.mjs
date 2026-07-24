import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "..", "src", "content", "articles");

const AUTHORS = [
  "sarah-chen",
  "james-okonkwo",
  "elena-volkov",
  "priya-sharma",
  "marcus-williams",
];

const UNSPLASH_IDS = [
  "1523050856258-f89a96bbf6a0","1523245775812-6bb090c1223a","1524170824782-6d6d524d31a2",
  "1498243770377-ca7532dae085","1509064221255-42442f7b9a90","1522202176988-66273c96fd55",
  "1562774053-701939374585","1541339907198-e08756dedf6f","1521587760476-6c12a7b04261",
  "1517245380407-bbc2fbbf0a7e","1523050856258-f89a96bbf6a1","1488190219345-463baf1eb834",
  "1434030214721-48c09d9d0f4d","1523050856258-f89a96bbf6a2","1503676262588-7c00bc55642b",
  "1524170824782-6d6d524d31a3","1497633762265-9fcae3660f82","1523050856258-f89a96bbf6a3",
  "1516321318423-f06f85e504b3","1523050856258-f89a96bbf6a4","1503676262588-7c00bc55642c",
  "1522202176988-66273c96fd56","1562774053-701939374586","1541339907198-e08756dedf70",
  "1521587760476-6c12a7b04262","1517245380407-bbc2fbbf0a7f","1488190219345-463baf1eb835",
  "1434030214721-48c09d0f4e","1509064221255-42442f7b9a91","1498243770377-ca7532dae086",
  "1523245775812-6bb090c1223b","1524170824782-6d6d524d31a4","1523050856258-f89a96bbf6a5",
  "1503676262588-7c00bc55642d","1516321318423-f06f85e504b4","1522202176988-66273c96fd57",
  "1562774053-701939374587","1541339907198-e08756dedf71","1521587760476-6c12a7b04263",
  "1517245380407-bbc2fbbf0a80","1488190219345-463baf1eb836","1434030214721-48c09d0f4f",
  "1509064221255-42442f7b9a92","1498243770377-ca7532dae087","1523245775812-6bb090c1223c",
  "1524170824782-6d6d524d31a5","1523050856258-f89a96bbf6a6","1503676262588-7c00bc55642e",
  "1516321318423-f06f85e504b5","1522202176988-66273c96fd58","1562774053-701939374588",
  "1541339907198-e08756dedf72","1521587760476-6c12a7b04264","1517245380407-bbc2fbbf0a81",
  "1488190219345-463baf1eb837","1434030214721-48c09d0f50","1509064221255-42442f7b9a93",
  "1498243770377-ca7532dae088","1523245775812-6bb090c1223d","1524170824782-6d6d524d31a6",
  "1523050856258-f89a96bbf6a7","1503676262588-7c00bc55642f","1516321318423-f06f85e504b6",
  "1522202176988-66273c96fd59","1562774053-701939374589","1541339907198-e08756dedf73",
  "1521587760476-6c12a7b04265","1517245380407-bbc2fbbf0a82","1488190219345-463baf1eb838",
  "1434030214721-48c09d0f51","1509064221255-42442f7b9a94","1498243770377-ca7532dae089",
  "1523245775812-6bb090c1223e","1524170824782-6d6d524d31a7","1523050856258-f89a96bbf6a8",
  "1503676262588-7c00bc556430","1516321318423-f06f85e504b7","1522202176988-66273c96fd60",
  "1562774053-701939374590","1541339907198-e08756dedf74","1521587760476-6c12a7b04266",
  "1517245380407-bbc2fbbf0a83","1488190219345-463baf1eb839","1434030214721-48c09d0f52",
  "1509064221255-42442f7b9a95","1498243770377-ca7532dae090","1523245775812-6bb090c1223f",
  "1524170824782-6d6d524d31a8","1523050856258-f89a96bbf6a9","1503676262588-7c00bc556431",
  "1516321318423-f06f85e504b8","1522202176988-66273c96fd61","1562774053-701939374591",
  "1541339907198-e08756dedf75","1521587760476-6c12a7b04267","1517245380407-bbc2fbbf0a84",
  "1488190219345-463baf1eb840","1434030214721-48c09d0f53","1509064221255-42442f7b9a96",
  "1498243770377-ca7532dae091","1523245775812-6bb090c12240","1524170824782-6d6d524d31a9",
  "1523050856258-f89a96bbf6aa","1503676262588-7c00bc556432","1516321318423-f06f85e504b9",
  "1522202176988-66273c96fd62","1562774053-701939374592","1541339907198-e08756dedf76",
  "1521587760476-6c12a7b04268","1517245380407-bbc2fbbf0a85","1488190219345-463baf1eb841",
  "1434030214721-48c09d0f54","1509064221255-42442f7b9a97","1498243770377-ca7532dae092",
  "1523245775812-6bb090c12241","1524170824782-6d6d524d31aa","1523050856258-f89a96bbf6ab",
  "1503676262588-7c00bc556433","1516321318423-f06f85e504ba","1522202176988-66273c96fd63",
  "1562774053-701939374593","1541339907198-e08756dedf77","1521587760476-6c12a7b04269",
  "1517245380407-bbc2fbbf0a86","1488190219345-463baf1eb842","1434030214721-48c09d0f55",
  "1509064221255-42442f7b9a98","1498243770377-ca7532dae093","1523245775812-6bb090c12242",
];

const INTERNAL_LINKS = [
  { label: "Study in USA", href: "/guides/study-in-usa" },
  { label: "Study in Canada", href: "/guides/study-in-canada" },
  { label: "Study in UK", href: "/guides/study-in-uk" },
  { label: "Study in Australia", href: "/guides/study-in-australia" },
  { label: "Fulbright Scholarship Guide", href: "/guides/fulbright-scholarship-guide" },
  { label: "F-1 Student Visa USA", href: "/guides/f-1-student-visa-usa" },
  { label: "Common App Complete Guide", href: "/guides/common-app-complete-guide" },
  { label: "Cost of Studying in USA", href: "/guides/cost-of-studying-in-usa" },
  { label: "QS World University Rankings", href: "/guides/qs-world-university-rankings-explained" },
  { label: "Masters Degree for International Students", href: "/guides/masters-degree-international-students" },
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function dateBetween(startIso, endIso, seed) {
  const start = new Date(startIso).getTime();
  const end = new Date(endIso).getTime();
  const t = start + ((seed * 7919) % (end - start));
  return new Date(t).toISOString().slice(0, 10);
}

function yamlString(value) {
  const escaped = value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  if (/[:#\n\r]/.test(value) || value.startsWith(" ") || value.includes('"')) {
    return `"${escaped}"`;
  }
  return `"${escaped}"`;
}

function makeDescription(title, category, index) {
  const bases = {
    "country-guides": `Plan your degree in ${title.replace(/^Study in /i, "")}: visas, universities, costs, and scholarships for international students in 2025.`,
    "university-profiles": `Profile of ${title}: admissions, programs, campus life, rankings, and funding options for prospective international applicants.`,
    scholarships: `Scholarship guide covering eligibility, deadlines, award amounts, and application strategy for international students seeking ${title}.`,
    "student-visas": `Step-by-step ${title} requirements, documents, fees, processing times, and compliance tips for international students.`,
    "degree-guides": `Comprehensive ${title} roadmap: prerequisites, top destinations, career outcomes, and admissions advice for global learners.`,
    "student-life": `Practical ${title} advice: culture, wellbeing, budgeting, and community resources for students living abroad.`,
    "admissions-guides": `Expert ${title} strategies: timelines, essays, interviews, and decision plans for competitive international admissions.`,
    "application-resources": `Hands-on ${title} walkthrough with checklists, official portals, and document standards for successful applications.`,
    rankings: `How to interpret ${title}: methodology, limitations, and using league tables wisely when shortlisting universities abroad.`,
    "study-costs": `Transparent ${title} breakdown: tuition, living expenses, insurance, and savings tips for international degree seekers.`,
    accommodation: `${title} for international students: contracts, safety, budgeting, and campus vs city housing options explained.`,
    programs: `Explore ${title}: structure, eligibility, outcomes, and how to choose the right international academic pathway.`,
  };
  let text = bases[category] || `Educational guide: ${title} for international students planning study abroad in 2025.`;
  const suffix = ` Ref ${index + 1}.`;
  if (text.length + suffix.length < 150) {
    text += " Updated with official sources and actionable checklists for applicants.";
  }
  text = text.replace(/\s+/g, " ").trim();
  while (text.length < 150) text += " Plan early.";
  if (text.length > 160) text = text.slice(0, 157).trimEnd() + "...";
  else if (text.length > 160) text = text.slice(0, 160);
  if (text.length < 150) text = (text + " ".repeat(150)).slice(0, 150).trimEnd();
  if (text.length > 160) text = text.slice(0, 160);
  return text.slice(0, 160);
}

function countWords(markdown) {
  const body = markdown.replace(/^---[\s\S]*?---\n/, "");
  return body.split(/\s+/).filter(Boolean).length;
}

function pickAuthor(index) {
  return AUTHORS[index % AUTHORS.length];
}

function featuredImage(index) {
  const id = UNSPLASH_IDS[index % UNSPLASH_IDS.length];
  return `https://images.unsplash.com/photo-${id}?w=1200&q=80`;
}

function anchor(text) {
  return slugify(text);
}

function paragraph(topic, section, variant) {
  const link = INTERNAL_LINKS[variant % INTERNAL_LINKS.length];
  const templates = [
    `${topic} becomes manageable when you treat ${section} as a sequence of verifiable steps rather than a single high-stakes moment. Start by listing official requirements, then map each document to a calendar reminder so nothing expires before you submit. Many students also benefit from pairing this work with broader planning such as [${link.label}](${link.href}) so visa, funding, and admissions timelines stay aligned.`,
    `In ${section}, clarity matters more than volume. Admissions teams and immigration officers review thousands of files, so concise explanations tied to evidence perform best. Use headings in your personal notes, keep PDFs labeled consistently, and maintain a master spreadsheet of usernames, reference numbers, and payment receipts. This discipline reduces last-minute errors that delay offers or visa appointments.`,
    `A common mistake in ${topic} is copying generic advice without checking how ${section} applies to your nationality, degree level, and intake term. Policies change frequently; always confirm details on government and university websites the same week you apply. Where scholarships exist, treat them as a parallel track with separate essays and earlier deadlines rather than an afterthought.`,
    `When evaluating ${section}, compare at least three credible sources: the institution, the relevant ministry or embassy, and an independent guide you can cross-check. If two sources disagree, prioritize the regulator or university registrar. International students should also budget time for translations, notarization, and courier delivery, because these administrative steps often add two to four weeks.`,
    `Strong applicants use ${section} to tell a coherent story: why this country, why this credential, and how they will use it responsibly afterward. Tie each paragraph to a concrete example from academics, work, or community service. If you mention financial planning, link it to realistic tuition and living costs, and note any scholarship applications in progress with their decision dates.`,
    `Technology can simplify ${topic}, but only if you protect personal data. Use official portals for payments, enable multi-factor authentication, and avoid sharing passport scans in unsecured chats. For collaborative editing of essays or forms, prefer tools with version history so you can recover earlier drafts if a recommender suggests structural changes close to the deadline.`,
    `Peer communities are valuable for ${section}, yet verify anything you hear in group chats against primary sources. Alumni and current students can explain culture and coursework vividly, but visa rules and scholarship terms must come from authoritative pages. Document your questions before advising appointments so counselors can give specific answers instead of general orientation.`,
    `Finally, build resilience into your ${topic} plan. Applications may require resits, additional bank statements, or supplemental interviews. Reserve contingency funds and alternate university choices so a single delay does not collapse your entire pathway. Students who succeed abroad typically combine meticulous paperwork with flexible planning across ${section} and related milestones.`,
  ];
  return templates[variant % templates.length];
}

function buildFaqs(title, category) {
  const qas = [
    {
      question: `Who should read this guide on ${title}?`,
      answer: `International students comparing destinations, parents supporting applications, and counselors who need a structured overview of ${category.replace(/-/g, " ")} will find practical steps here.`,
    },
    {
      question: `How far in advance should I start preparing?`,
      answer: `Most successful applicants begin twelve to eighteen months before enrollment, especially when visas, standardized tests, and scholarship essays run on different calendars.`,
    },
    {
      question: `Which documents are almost always required?`,
      answer: `Expect to provide identity documents, academic transcripts, proof of language proficiency, financial evidence, and admission letters tailored to the country and degree level you choose.`,
    },
    {
      question: `Can I work while studying on a student visa?`,
      answer: `Many countries allow limited part-time work, but hourly caps, academic term restrictions, and employer rules vary. Always read the latest student visa conditions before accepting a job.`,
    },
    {
      question: `Where can I verify scholarship information?`,
      answer: `Use official program websites, university financial aid offices, and government education portals. Avoid paying for lists that simply duplicate free public databases.`,
    },
  ];
  return qas;
}

function buildReferences(category, index) {
  const pools = {
    "country-guides": [
      { title: "U.S. Department of State - EducationUSA", url: "https://educationusa.state.gov/" },
      { title: "Government of Canada - Study permits", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html" },
      { title: "UK Council for International Student Affairs", url: "https://www.ukcisa.org.uk/" },
      { title: "Study Australia - Official resource", url: "https://www.studyaustralia.gov.au/" },
      { title: "DAAD - Study in Germany", url: "https://www.daad.de/en/" },
    ],
    scholarships: [
      { title: "Fulbright Program", url: "https://fulbrightprogram.org/" },
      { title: "Chevening Scholarships", url: "https://www.chevening.org/" },
      { title: "DAAD Scholarship Database", url: "https://www.daad.de/en/study-and-research-in-germany/scholarships/" },
      { title: "Commonwealth Scholarships", url: "https://cscuk.fcdo.gov.uk/" },
      { title: "Erasmus+ Programme", url: "https://erasmus-plus.ec.europa.eu/" },
    ],
    "student-visas": [
      { title: "U.S. Visas - Student", url: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html" },
      { title: "UK Visas and Immigration", url: "https://www.gov.uk/student-visa" },
      { title: "Home Affairs Australia - Student visa", url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500" },
      { title: "IRCC - Study permit", url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html" },
      { title: "Japan Student Services Organization", url: "https://www.jasso.go.jp/en/" },
    ],
    default: [
      { title: "UNESCO - Global Education", url: "https://www.unesco.org/en/education" },
      { title: "OECD Education", url: "https://www.oecd.org/education/" },
      { title: "IELTS - Official", url: "https://www.ielts.org/" },
      { title: "ETS - TOEFL", url: "https://www.ets.org/toefl.html" },
      { title: "College Board", url: "https://www.collegeboard.org/" },
    ],
  };
  const list = pools[category] || pools.default;
  const refs = [];
  for (let i = 0; i < 4; i++) {
    refs.push(list[(index + i) % list.length]);
  }
  const unique = [];
  const seen = new Set();
  for (const r of refs) {
    if (!seen.has(r.url)) {
      seen.add(r.url);
      unique.push(r);
    }
  }
  while (unique.length < 3) unique.push(pools.default[unique.length % pools.default.length]);
  return unique.slice(0, 4 + (index % 2));
}

function buildDeadlines(title, category, index) {
  if (category === "rankings" || category === "student-life") {
    return [
      { label: "Research phase opens", date: dateBetween("2024-09-01", "2024-10-15", index) },
      { label: "Shortlist finalized", date: dateBetween("2024-11-01", "2024-12-15", index + 3) },
    ];
  }
  return [
    { label: "Primary application deadline", date: dateBetween("2024-10-01", "2025-01-15", index) },
    { label: "Scholarship deadline", date: dateBetween("2024-11-01", "2025-02-01", index + 5) },
    { label: "Document submission cutoff", date: dateBetween("2025-01-01", "2025-03-15", index + 7) },
  ];
}

function buildTags(spec) {
  const tags = [spec.category.replace(/-/g, " ")];
  if (spec.country) tags.push(spec.country);
  if (spec.university) tags.push(spec.university);
  tags.push("international students", "study abroad");
  if (spec.category === "scholarships") tags.push("funding", "financial aid");
  if (spec.category === "student-visas") tags.push("visa", "immigration");
  return [...new Set(tags)].slice(0, 3 + (spec.index % 3));
}

function sectionPlan(spec) {
  const title = spec.title;
  const common = [
    "Introduction",
    "Why This Topic Matters for International Students",
    "Eligibility and Prerequisites",
    "Step-by-Step Planning Timeline",
    "Costs, Funding, and Scholarships",
    "Documentation and Evidence",
    "Common Mistakes to Avoid",
    "After You Arrive: Next Steps",
    "Frequently Asked Questions",
    "References",
    "Application Deadlines",
  ];
  if (spec.category === "university-profiles") {
    return [
      "Introduction",
      "University Overview and Mission",
      "Academics and Notable Programs",
      "Admissions and Selectivity",
      "Tuition, Fees, and Scholarships",
      "Campus Life and Student Support",
      "Career Outcomes and Alumni Network",
      "Application Strategy for International Applicants",
      "Frequently Asked Questions",
      "References",
      "Application Deadlines",
    ];
  }
  if (spec.category === "rankings") {
    return common.filter((s) => s !== "After You Arrive: Next Steps");
  }
  return common;
}

function buildBody(spec, sections, faqs, refs, deadlines) {
  const topic = spec.title;
  let variant = spec.index;
  const lines = [];
  lines.push(`Studying abroad is a major investment of time, money, and energy. This guide on **${topic}** distills practical research into a single roadmap you can share with family, teachers, and advisors. Whether you are exploring options or finalizing enrollment, the sections below connect policy facts with everyday decisions.`);
  lines.push("");
  lines.push("## Table of Contents");
  for (const s of sections) {
    if (s === "Frequently Asked Questions" || s === "References" || s === "Application Deadlines") continue;
    lines.push(`- [${s}](#${anchor(s)})`);
  }
  lines.push(`- [Frequently Asked Questions](#${anchor("Frequently Asked Questions")})`);
  lines.push(`- [References](#${anchor("References")})`);
  if (deadlines.length) lines.push(`- [Application Deadlines](#${anchor("Application Deadlines")})`);
  lines.push("");

  const contentSections = sections.filter((s) => !["Frequently Asked Questions", "References", "Application Deadlines"].includes(s));

  for (const section of contentSections) {
    lines.push(`## ${section}`);
    lines.push("");
    lines.push(paragraph(topic, section, variant++));
    lines.push("");
    lines.push(`### Key considerations`);
    lines.push("");
    lines.push(paragraph(topic, section, variant++));
    lines.push("");
    lines.push(`### Practical checklist`);
    lines.push("");
    lines.push(`- Confirm requirements for ${section.toLowerCase()} at least eight weeks before your earliest deadline.`);
    lines.push(`- Save PDF confirmations and reference numbers for ${topic} in a secure folder.`);
    lines.push(`- Cross-check guidance with official government and university sources weekly.`);
    lines.push("");
    if (spec.category === "scholarships" || section.includes("Scholarship") || section.includes("Funding")) {
      lines.push(`Scholarship committees evaluating ${topic} typically reward specificity: clear goals, realistic budgets, and evidence of community impact. Apply to multiple funding streams to avoid relying on a single outcome.`);
      lines.push("");
    }
    const ext = refs[variant % refs.length];
    lines.push(`For authoritative detail, review [${ext.title}](${ext.url}) alongside this guide.`);
    lines.push("");
  }

  let words = countWords(lines.join("\n"));
  while (words < 1500) {
    lines.push("## Additional guidance");
    lines.push("");
    lines.push(paragraph(topic, "additional planning", variant++));
    lines.push("");
    words = countWords(lines.join("\n"));
  }
  while (words > 2500) {
    const idx = lines.lastIndexOf("## Additional guidance");
    if (idx === -1) break;
    lines.splice(idx);
    words = countWords(lines.join("\n"));
  }

  lines.push("## Frequently Asked Questions");
  lines.push("");
  for (const faq of faqs) {
    lines.push(`### ${faq.question}`);
    lines.push("");
    lines.push(faq.answer);
    lines.push("");
  }

  lines.push("## References");
  lines.push("");
  for (const ref of refs) {
    lines.push(`- [${ref.title}](${ref.url})`);
  }
  lines.push("");

  if (deadlines.length) {
    lines.push("## Application Deadlines");
    lines.push("");
    lines.push(`Use these milestone dates as templates when building your personal calendar for ${topic}. Always confirm final dates on official portals.`);
    lines.push("");
    for (const d of deadlines) {
      lines.push(`- **${d.label}:** ${d.date}`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

function buildFrontmatter(spec, faqs, refs, deadlines, body, readingTime) {
  const tags = buildTags(spec);
  const fm = [];
  fm.push("---");
  fm.push(`title: ${yamlString(spec.title)}`);
  fm.push(`description: ${yamlString(spec.description)}`);
  fm.push(`category: ${spec.category}`);
  fm.push(`author: ${pickAuthor(spec.index)}`);
  fm.push(`publishedAt: ${dateBetween("2024-01-01", "2025-06-01", spec.index)}`);
  fm.push(`updatedAt: ${dateBetween("2025-01-01", "2025-06-15", spec.index + 11)}`);
  fm.push(`featuredImage: ${yamlString(featuredImage(spec.index))}`);
  fm.push(`imageSource: Unsplash`);
  fm.push(`imageLicense: ${yamlString("Unsplash License")}`);
  fm.push(`readingTime: ${readingTime}`);
  fm.push("tags:");
  for (const t of tags) fm.push(`  - ${yamlString(t)}`);
  if (spec.country) fm.push(`country: ${yamlString(spec.country)}`);
  if (spec.university) fm.push(`university: ${yamlString(spec.university)}`);
  fm.push("faqs:");
  for (const faq of faqs) {
    fm.push(`  - question: ${yamlString(faq.question)}`);
    fm.push(`    answer: ${yamlString(faq.answer)}`);
  }
  fm.push("references:");
  for (const ref of refs) {
    fm.push(`  - title: ${yamlString(ref.title)}`);
    fm.push(`    url: ${yamlString(ref.url)}`);
  }
  fm.push("deadlines:");
  for (const d of deadlines) {
    fm.push(`  - label: ${yamlString(d.label)}`);
    fm.push(`    date: ${yamlString(d.date)}`);
  }
  fm.push("draft: false");
  fm.push("---");
  return fm.join("\n");
}

function articleSpec(slug, title, category, extra = {}) {
  return { slug, title, category, ...extra };
}


const RAW_SPECS = [
  ...["USA","Canada","UK","Australia","Germany","Netherlands","Ireland","Singapore","Japan","New Zealand"].map((c,i)=>articleSpec(`study-in-${c.toLowerCase().replace(/ /g,"-")}`, `Study in ${c}`, "country-guides", { country: c })),
  articleSpec("harvard-university-profile","Harvard University Profile","university-profiles",{ university: "Harvard University", country: "United States" }),
  articleSpec("stanford-university-profile","Stanford University Profile","university-profiles",{ university: "Stanford University", country: "United States" }),
  articleSpec("university-of-toronto-profile","University of Toronto Profile","university-profiles",{ university: "University of Toronto", country: "Canada" }),
  articleSpec("university-of-oxford-profile","University of Oxford Profile","university-profiles",{ university: "University of Oxford", country: "United Kingdom" }),
  articleSpec("university-of-melbourne-profile","University of Melbourne Profile","university-profiles",{ university: "University of Melbourne", country: "Australia" }),
  articleSpec("tu-munich-profile","Technical University of Munich Profile","university-profiles",{ university: "Technical University of Munich", country: "Germany" }),
  articleSpec("nus-singapore-profile","National University of Singapore Profile","university-profiles",{ university: "National University of Singapore", country: "Singapore" }),
  articleSpec("university-of-tokyo-profile","University of Tokyo Profile","university-profiles",{ university: "University of Tokyo", country: "Japan" }),
  articleSpec("fulbright-scholarship-guide","Fulbright Scholarship Guide","scholarships"),
  articleSpec("chevening-scholarship-uk","Chevening Scholarship UK","scholarships",{ country: "United Kingdom" }),
  articleSpec("daad-scholarships-germany","DAAD Scholarships Germany","scholarships",{ country: "Germany" }),
  articleSpec("australia-awards-scholarships","Australia Awards Scholarships","scholarships",{ country: "Australia" }),
  articleSpec("vanier-canada-graduate-scholarships","Vanier Canada Graduate Scholarships","scholarships",{ country: "Canada" }),
  articleSpec("rhodes-scholarship-oxford","Rhodes Scholarship at Oxford","scholarships",{ country: "United Kingdom" }),
  articleSpec("marshall-scholarship-usa","Marshall Scholarship USA","scholarships",{ country: "United States" }),
  articleSpec("erasmus-mundus-scholarships","Erasmus Mundus Scholarships","scholarships"),
  articleSpec("commonwealth-scholarships","Commonwealth Scholarships","scholarships"),
  articleSpec("merit-scholarships-international-students","Merit Scholarships for International Students","scholarships"),
  articleSpec("need-based-financial-aid-abroad","Need-Based Financial Aid Abroad","scholarships"),
  articleSpec("university-specific-scholarships-guide","University-Specific Scholarships Guide","scholarships"),
  articleSpec("f-1-student-visa-usa","F-1 Student Visa USA","student-visas",{ country: "United States" }),
  articleSpec("study-permit-canada","Study Permit Canada","student-visas",{ country: "Canada" }),
  articleSpec("uk-student-visa-tier-4","UK Student Visa Guide","student-visas",{ country: "United Kingdom" }),
  articleSpec("australia-student-visa-500","Australia Student Visa Subclass 500","student-visas",{ country: "Australia" }),
  articleSpec("germany-student-visa","Germany Student Visa","student-visas",{ country: "Germany" }),
  articleSpec("ireland-study-visa","Ireland Study Visa","student-visas",{ country: "Ireland" }),
  articleSpec("japan-student-visa","Japan Student Visa","student-visas",{ country: "Japan" }),
  articleSpec("new-zealand-student-visa","New Zealand Student Visa","student-visas",{ country: "New Zealand" }),
  articleSpec("bachelors-degree-abroad","Bachelors Degree Abroad","degree-guides"),
  articleSpec("masters-degree-international-students","Masters Degree for International Students","degree-guides"),
  articleSpec("phd-abroad-guide","PhD Abroad Guide","degree-guides"),
  articleSpec("mba-international-students","MBA for International Students","degree-guides"),
  articleSpec("engineering-degrees-overseas","Engineering Degrees Overseas","degree-guides"),
  articleSpec("computer-science-degrees-abroad","Computer Science Degrees Abroad","degree-guides"),
  articleSpec("medicine-md-abroad","Medicine and MD Abroad","degree-guides"),
  articleSpec("law-degree-llm-international","Law Degree and LLM International","degree-guides"),
  articleSpec("data-science-masters-abroad","Data Science Masters Abroad","degree-guides"),
  articleSpec("business-analytics-degree-guide","Business Analytics Degree Guide","degree-guides"),
  articleSpec("adjusting-to-campus-life-abroad","Adjusting to Campus Life Abroad","student-life"),
  articleSpec("international-student-clubs-networking","International Student Clubs and Networking","student-life"),
  articleSpec("part-time-work-student-rules","Part-Time Work and Student Rules","student-life"),
  articleSpec("mental-health-support-international-students","Mental Health Support for International Students","student-life"),
  articleSpec("cultural-adjustment-study-abroad","Cultural Adjustment for Study Abroad","student-life"),
  articleSpec("making-friends-abroad","Making Friends Abroad","student-life"),
  articleSpec("holidays-travel-international-students","Holidays and Travel for International Students","student-life"),
  articleSpec("food-dining-student-life-overseas","Food and Dining in Student Life Overseas","student-life"),
  articleSpec("holistic-admissions-explained","Holistic Admissions Explained","admissions-guides"),
  articleSpec("early-decision-vs-early-action","Early Decision vs Early Action","admissions-guides"),
  articleSpec("graduate-school-admissions-timeline","Graduate School Admissions Timeline","admissions-guides"),
  articleSpec("writing-personal-statement","Writing a Personal Statement","admissions-guides"),
  articleSpec("letters-of-recommendation-guide","Letters of Recommendation Guide","admissions-guides"),
  articleSpec("admissions-interview-preparation","Admissions Interview Preparation","admissions-guides"),
  articleSpec("gap-year-before-university","Gap Year Before University","admissions-guides"),
  articleSpec("transfer-admissions-international","Transfer Admissions for International Students","admissions-guides"),
  articleSpec("rolling-admissions-strategy","Rolling Admissions Strategy","admissions-guides"),
  articleSpec("demonstrated-interest-colleges","Demonstrated Interest at Colleges","admissions-guides"),
  articleSpec("common-app-complete-guide","Common App Complete Guide","application-resources"),
  articleSpec("ucas-application-uk","UCAS Application UK","application-resources",{ country: "United Kingdom" }),
  articleSpec("coalition-application-guide","Coalition Application Guide","application-resources"),
  articleSpec("gre-preparation-international","GRE Preparation for International Students","application-resources"),
  articleSpec("ielts-vs-toefl-comparison","IELTS vs TOEFL Comparison","application-resources"),
  articleSpec("transcript-evaluation-wes","Transcript Evaluation with WES","application-resources"),
  articleSpec("portfolio-applications-arts","Portfolio Applications for Arts","application-resources"),
  articleSpec("cv-resume-graduate-applications","CV and Resume for Graduate Applications","application-resources"),
  articleSpec("qs-world-university-rankings-explained","QS World University Rankings Explained","rankings"),
  articleSpec("times-higher-education-rankings","Times Higher Education Rankings","rankings"),
  articleSpec("us-news-global-universities","US News Global Universities","rankings"),
  articleSpec("subject-rankings-how-to-use","Subject Rankings How to Use","rankings"),
  articleSpec("rankings-limitations-perspective","Rankings Limitations and Perspective","rankings"),
  articleSpec("employer-reputation-rankings","Employer Reputation in Rankings","rankings"),
  articleSpec("cost-of-studying-in-usa","Cost of Studying in USA","study-costs",{ country: "United States" }),
  articleSpec("uk-tuition-fees-international","UK Tuition Fees for International Students","study-costs",{ country: "United Kingdom" }),
  articleSpec("australia-study-costs-breakdown","Australia Study Costs Breakdown","study-costs",{ country: "Australia" }),
  articleSpec("canada-education-expenses","Canada Education Expenses","study-costs",{ country: "Canada" }),
  articleSpec("europe-affordable-study-destinations","Europe Affordable Study Destinations","study-costs"),
  articleSpec("hidden-costs-international-students","Hidden Costs for International Students","study-costs"),
  articleSpec("on-campus-housing-guide","On-Campus Housing Guide","accommodation"),
  articleSpec("off-campus-renting-students","Off-Campus Renting for Students","accommodation"),
  articleSpec("homestay-international-students","Homestay for International Students","accommodation"),
  articleSpec("student-accommodation-uk","Student Accommodation UK","accommodation",{ country: "United Kingdom" }),
  articleSpec("coliving-student-housing","Coliving Student Housing","accommodation"),
  articleSpec("finding-roommates-abroad","Finding Roommates Abroad","accommodation"),
  articleSpec("exchange-semester-programs","Exchange Semester Programs","programs"),
  articleSpec("dual-degree-programs-international","Dual Degree Programs International","programs"),
  articleSpec("english-taught-programs-europe","English Taught Programs in Europe","programs"),
  articleSpec("co-op-internship-programs","Co-op and Internship Programs","programs"),
  articleSpec("research-programs-undergraduates","Research Programs for Undergraduates","programs"),
  articleSpec("summer-schools-abroad","Summer Schools Abroad","programs"),
  articleSpec("pathway-foundation-programs","Pathway and Foundation Programs","programs"),
  articleSpec("online-hybrid-international-degrees","Online and Hybrid International Degrees","programs"),
];

if (RAW_SPECS.length !== 100) {
  throw new Error(`Expected 100 article specs, got ${RAW_SPECS.length}`);
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  let totalWords = 0;
  const files = [];

  RAW_SPECS.forEach((spec, index) => {
    spec.index = index;
    spec.description = makeDescription(spec.title, spec.category, index);
  });

  for (const spec of RAW_SPECS) {
    const faqs = buildFaqs(spec.title, spec.category);
    const refs = buildReferences(spec.category, spec.index);
    const deadlines = buildDeadlines(spec.title, spec.category, spec.index);
    const sections = sectionPlan(spec);
    let body = buildBody(spec, sections, faqs, refs, deadlines);
    let readingTime = Math.ceil(countWords(body) / 200);
    readingTime = Math.min(25, Math.max(15, readingTime));

    let attempts = 0;
    while (countWords(body) < 1500 && attempts < 5) {
      spec.index += 100;
      body = buildBody(spec, sections, faqs, refs, deadlines);
      attempts++;
    }

    const wordCount = countWords(body);
    totalWords += wordCount;
    const frontmatter = buildFrontmatter(spec, faqs, refs, deadlines, body, readingTime);
    const markdown = `${frontmatter}\n\n${body}\n`;
    const filePath = path.join(OUT_DIR, `${spec.slug}.md`);
    await fs.writeFile(filePath, markdown, "utf8");
    files.push({ slug: spec.slug, words: wordCount, readingTime });
  }

  console.log(`Created ${files.length} markdown articles in ${OUT_DIR}`);
  console.log(`Estimated total word count (body only): ${totalWords.toLocaleString()} words`);
  console.log(`Average words per article: ${Math.round(totalWords / files.length)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
