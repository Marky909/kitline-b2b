import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..', '..');

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function readSnippet(relPath, startLine = 1, endLine = 65) {
  const full = path.join(rootDir, relPath);
  const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/);
  return escapeHtml(lines.slice(startLine - 1, endLine).join('\n'));
}

const vitestOutput = escapeHtml(`RUN  v2.1.9 C:/Users/Mark/.gemini/antigravity/scratch/kitline-b2b

 ✓ tests/workflow.test.ts > domain/workflow > enforces valid company onboarding transitions
 ✓ tests/workflow.test.ts > domain/workflow > enforces valid order lifecycle transitions
 ✓ tests/workflow.test.ts > domain/workflow > enforces valid RFQ quote transitions
 ✓ tests/csv.test.ts > domain/csv > strips header, normalizes SKU case, and aggregates duplicates
 ✓ tests/csv.test.ts > domain/csv > reports line-level errors without discarding valid entries
 ✓ tests/validation.test.ts > domain/validation > accepts a valid wholesale company registration
 ✓ tests/validation.test.ts > domain/validation > rejects invalid tax IDs and weak passwords
 ✓ tests/validation.test.ts > domain/validation > rejects orders with empty items or non-positive quantities
 ✓ tests/pricing.test.ts > domain/pricing (6-tier bulk model) > defines all 6 flexible Alibaba-style bulk tiers
 ✓ tests/pricing.test.ts > domain/pricing (6-tier bulk model) > resolves exact unit price across 10, 50, 100, 200, 500, and 1,000+ pcs
 ✓ tests/pricing.test.ts > domain/pricing (6-tier bulk model) > reports the next unlockable bulk tier accurately
 ✓ tests/pricing.test.ts > domain/pricing (6-tier bulk model) > blocks checkout when combined product quantity is below MOQ
 ✓ tests/pricing.test.ts > domain/pricing (6-tier bulk model) > computes VAT (13%) and free shipping threshold cleanly at 100 pcs
 ✓ tests/pricing.test.ts > domain/pricing (6-tier bulk model) > computes positive retail margin percentage
 ✓ tests/recommendations.test.ts > domain/recommendations > scores similar kits by league, collection, era, and kit type without returning target
 ✓ tests/recommendations.test.ts > domain/recommendations > returns comparable margin band jerseys excluding target
 ✓ tests/recommendations.test.ts > domain/recommendations > ranks frequently ordered together products from historical orders
 ✓ tests/recommendations.test.ts > domain/recommendations > falls back gracefully when order history is empty (cold start)

 Test Files  5 passed (5)
      Tests  18 passed (18)
   Duration  4.66s (transform 372ms, setup 0ms, collect 726ms, tests 31ms)`);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>RetroKit B2B — B.Sc. CSIT Sixth Semester E-Commerce Project Report</title>
  <style>
    @page {
      size: A4;
      margin: 18mm 16mm 18mm 18mm;
    }
    * { box-sizing: border-box; }
    body {
      font-family: Georgia, "Times New Roman", serif;
      color: #111827;
      background: #e5e7eb;
      margin: 0;
      padding: 20px 0 60px;
      font-size: 10.8pt;
      line-height: 1.58;
    }
    .toolbar {
      position: fixed;
      top: 14px;
      right: 18px;
      z-index: 999;
      display: flex;
      gap: 8px;
    }
    .toolbar button {
      background: #0a0a0a;
      color: #d4ff00;
      border: 2px solid #0a0a0a;
      padding: 10px 18px;
      font-family: Arial, sans-serif;
      font-weight: 700;
      font-size: 12px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
    }
    .toolbar button:hover { background: #d4ff00; color: #0a0a0a; }
    .sheet {
      width: 210mm;
      min-height: 297mm;
      margin: 0 auto 18px;
      background: #ffffff;
      padding: 20mm 18mm;
      box-shadow: 0 4px 20px rgba(0,0,0,0.12);
      position: relative;
      page-break-after: always;
    }
    .sheet:last-of-type { page-break-after: auto; }
    .running-head {
      font-family: Arial, sans-serif;
      font-size: 7.8pt;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #6b7280;
      border-bottom: 1px solid #d1d5db;
      padding-bottom: 4px;
      margin-bottom: 16px;
      display: flex;
      justify-content: space-between;
    }
    .cover-box {
      border: 4px double #0a0a0a;
      min-height: 242mm;
      padding: 14mm 12mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-align: center;
    }
    .cover-box h1 { font-size: 25pt; letter-spacing: 0.05em; margin: 4px 0; border: none; padding: 0; }
    .cover-box h2 { font-size: 14pt; font-weight: 600; color: #374151; margin: 4px 0; border: none; padding: 0; }
    .cover-pill {
      display: inline-block;
      background: #d4ff00;
      border: 2px solid #0a0a0a;
      padding: 6px 14px;
      font-family: Arial, sans-serif;
      font-weight: 800;
      font-size: 9.5pt;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      margin-bottom: 14px;
    }
    .cover-title {
      font-size: 32pt;
      font-weight: 800;
      letter-spacing: 0.04em;
      border-top: 3px solid #0a0a0a;
      border-bottom: 3px solid #0a0a0a;
      padding: 14px 10px;
      margin: 10px 0 12px;
    }
    h1.chapter {
      font-size: 17.5pt;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      border-bottom: 2.5px solid #0a0a0a;
      padding-bottom: 6px;
      margin: 0 0 14px;
    }
    h1.chapter .ch-num {
      display: block;
      font-family: Arial, sans-serif;
      font-size: 9pt;
      letter-spacing: 0.18em;
      color: #4b5563;
      margin-bottom: 2px;
    }
    h2 {
      font-size: 12.6pt;
      margin: 16px 0 6px;
      border-left: 4px solid #0a0a0a;
      padding-left: 8px;
    }
    h3 { font-size: 10.8pt; margin: 12px 0 4px; color: #1f2937; }
    p { margin: 6px 0 8px; text-align: justify; }
    ul, ol { margin: 6px 0 10px; padding-left: 20px; }
    li { margin-bottom: 4px; }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 10px 0 8px;
      font-size: 8.6pt;
      break-inside: avoid;
    }
    th, td {
      border: 1px solid #1f2937;
      padding: 5px 6px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #111827;
      color: #ffffff;
      font-family: Arial, sans-serif;
      font-size: 7.8pt;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }
    th code {
      background: transparent;
      color: #d4ff00;
      padding: 0;
    }
    tr:nth-child(even) td { background: #f9fafb; }
    .toc-row {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px dotted #9ca3af;
      padding: 2.5px 0;
      font-size: 9.8pt;
    }
    .toc-row.major { font-weight: 700; margin-top: 7px; border-bottom: 1px solid #374151; }
    .toc-row.indent { padding-left: 18px; font-size: 9.3pt; }
    .diagram-card {
      border: 2px solid #0a0a0a;
      background: #ffffff;
      padding: 14px;
      margin: 12px 0 6px;
      text-align: center;
      overflow: hidden;
      position: relative;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .diagram-card svg {
      max-width: 100% !important;
      height: auto !important;
      display: block;
      margin: 0 auto;
    }
    .diagram-card.tall svg {
      max-height: 190mm !important;
    }
    .shot-card {
      border: 2px solid #0a0a0a;
      background: #f4f4f5;
      padding: 6px;
      margin: 10px 0 4px;
      text-align: center;
      break-inside: avoid;
    }
    .shot-card img {
      max-width: 100%;
      max-height: 190mm;
      height: auto;
      display: block;
      margin: 0 auto;
      border: 1px solid #d1d5db;
    }
    .shot-pair {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      margin: 12px 0 4px;
      break-inside: avoid;
    }
    .shot-pair .shot-card img { max-height: 120mm; }
    .caption {
      font-size: 8.8pt;
      font-style: italic;
      color: #374151;
      text-align: center;
      margin: 4px 0 14px;
    }
    pre {
      background: #f4f4f5;
      border: 1px solid #1f2937;
      border-left: 4px solid #0a0a0a;
      padding: 9px 11px;
      font-family: Consolas, "Courier New", monospace;
      font-size: 7.4pt;
      line-height: 1.42;
      overflow-x: hidden;
      white-space: pre-wrap;
      word-break: break-word;
      break-inside: avoid;
      margin: 8px 0 6px;
    }
    pre.cli {
      background: #0f172a;
      color: #e5e7eb;
      border-left: 4px solid #d4ff00;
      font-size: 7.2pt;
    }
    code {
      font-family: Consolas, "Courier New", monospace;
      font-size: 8.8pt;
      background: #f3f4f6;
      padding: 0 3px;
    }
    .sig-box { margin-top: 52px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; text-align: center; }
    .sig-line { border-top: 1.5px solid #0a0a0a; padding-top: 6px; font-size: 9.5pt; }
    .badge-pass { background: #dcfce7; color: #166534; font-family: Arial, sans-serif; font-weight: 700; font-size: 7.6pt; padding: 2px 6px; border: 1px solid #166534; display: inline-block; }
    .badge-info { background: #fef9c3; color: #854d0e; font-family: Arial, sans-serif; font-weight: 700; font-size: 7.6pt; padding: 2px 6px; border: 1px solid #854d0e; display: inline-block; }
    @media print {
      @page { size: A4; margin: 14mm 14mm 14mm 16mm; }
      body { background: #ffffff; padding: 0; font-size: 9.8pt; line-height: 1.48; }
      .toolbar { display: none !important; }
      .sheet {
        width: auto;
        min-height: 0;
        box-shadow: none;
        margin: 0;
        padding: 0;
        page-break-after: always;
      }
      .sheet:last-of-type { page-break-after: auto; }
      .cover-box { min-height: 255mm; }
      .diagram-card.tall .mermaid svg { max-height: 185mm; }
      .shot-card img { max-height: 195mm; }
      .shot-pair .shot-card img { max-height: 120mm; }
      pre { font-size: 6.9pt; line-height: 1.36; }
      pre.cli { font-size: 6.7pt; }
      table { font-size: 8.1pt; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button onclick="window.print()">Print / Save as PDF (A4)</button>
  </div>

  <!-- PAGE 1: COVER PAGE -->
  <section class="sheet">
    <div class="cover-box">
      <div>
        <h1>TRIBHUVAN UNIVERSITY</h1>
        <h2>Institute of Science and Technology</h2>
        <p style="text-align:center; margin-top:10px; font-size:11pt;">
          <strong>Department of Computer Science and Information Technology</strong><br/>
          [College Name — Tribhuvan University Affiliated Campus]<br/>
          Kathmandu, Nepal
        </p>
      </div>

      <div>
        <span class="cover-pill">B.Sc. CSIT · Sixth Semester · E-Commerce Project Report</span>
        <div class="cover-title">RETROKIT B2B</div>
        <h2 style="font-size:13pt;">A Full-Stack Neo-Brutalist B2B Wholesale Retro Jersey<br/>E-Commerce Platform</h2>
        <p style="text-align:center; font-size:9.8pt; margin-top:16px;">
          <strong>Production URL:</strong> <a href="https://kitline-b2b.vercel.app">https://kitline-b2b.vercel.app</a><br/>
          <strong>GitHub Repository:</strong> <a href="https://github.com/Marky909/kitline-b2b">https://github.com/Marky909/kitline-b2b</a>
        </p>
      </div>

      <div>
        <p style="text-align:center; font-family:Arial,sans-serif; font-size:9.5pt; letter-spacing:0.12em;"><strong>SUBMITTED BY</strong></p>
        <table style="max-width:440px; margin:6px auto 18px; font-size:10pt;">
          <thead><tr><th style="width:45px;">S.N.</th><th>Student Name</th><th style="width:110px;">Roll No.</th></tr></thead>
          <tbody>
            <tr><td>1</td><td><strong>Mark Dangal</strong></td><td><code>80010314</code></td></tr>
            <tr><td>2</td><td><strong>Ashok Kumar Yadav</strong></td><td><code>80010295</code></td></tr>
            <tr><td>3</td><td><strong>Nishant Nepal</strong></td><td><code>80010321</code></td></tr>
          </tbody>
        </table>
        <p style="text-align:center; font-size:10.5pt;">
          <strong>Submitted To:</strong> [Supervisor Name, Designation]<br/>
          <strong>Academic Term:</strong> B.Sc. CSIT Sixth Semester · December 2026
        </p>
      </div>
    </div>
  </section>

  <!-- PAGE 2: SUPERVISOR RECOMMENDATION -->
  <section class="sheet">
    <div class="running-head"><span>RetroKit B2B — Project Report</span><span>Front Matter · ii</span></div>
    <h1 class="chapter">Supervisor Recommendation</h1>
    <p style="margin-top:26px;">
      I hereby recommend that this project report entitled <strong>&ldquo;RetroKit B2B: A Full-Stack Neo-Brutalist B2B Wholesale Retro Jersey E-Commerce Platform&rdquo;</strong>, prepared under my supervision by:
    </p>
    <table style="max-width:460px; margin:20px 0;">
      <thead><tr><th>S.N.</th><th>Student Name</th><th>Roll No.</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Mark Dangal</td><td>80010314</td></tr>
        <tr><td>2</td><td>Ashok Kumar Yadav</td><td>80010295</td></tr>
        <tr><td>3</td><td>Nishant Nepal</td><td>80010321</td></tr>
      </tbody>
    </table>
    <p>
      in partial fulfillment of the requirements for the <strong>Sixth Semester B.Sc. CSIT (E-Commerce)</strong> course laboratory and project evaluation, be processed for further evaluation by the Department of Computer Science and Information Technology.
    </p>
    <p>
      To the best of my knowledge, the system implemented by the team — including its pure domain pricing engine, PostgreSQL Row-Level Security schema, rule-based recommendation algorithms, Khalti ePayment v2 and Cash on Delivery checkout pipeline, subtle SEO architecture, automated unit test suite, and live cloud deployment — represents genuine and original academic work.
    </p>
    <div style="margin-top:110px; width:260px;">
      <div class="sig-line">
        <strong>[Supervisor Name]</strong><br/>
        Project Supervisor<br/>
        Department of CSIT<br/>
        [College Name]<br/>
        Date: _____ / _____ / 2026
      </div>
    </div>
  </section>

  <!-- PAGE 3: CERTIFICATE OF APPROVAL -->
  <section class="sheet">
    <div class="running-head"><span>RetroKit B2B — Project Report</span><span>Front Matter · iii</span></div>
    <h1 class="chapter">Certificate of Approval</h1>
    <p style="margin-top:28px;">
      The undersigned certify that they have read and recommended to the Department of Computer Science and Information Technology for acceptance the project report entitled <strong>&ldquo;RetroKit B2B: A Full-Stack Neo-Brutalist B2B Wholesale Retro Jersey E-Commerce Platform&rdquo;</strong>, submitted by <strong>Mark Dangal (80010314)</strong>, <strong>Ashok Kumar Yadav (80010295)</strong>, and <strong>Nishant Nepal (80010321)</strong> in partial fulfillment of the requirements for the degree of <strong>Bachelor of Science in Computer Science and Information Technology (B.Sc. CSIT)</strong>.
    </p>
    <p style="margin-top:18px;">
      The team successfully demonstrated the deployed production web application (<strong>https://kitline-b2b.vercel.app</strong>), explained its architecture, database schema, security controls, recommendation logic, and automated testing results during evaluation.
    </p>

    <div class="sig-box" style="margin-top:130px;">
      <div class="sig-line">
        <strong>[Supervisor Name]</strong><br/>
        Project Supervisor<br/>
        Department of CSIT
      </div>
      <div class="sig-line">
        <strong>[HOD Name]</strong><br/>
        Head of Department<br/>
        Department of CSIT
      </div>
      <div class="sig-line">
        <strong>[External Examiner]</strong><br/>
        External Examiner<br/>
        Tribhuvan University
      </div>
    </div>
    <p style="text-align:center; margin-top:60px; font-size:10pt;">Date of Approval: _____ / _____ / 2026</p>
  </section>

  <!-- PAGE 4: ACKNOWLEDGEMENT -->
  <section class="sheet">
    <div class="running-head"><span>RetroKit B2B — Project Report</span><span>Front Matter · iv</span></div>
    <h1 class="chapter">Acknowledgement</h1>
    <p style="margin-top:24px;">
      We take this opportunity to express our heartfelt gratitude to the <strong>Department of Computer Science and Information Technology</strong> and our esteemed project supervisor for providing guidance, thoughtful critique, and academic direction throughout every phase of the <strong>RetroKit B2B</strong> project.
    </p>
    <p>
      Our sincere appreciation also goes to the Head of Department and all faculty members of the Sixth Semester B.Sc. CSIT program whose lectures in E-Commerce, Software Engineering, Web Technology, and Database Management Systems directly shaped the architectural discipline of this platform.
    </p>
    <p>
      We are grateful to our friends and fellow students who tested the platform across desktop monitors and mobile devices (Samsung, Redmi, and iPhone), identifying real usability improvements such as collapsible mobile filters, enlarged touch steppers, and a clearer four-step linear checkout flow.
    </p>
    <p>
      Finally, we acknowledge the global open-source ecosystem — <strong>Next.js</strong>, <strong>React</strong>, <strong>TypeScript</strong>, <strong>Tailwind CSS</strong>, <strong>Supabase</strong>, <strong>PostgreSQL</strong>, <strong>Vitest</strong>, <strong>Mermaid</strong>, and <strong>Vercel</strong> — whose reliable tooling enabled us to deliver a secure, verified, and publicly accessible production application.
    </p>
    <div style="margin-top:70px; line-height:2.1;">
      <strong>Mark Dangal</strong> &nbsp;(Roll No.: <code>80010314</code>)<br/>
      <strong>Ashok Kumar Yadav</strong> &nbsp;(Roll No.: <code>80010295</code>)<br/>
      <strong>Nishant Nepal</strong> &nbsp;(Roll No.: <code>80010321</code>)
    </div>
  </section>

  <!-- PAGE 5: ABSTRACT -->
  <section class="sheet">
    <div class="running-head"><span>RetroKit B2B — Project Report</span><span>Front Matter · v</span></div>
    <h1 class="chapter">Abstract</h1>
    <p style="margin-top:20px;">
      <strong>RetroKit B2B</strong> is a custom full-stack business-to-business (B2B) wholesale e-commerce platform purpose-built for retail boutiques, sports clubs, and regional distributors trading retro football jerseys in Nepal. Inspired by the high-contrast neo-brutalist visual style of modern streetwear stores and Alibaba-style bulk purchasing workflows, the system replaces manual chat-based quotes and static spreadsheets with an automated, secure, and mobile-first digital portal.
    </p>
    <p>
      Core capabilities include a <strong>six-tier purely quantity-based pricing engine</strong> (<code>10</code>, <code>50</code>, <code>100</code>, <code>200</code>, <code>500</code>, and <code>1,000+</code> pieces aggregated across sizes), <strong>fully gated wholesale access</strong> enforced simultaneously in Next.js server components and PostgreSQL Row-Level Security (RLS) inside a non-exposed <code>private</code> schema, a <strong>dynamic slide-over Cart Drawer</strong> with one-click <code>+MOQ RUN</code> Quick Add, a <strong>Bulk Variant Matrix</strong> (<code>S</code>–<code>XXL</code>), a <strong>CSV quick-order importer</strong>, a <strong>Dynamic Admin Catalog Manager</strong> with live CRUD APIs, and a <strong>linear four-step payment pipeline</strong> integrating <strong>Khalti ePayment v2</strong> (live/sandbox switchable), <strong>Cash on Delivery (COD)</strong>, Bank Transfer, and Net-30 credit terms — concluding with a copyable and printable <strong>pseudo confirmation email receipt</strong>.
    </p>
    <p>
      Aligned strictly with the <strong>Tribhuvan University B.Sc. CSIT Sixth Semester E-Commerce syllabus</strong>, the project deliberately omits off-the-shelf CMS frameworks and invasive third-party analytics (Google Analytics, Facebook Pixel, Twitter Analytics). Instead, it delivers <strong>subtle, privacy-respecting SEO</strong> (Next.js Metadata API, JSON-LD <code>Product</code> schema omitting gated prices, dynamic <code>sitemap.xml</code>, and <code>robots.txt</code>) alongside <strong>three deterministic, explainable recommendation algorithms</strong>: <em>Similar Archive Kits</em> (weighted attribute scoring), <em>Comparable Margin Band</em> (normalized margin/price distance), and <em>Frequently Ordered Together</em> (SQL/in-memory order co-occurrence with cold-start fallback).
    </p>
    <p>
      Engineered with <strong>Next.js 15.5.31</strong>, <strong>React 19</strong>, <strong>TypeScript (<code>strict</code>)</strong>, <strong>Tailwind CSS</strong>, and <strong>Supabase PostgreSQL (<code>ap-south-1</code>)</strong>, the platform passes <strong>18 automated Vitest unit tests</strong>, <strong>30 documented test cases</strong>, <strong>GitHub Actions CI</strong>, Supabase Security/Performance Advisors, and multi-device visual QA (<code>360×800</code> Samsung, <code>390×844</code> iPhone/Redmi, <code>1440×900</code> Desktop). Production is live at <strong>https://kitline-b2b.vercel.app</strong>.
    </p>
    <p style="margin-top:20px;"><strong>Keywords:</strong> <em>B2B E-Commerce, Wholesale Tiered Pricing, Next.js 15, Supabase PostgreSQL, Row-Level Security, Khalti ePayment v2, Rule-Based Recommendation System, Technical SEO, Progressive Web App.</em></p>
  </section>

  <!-- PAGE 6: TABLE OF CONTENTS -->
  <section class="sheet">
    <div class="running-head"><span>RetroKit B2B — Project Report</span><span>Front Matter · vi</span></div>
    <h1 class="chapter">Table of Contents</h1>
    <div class="toc-row major"><span>Supervisor Recommendation</span><span>ii</span></div>
    <div class="toc-row major"><span>Certificate of Approval</span><span>iii</span></div>
    <div class="toc-row major"><span>Acknowledgement</span><span>iv</span></div>
    <div class="toc-row major"><span>Abstract</span><span>v</span></div>
    <div class="toc-row major"><span>Table of Contents</span><span>vi</span></div>
    <div class="toc-row major"><span>List of Figures, Tables &amp; Abbreviations</span><span>vii</span></div>
    <div class="toc-row major"><span>Chapter 1: Introduction</span><span>1</span></div>
    <div class="toc-row indent"><span>1.1 Background</span><span>1</span></div>
    <div class="toc-row indent"><span>1.2 Problem Statement</span><span>1</span></div>
    <div class="toc-row indent"><span>1.3 Objectives</span><span>2</span></div>
    <div class="toc-row indent"><span>1.4 Scope and Limitations</span><span>2</span></div>
    <div class="toc-row indent"><span>1.5 Development Methodology (Iterative SDLC)</span><span>3</span></div>
    <div class="toc-row indent"><span>1.6 Report Organization</span><span>3</span></div>
    <div class="toc-row major"><span>Chapter 2: Background Study &amp; Requirement Analysis</span><span>4</span></div>
    <div class="toc-row indent"><span>2.1 Existing System &amp; Reference Comparison</span><span>4</span></div>
    <div class="toc-row indent"><span>2.2 B.Sc. CSIT Syllabus Alignment Matrix</span><span>4</span></div>
    <div class="toc-row indent"><span>2.3 Functional Requirements (FR-01 – FR-12)</span><span>5</span></div>
    <div class="toc-row indent"><span>2.4 Non-Functional Requirements (NFR-01 – NFR-08)</span><span>6</span></div>
    <div class="toc-row indent"><span>2.5 Feasibility Study &amp; Project Schedule</span><span>7</span></div>
    <div class="toc-row major"><span>Chapter 3: System Design &amp; Architecture</span><span>8</span></div>
    <div class="toc-row indent"><span>3.1 System Context &amp; Layered Architecture</span><span>8</span></div>
    <div class="toc-row indent"><span>3.2 Role-Based Use Case Modeling</span><span>9</span></div>
    <div class="toc-row indent"><span>3.3 Entity-Relationship (ER) Diagram</span><span>10</span></div>
    <div class="toc-row indent"><span>3.4 Complete Database Data Dictionary (10 Tables)</span><span>11</span></div>
    <div class="toc-row indent"><span>3.5 Row-Level Security (RLS) &amp; Auth Sequence</span><span>13</span></div>
    <div class="toc-row indent"><span>3.6 Linear 4-Step Payment Pipeline &amp; FSMs</span><span>14</span></div>
    <div class="toc-row indent"><span>3.7 Rule-Based Recommendation Engine Design</span><span>15</span></div>
    <div class="toc-row indent"><span>3.8 Neo-Brutalist &amp; Mobile-First Design System</span><span>16</span></div>
    <div class="toc-row major"><span>Chapter 4: Implementation, Screenshots &amp; Testing</span><span>17</span></div>
    <div class="toc-row indent"><span>4.1 Technology Stack &amp; Repository Layout</span><span>17</span></div>
    <div class="toc-row indent"><span>4.2 Core Source Code Listings</span><span>18</span></div>
    <div class="toc-row indent"><span>4.3 Subtle, Analytics-Free SEO Architecture</span><span>20</span></div>
    <div class="toc-row indent"><span>4.4 Live System Screenshots (Desktop &amp; Mobile)</span><span>21</span></div>
    <div class="toc-row indent"><span>4.5 Detailed Test Cases (TC-01 – TC-30) &amp; Real CLI Output</span><span>25</span></div>
    <div class="toc-row indent"><span>4.6 CI/CD Pipeline &amp; Cloud Deployment</span><span>28</span></div>
    <div class="toc-row major"><span>Chapter 5: Conclusion &amp; Future Enhancements</span><span>29</span></div>
    <div class="toc-row major"><span>References</span><span>30</span></div>
    <div class="toc-row major"><span>Appendix A: REST API Endpoint Directory</span><span>31</span></div>
    <div class="toc-row major"><span>Appendix B: SQL Migrations &amp; Team Contributions</span><span>32</span></div>
  </section>

  <!-- PAGE 7: LIST OF FIGURES / TABLES / ABBREVIATIONS -->
  <section class="sheet">
    <div class="running-head"><span>RetroKit B2B — Project Report</span><span>Front Matter · vii</span></div>
    <h1 class="chapter">List of Figures, Tables &amp; Abbreviations</h1>
    <h2>List of Figures</h2>
    <table>
      <thead><tr><th style="width:72px;">Figure</th><th>Title</th><th style="width:60px;">Page</th></tr></thead>
      <tbody>
        <tr><td>Fig. 1.1</td><td>Iterative SDLC Methodology Flowchart</td><td>3</td></tr>
        <tr><td>Fig. 2.1</td><td>Project Development Phase Schedule</td><td>7</td></tr>
        <tr><td>Fig. 3.1</td><td>System Context &amp; Layered Full-Stack Architecture</td><td>8</td></tr>
        <tr><td>Fig. 3.2</td><td>Role-Based Use Case Diagram (Guest, Buyer, Admin)</td><td>9</td></tr>
        <tr><td>Fig. 3.3</td><td>Complete PostgreSQL Entity-Relationship (ER) Diagram</td><td>10</td></tr>
        <tr><td>Fig. 3.4</td><td>Authenticated Bulk Order &amp; Price-Gating Sequence Diagram</td><td>13</td></tr>
        <tr><td>Fig. 3.5</td><td>Linear 4-Step Payment Pipeline &amp; Pseudo Email Receipt</td><td>14</td></tr>
        <tr><td>Fig. 3.6</td><td>Order &amp; RFQ Quote Finite State Machines</td><td>14</td></tr>
        <tr><td>Fig. 3.7</td><td>Three-Strategy Deterministic Recommendation Engine</td><td>15</td></tr>
        <tr><td>Fig. 4.1–4.10</td><td>Live Production Screenshots (Desktop &amp; Mobile Viewports)</td><td>21–24</td></tr>
        <tr><td>Fig. 4.11</td><td>GitHub Actions CI &amp; Vercel Auto-Deploy Pipeline</td><td>28</td></tr>
      </tbody>
    </table>

    <h2>List of Abbreviations</h2>
    <table>
      <thead><tr><th style="width:110px;">Abbreviation</th><th>Definition</th><th style="width:110px;">Abbreviation</th><th>Definition</th></tr></thead>
      <tbody>
        <tr><td><strong>API</strong></td><td>Application Programming Interface</td><td><strong>PWA</strong></td><td>Progressive Web App</td></tr>
        <tr><td><strong>B2B</strong></td><td>Business-to-Business</td><td><strong>RBAC</strong></td><td>Role-Based Access Control</td></tr>
        <tr><td><strong>CI/CD</strong></td><td>Continuous Integration / Deployment</td><td><strong>RFQ</strong></td><td>Request for Quotation</td></tr>
        <tr><td><strong>CMS</strong></td><td>Content Management System</td><td><strong>RLS</strong></td><td>Row-Level Security</td></tr>
        <tr><td><strong>COD</strong></td><td>Cash on Delivery</td><td><strong>RPC</strong></td><td>Remote Procedure Call</td></tr>
        <tr><td><strong>CSV</strong></td><td>Comma-Separated Values</td><td><strong>RSC</strong></td><td>React Server Component</td></tr>
        <tr><td><strong>FSM</strong></td><td>Finite State Machine</td><td><strong>SDLC</strong></td><td>Software Development Life Cycle</td></tr>
        <tr><td><strong>JSON-LD</strong></td><td>JSON for Linked Data</td><td><strong>SEO</strong></td><td>Search Engine Optimization</td></tr>
        <tr><td><strong>MOQ</strong></td><td>Minimum Order Quantity</td><td><strong>SKU</strong></td><td>Stock Keeping Unit</td></tr>
        <tr><td><strong>NPR</strong></td><td>Nepalese Rupee (Rs.)</td><td><strong>SSR</strong></td><td>Server-Side Rendering</td></tr>
        <tr><td><strong>PAN / VAT</strong></td><td>Permanent Account / Value Added Tax</td><td><strong>SQL</strong></td><td>Structured Query Language</td></tr>
      </tbody>
    </table>
  </section>

  <!-- PAGE 8: CHAPTER 1 PART 1 -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 1 · Introduction</span><span>Page 1</span></div>
    <h1 class="chapter"><span class="ch-num">Chapter 1</span>Introduction</h1>
    <h2>1.1 Background</h2>
    <p>
      Electronic commerce transforms how merchandise moves between manufacturers, wholesalers, and end consumers. Over the past five years, retail e-commerce in Nepal has matured significantly with the adoption of digital wallets such as <strong>Khalti</strong> and eSewa, nationwide courier networks, and visually engaging storefronts exemplified by retro sportswear retailers like <strong>Retro Kit Nepal</strong> (<code>retrokitnepal.com</code>).
    </p>
    <p>
      However, <strong>business-to-business (B2B) wholesale procurement</strong> — where retail clothing stores, university clubs, futsal organizers, and district distributors purchase dozens or hundreds of jerseys at once — remains largely manual. Most local suppliers still communicate tiered wholesale rates inside WhatsApp messages, circulate static PDF catalogs, and record invoices by hand. <strong>RetroKit B2B</strong> addresses this gap by combining the bold, fast visual identity of modern streetwear e-commerce with structured B2B workflows inspired by Alibaba.
    </p>
    <p>
      Built as a custom full-stack application using <strong>Next.js 15.5.31</strong>, <strong>React 19</strong>, <strong>TypeScript (<code>strict</code>)</strong>, <strong>Tailwind CSS</strong>, and <strong>Supabase PostgreSQL</strong>, the platform runs in production at <strong>https://kitline-b2b.vercel.app</strong> with source control and CI hosted on GitHub (<strong>https://github.com/Marky909/kitline-b2b</strong>).
    </p>

    <h2>1.2 Problem Statement</h2>
    <p>Traditional retail e-commerce templates and manual messaging workflows break down in wholesale jersey operations due to five core problems:</p>
    <ol>
      <li><strong>Inconsistent Volume Pricing:</strong> Buyers purchasing <code>10</code>, <code>50</code>, <code>100</code>, <code>200</code>, <code>500</code>, or <code>1,000+</code> pieces expect predictable unit-price breaks. Manual quotes cause pricing errors and slow sales cycles.</li>
      <li><strong>Inefficient Size-Run Ordering:</strong> Retail product pages assume one size per click. Wholesale buyers ordering full runs (<code>S</code>, <code>M</code>, <code>L</code>, <code>XL</code>, <code>XXL</code>) need a matrix table, one-click starter runs, and CSV SKU imports.</li>
      <li><strong>Unprotected Trade Margins:</strong> Publicly displaying wholesale prices leaks supplier margins to retail shoppers. Trade prices must stay strictly gated behind approved business accounts at both the UI and database layers.</li>
      <li><strong>Race Conditions &amp; Calculation Errors:</strong> Hand-calculated subtotals, 13% VAT, freight waivers, and non-atomic stock updates result in overselling and inconsistent invoices.</li>
      <li><strong>Opaque Product Discovery:</strong> Heavy machine-learning recommenders require large behavioral datasets and raise privacy concerns, yet buyers still benefit from clear, rule-based pairing suggestions.</li>
    </ol>
  </section>

  <!-- PAGE 9: CHAPTER 1 PART 2 -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 1 · Introduction</span><span>Page 2</span></div>
    <h2>1.3 Objectives</h2>
    <p>The overarching goal is to engineer a clean, secure, well-documented, and production-deployed B2B wholesale jersey e-commerce system achieving the following measurable objectives:</p>
    <ul>
      <li><strong>Custom Full-Stack Architecture:</strong> Implement server-side and client-side scripting natively via Next.js App Router and REST API route handlers without any off-the-shelf CMS.</li>
      <li><strong>6-Tier Variable Bulk Pricing:</strong> Dynamically calculate unit price across combined sizes (<code>10 / 50 / 100 / 200 / 500 / 1,000+</code> pcs) with automatic MOQ checks, 13% VAT, and Rs. 50,000 free-freight thresholds.</li>
      <li><strong>Zero-Leak Wholesale Gating:</strong> Protect <code>price_tiers</code> and order placement using business onboarding (<code>pending</code> → <code>approved</code>) enforced by PostgreSQL RLS inside a non-exposed <code>private</code> schema.</li>
      <li><strong>High-Speed Bulk Ordering UX:</strong> Deliver a dynamic slide-over Cart Drawer, card-level <code>+MOQ RUN</code> Quick Add, an interactive <code>S–XXL</code> Bulk Variant Matrix, and a CSV quick-order importer.</li>
      <li><strong>Linear Payment &amp; Email Confirmation:</strong> Implement a four-step linear checkout supporting Khalti ePayment v2 (sandbox/live switchable), COD, Bank Transfer, and Net-30, culminating in a copyable/printable pseudo confirmation email receipt.</li>
      <li><strong>Explainable Recommendation System:</strong> Provide three transparent, deterministic rule-based recommenders (*Similar Archive Kits*, *Comparable Margin Band*, *Frequently Ordered Together*) with documented SQL and Big-O complexity.</li>
      <li><strong>Subtle, Analytics-Free SEO:</strong> Support organic search visibility using dynamic Metadata API, JSON-LD <code>Product</code> schema (without leaking gated prices), <code>sitemap.xml</code>, and <code>robots.txt</code> — with zero ad pixels.</li>
    </ul>

    <h2>1.4 Scope and Limitations</h2>
    <h3>In-Scope (Delivered in v0.3)</h3>
    <ul>
      <li>Public catalog showcasing <strong>14 active jerseys</strong> on live production (12 seeded + 2 dynamically created through <code>/admin</code>!), spanning 6 leagues, 4 eras, 4 collections, and 4 kit types with 9 bespoke studio flat-lay photos.</li>
      <li>Supabase SSR Auth with hardened <code>on_auth_user_created</code> trigger, company approval/suspension queue, and Dynamic Catalog Manager CRUD APIs.</li>
      <li>Full mobile responsiveness (<code>360px</code> Samsung, <code>390px</code> iPhone/Redmi, <code>768px</code> tablet, <code>1440px+</code> desktop) plus installable PWA manifest.</li>
      <li>Automated unit testing (<code>18</code> Vitest tests), ESLint 9, TypeScript strict checking, GitHub Actions CI, and Vercel production hosting.</li>
    </ul>
    <h3>Known Limitations</h3>
    <ul>
      <li>Khalti ePayment v2 runs in <strong>sandbox simulation mode</strong> until a merchant supplies <code>KHALTI_SECRET_KEY</code> in Vercel environment variables.</li>
      <li>Confirmation email replies are rendered as an interactive <strong>pseudo email receipt preview</strong> (copyable/printable) rather than dispatched via external SMTP.</li>
      <li>Three seeded jerseys use intentional neo-brutalist monogram fallback posters due to image-generation rate limits during asset creation.</li>
    </ul>
  </section>

  <!-- PAGE 10: CHAPTER 1 PART 3 (SDLC DIAGRAM) -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 1 · Introduction</span><span>Page 3</span></div>
    <h2>1.5 Development Methodology (Iterative SDLC)</h2>
    <p>
      To maintain traceability and software quality from idea to live deployment, the team applied an <strong>Iterative Software Development Life Cycle (SDLC)</strong>. Every increment passed through requirements alignment, Architecture Decision Records (ADRs), database migration versioning, pure-domain coding, automated testing, security review, and continuous deployment on Vercel.
    </p>

    <div class="diagram-card">
      <div class="mermaid">
flowchart LR
    P1["Phase 1\nRequirements &\nDesign Interview"] --> P2["Phase 2\nArchitecture &\n4 ADRs"]
    P2 --> P3["Phase 3\nSQL Schema,\nRLS & RPCs"]
    P3 --> P4["Phase 4\nPure Domain &\nUI Modules"]
    P4 --> P5["Phase 5\nVitest, Lint &\nBrowser QA"]
    P5 --> P6["Phase 6\nGitHub CI &\nVercel Deploy"]
    P6 -. "Iterate & Harden" .-> P2
      </div>
    </div>
    <p class="caption">Figure 1.1: Iterative SDLC workflow maintained across all releases (v0.1.0 – v0.3.0).</p>

    <h3>Repository Governance &amp; Traceability</h3>
    <ul>
      <li><strong>Version Control:</strong> Conventional, human-readable Git commits pushed to <code>Marky909/kitline-b2b</code> (<code>main</code> branch).</li>
      <li><strong>Architecture Decision Records:</strong> Four ADRs inside <code>docs/adr/</code> documenting stack selection (<code>ADR-0001</code>), neo-brutalist design system (<code>ADR-0002</code>), pure domain &amp; repository pattern (<code>ADR-0003</code>), and FSMs + atomic PostgreSQL RPCs (<code>ADR-0004</code>).</li>
      <li><strong>Security Audit:</strong> Migrations <code>0001</code>–<code>0006</code> audited through Supabase Security &amp; Performance Advisors (<code>0</code> critical issues, <code>0</code> unindexed foreign keys).</li>
      <li><strong>Automated Quality Gate:</strong> Every push triggers GitHub Actions CI running <code>npm ci</code> → <code>tsc --noEmit</code> → <code>eslint .</code> → <code>vitest run</code> → <code>next build</code>.</li>
    </ul>

    <h2>1.6 Report Organization</h2>
    <p>
      <strong>Chapter 1</strong> establishes context, problem statement, objectives, scope, and SDLC process. <strong>Chapter 2</strong> compares existing systems, aligns features with the B.Sc. CSIT syllabus, and specifies <code>FR</code>/<code>NFR</code>, feasibility, and schedule. <strong>Chapter 3</strong> presents full architecture, UML, ER, data dictionary, RLS security, payment pipeline, FSMs, recommender engine, and design tokens. <strong>Chapter 4</strong> covers the stack, real code listings, SEO, <strong>10 live screenshots</strong>, <strong>30 detailed test cases with raw CLI output</strong>, and CI/CD deployment. <strong>Chapter 5</strong> summarizes conclusions, lessons learned, and future enhancements.
    </p>
  </section>

  <!-- PAGE 11: CHAPTER 2 PART 1 -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 2 · Requirement Analysis</span><span>Page 4</span></div>
    <h1 class="chapter"><span class="ch-num">Chapter 2</span>Background Study &amp; Requirement Analysis</h1>
    <h2>2.1 Existing System &amp; Reference Comparison</h2>
    <p>
      Two benchmarks informed the design of RetroKit B2B: <strong>Retro Kit Nepal</strong> (for clean, high-energy retro football aesthetics and mobile-friendly navigation) and <strong>Alibaba</strong> (for quantity-bracket B2B price tiers and MOQ transparency). Table 2.1 contrasts existing approaches with our implemented platform.
    </p>
    <table>
      <thead><tr><th>Dimension</th><th>Manual Chat / PDF</th><th>Retro Kit Nepal (Retail)</th><th>Alibaba (Global B2B)</th><th>RetroKit B2B (Implemented)</th></tr></thead>
      <tbody>
        <tr><td>Visual Aesthetic</td><td>Unstructured</td><td>Neo-brutalist streetwear</td><td>Dense enterprise grid</td><td>Neo-brutalist B2B hybrid</td></tr>
        <tr><td>Bulk Tier Pricing</td><td>Manual negotiation</td><td>Single retail price</td><td>Quantity brackets</td><td>6 tiers (10–1,000+ pcs)</td></tr>
        <tr><td>Multi-Size Matrix</td><td>Typed text list</td><td>Single size per click</td><td>Complex popup matrix</td><td>1-Grid S–XXL + Quick Fill + CSV</td></tr>
        <tr><td>Price Confidentiality</td><td>Shared PDF files</td><td>Public retail prices</td><td>Mostly public</td><td>UI + PostgreSQL RLS gated</td></tr>
        <tr><td>Nepal Payment Support</td><td>Manual bank slip</td><td>COD / local wallets</td><td>International wire/card</td><td>Khalti v2 + COD + Bank + Net-30</td></tr>
        <tr><td>Recommendations</td><td>None</td><td>Basic related section</td><td>Opaque ML tracking</td><td>3 transparent deterministic rules</td></tr>
        <tr><td>Mobile Experience</td><td>PDF pinch-zoom</td><td>Sticky bottom bar</td><td>Heavy native app</td><td>0px overflow PWA (<code>360px</code>+)</td></tr>
      </tbody>
    </table>
    <p class="caption">Table 2.1: Comparative analysis of existing systems versus RetroKit B2B.</p>

    <h2>2.2 B.Sc. CSIT Syllabus Alignment Matrix</h2>
    <p>Mapped directly to the <strong>Tribhuvan University B.Sc. CSIT Sixth Semester E-Commerce Syllabus</strong> (<code>HamroCSIT</code>):</p>
    <table>
      <thead><tr><th>Syllabus Requirement</th><th>RetroKit B2B Implementation</th><th>Decision</th></tr></thead>
      <tbody>
        <tr><td>Server-Side Scripting</td><td>Next.js 15 App Router RSC, 11 REST API Route Handlers, PostgreSQL RPCs</td><td>Implemented</td></tr>
        <tr><td>Client-Side Scripting</td><td>React 19 interactive Cart Drawer, Bulk Matrix, Khalti Sandbox, Mobile Filters</td><td>Implemented</td></tr>
        <tr><td>Categories &amp; Catalog</td><td>6 leagues, 4 collections, 4 eras, 4 kit types, SKU search, sorting</td><td>Implemented</td></tr>
        <tr><td>Shopping Cart</td><td>Persistent CartContext (<code>localStorage</code>), Quick Add, CSV bulk parser, VAT/MOQ</td><td>Implemented</td></tr>
        <tr><td>Payment Gateways</td><td>Khalti ePayment v2 (initiate + lookup verify) + COD + Bank + Net-30</td><td>Implemented</td></tr>
        <tr><td>SEO Optimization</td><td>Metadata API, JSON-LD <code>Product</code>, dynamic <code>sitemap.xml</code>, <code>robots.txt</code></td><td>Implemented (subtle)</td></tr>
        <tr><td>Recommendation System</td><td>3 rule-based algorithms (weighted attributes, margin band, co-occurrence)</td><td>Implemented</td></tr>
        <tr><td>Open-Source CMS</td><td>Replaced by custom full-stack codebase &amp; Dynamic Admin Catalog Manager</td><td>Skipped by choice</td></tr>
        <tr><td>Google / FB / Twitter Analytics</td><td>Omitted to protect user privacy and avoid third-party tracking bloat</td><td>Skipped by choice</td></tr>
      </tbody>
    </table>
    <p class="caption">Table 2.2: Traceability against the B.Sc. CSIT Sixth Semester E-Commerce syllabus.</p>
  </section>

  <!-- PAGE 12: CHAPTER 2 PART 2 (FR) -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 2 · Requirement Analysis</span><span>Page 5</span></div>
    <h2>2.3 Functional Requirements (FR-01 – FR-12)</h2>
    <table>
      <thead><tr><th style="width:52px;">ID</th><th style="width:58px;">Priority</th><th>Requirement</th><th>Acceptance Criteria</th></tr></thead>
      <tbody>
        <tr><td><code>FR-01</code></td><td>Must</td><td>Catalog &amp; Multi-Facet Filter</td><td>Users filter by league, collection, era, kit type, size, SKU search, and sort with bookmarkable URL query parameters.</td></tr>
        <tr><td><code>FR-02</code></td><td>Must</td><td>6-Tier Variable Bulk Pricing</td><td>Unit price dynamically selects the highest qualifying bracket across combined sizes (<code>10</code>, <code>50</code>, <code>100</code>, <code>200</code>, <code>500</code>, <code>1,000+</code> pcs).</td></tr>
        <tr><td><code>FR-03</code></td><td>Must</td><td>MOQ Enforcement</td><td>Orders below product MOQ (<code>10</code> pcs) cannot check out and display exact shortfall unit count.</td></tr>
        <tr><td><code>FR-04</code></td><td>Must</td><td>Bulk Variant Matrix</td><td>Buyers enter quantities for all sizes (<code>S–XXL</code>) in one table, capped to live SKU stock, with quick-fill presets.</td></tr>
        <tr><td><code>FR-05</code></td><td>Must</td><td>Dynamic Cart &amp; Quick Add</td><td>Slide-over Cart Drawer accessible from header &amp; mobile bar with <code>-5/-1/+1/+5</code> steppers, toast feedback, and <code>+MOQ RUN</code>.</td></tr>
        <tr><td><code>FR-06</code></td><td>Should</td><td>CSV Quick-Order Import</td><td>Pure parser strips optional <code>SKU,QTY</code> header, normalizes SKU casing, aggregates duplicates, and lists line-level errors.</td></tr>
        <tr><td><code>FR-07</code></td><td>Must</td><td>Gated Wholesale Onboarding</td><td>Companies register with legal name &amp; PAN/VAT ID; trigger hardcodes <code>buyer</code> + <code>pending</code> until admin approves.</td></tr>
        <tr><td><code>FR-08</code></td><td>Must</td><td>Linear 4-Step Payment Flow</td><td>Persistent stepper guides buyer: <code>Cart &amp; MOQ</code> → <code>PO &amp; Shipping</code> → <code>Payment</code> → <code>Email Receipt</code>.</td></tr>
        <tr><td><code>FR-09</code></td><td>Must</td><td>Khalti v2 &amp; COD Checkout</td><td>Server-side Khalti initiate &amp; lookup verification (auto sandbox mode when secret key unset) plus first-class COD.</td></tr>
        <tr><td><code>FR-10</code></td><td>Should</td><td>Pseudo Email Receipt</td><td>Confirmation screen renders realistic email receipt (<code>From</code>, <code>To</code>, <code>Subject</code>, totals, PIDX) with Copy &amp; Print actions.</td></tr>
        <tr><td><code>FR-11</code></td><td>Must</td><td>Admin &amp; Buyer Portals</td><td>Buyers view orders, quotes &amp; printable VAT invoices; admins approve/suspend buyers &amp; create live jerseys via CRUD APIs.</td></tr>
        <tr><td><code>FR-12</code></td><td>Must</td><td>3 Rule-Based Recommenders</td><td>Every jersey page renders *Frequently Ordered Together*, *Similar Archive Kits*, and *Comparable Margin Band* with reasons.</td></tr>
      </tbody>
    </table>
    <p class="caption">Table 2.3: Complete functional requirements specification.</p>
  </section>

  <!-- PAGE 13: CHAPTER 2 PART 3 (NFR) -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 2 · Requirement Analysis</span><span>Page 6</span></div>
    <h2>2.4 Non-Functional Requirements (NFR-01 – NFR-08)</h2>
    <table>
      <thead><tr><th style="width:62px;">ID</th><th style="width:130px;">Attribute</th><th>Quality Target &amp; Enforcement Mechanism</th></tr></thead>
      <tbody>
        <tr><td><code>NFR-01</code></td><td>Tenant Isolation</td><td>Zero cross-company leakage; every tenant table enforces PostgreSQL RLS keyed to <code>private.current_company_id()</code>.</td></tr>
        <tr><td><code>NFR-02</code></td><td>Transactional Integrity</td><td>Client-submitted prices are never trusted; atomic RPC <code>submit_order_from_cart</code> locks rows (<code>FOR UPDATE</code>) and recomputes VAT &amp; freight.</td></tr>
        <tr><td><code>NFR-03</code></td><td>Privilege Safety</td><td><code>SECURITY DEFINER</code> helpers live in non-exposed <code>private</code> schema; onboarding trigger forbids role/status self-escalation.</td></tr>
        <tr><td><code>NFR-04</code></td><td>Responsiveness</td><td>Zero horizontal overflow (<code>0px</code>) at Samsung (<code>360×800</code>), iPhone/Redmi (<code>390×844</code>), tablet, and desktop (<code>1440×900</code>).</td></tr>
        <tr><td><code>NFR-05</code></td><td>Maintainability</td><td>TypeScript <code>strict: true</code> + <code>noUncheckedIndexedAccess</code>, pure <code>src/domain/</code> layer, ADRs, and versioned SQL migrations.</td></tr>
        <tr><td><code>NFR-06</code></td><td>Performance</td><td>Server-rendered pages, lazy-loaded studio JPEGs (~400 KB), indexed foreign keys, and minimal shared JS (~103 kB).</td></tr>
        <tr><td><code>NFR-07</code></td><td>Observability</td><td>Structured JSON logging (<code>src/lib/logger.ts</code>), <code>/api/health</code> probe, and Vercel runtime log monitoring.</td></tr>
        <tr><td><code>NFR-08</code></td><td>Installability &amp; Privacy</td><td>PWA manifest (<code>/manifest.webmanifest</code>) and zero third-party ad-tracking pixels or cookies.</td></tr>
      </tbody>
    </table>
    <p class="caption">Table 2.4: Non-functional requirements and verification mechanisms.</p>

    <h2>2.5 Feasibility Study</h2>
    <h3>Technical Feasibility</h3>
    <p>Next.js 15 App Router, React 19, TypeScript, Tailwind CSS, and Supabase PostgreSQL are battle-tested production technologies with strong type safety, native SSR cookie handling (<code>@supabase/ssr</code>), and seamless deployment on Vercel. No unsupported experimental libraries are required.</p>
    <h3>Operational Feasibility</h3>
    <p>The high-contrast neo-brutalist UI eliminates visual clutter. Quick-fill tier buttons (<code>10</code>–<code>1,000 pcs</code>), one-tap mobile filters, and a linear 4-step payment progress bar allow wholesale shop owners to place accurate orders within seconds on standard smartphones.</p>
    <h3>Economic Feasibility</h3>
    <p>The entire stack runs at <strong>\$0/month</strong> on free tiers: Vercel Hobby (hosting &amp; global CDN), Supabase Free Tier (PostgreSQL + Auth in Mumbai <code>ap-south-1</code>), and GitHub Actions (unlimited free CI minutes on public repositories). Operating costs scale cleanly only when commercial order volume justifies upgrading.</p>
  </section>

  <!-- PAGE 14: CHAPTER 2 PART 4 (SCHEDULE) -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 2 · Requirement Analysis</span><span>Page 7</span></div>
    <h2>2.6 Project Schedule &amp; Milestone Breakdown</h2>
    <div class="diagram-card">
      <div class="mermaid">
flowchart LR
    M1["Milestone 1\nRequirements & PRD"] --> M2["Milestone 2\nSchema, RLS & Domain"]
    M2 --> M3["Milestone 3\n6-Tier Pricing & Khalti"]
    M3 --> M4["Milestone 4\nPhotos, Cart Drawer & CRUD"]
    M4 --> M5["Milestone 5\nQA, CI, Vercel & Report"]
      </div>
    </div>
    <p class="caption">Figure 2.1: Project milestones from requirements discovery through live production report.</p>

    <table>
      <thead><tr><th>Phase</th><th>Key Deliverables</th><th>Verification Gate</th></tr></thead>
      <tbody>
        <tr><td>Phase 1: Discovery</td><td>Reference inspection (<code>retrokitnepal.com</code>), <code>/grill-me</code> decisions, PRD &amp; ADRs</td><td>Locked 6-tier, gated, Khalti+COD spec</td></tr>
        <tr><td>Phase 2: Foundation</td><td><code>0001</code>–<code>0005</code> migrations, <code>private</code> RLS helpers, pure <code>src/domain/</code> engine</td><td>Supabase Advisors (<code>0</code> critical issues)</td></tr>
        <tr><td>Phase 3: Core Flows</td><td>Bulk Matrix, CSV import, 3 recommenders, Khalti v2 + COD, subtle SEO</td><td>18 Vitest unit tests passing</td></tr>
        <tr><td>Phase 4: Polish &amp; Live</td><td>9 studio photos, 12+ jersey catalog, Cart Drawer, Admin CRUD, mobile PWA</td><td><code>0px</code> overflow + live Vercel <code>READY</code></td></tr>
        <tr><td>Phase 5: Finalization</td><td>Linear payment stepper, pseudo email receipt, 30+ page TU report &amp; PDF</td><td>Verified PDF + pushed to GitHub</td></tr>
      </tbody>
    </table>
    <p class="caption">Table 2.5: Delivery milestones and verification gates.</p>
  </section>

  <!-- PAGE 15: CHAPTER 3 — ARCHITECTURE DIAGRAM -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 3 · System Design &amp; Architecture</span><span>Page 8</span></div>
    <h1 class="chapter"><span class="ch-num">Chapter 3</span>System Design &amp; Architecture</h1>
    <h2>3.1 System Context &amp; Layered Architecture</h2>
    <p>
      RetroKit B2B follows a strict <strong>Layered / Ports-and-Adapters</strong> architecture. Business rules live inside <code>src/domain/</code> with zero framework imports, allowing fast deterministic testing without database mocks. Persistence accesses PostgreSQL strictly through repository interfaces (<code>src/repositories/ports.ts</code>), letting the runtime switch cleanly between <code>memory</code> (local demo) and <code>supabase</code> (production) via <code>DATA_ADAPTER</code>.
    </p>
    <div class="diagram-card tall">
      <div class="mermaid">
flowchart TB
    subgraph Clients["Client Devices"]
      D["Desktop Browser\n(1440×900+)"]
      M["Mobile PWA\n(Samsung 360px · iPhone/Redmi 390px)"]
    end

    subgraph NextApp["Next.js 15.5.31 App Router (Vercel)"]
      MW["Edge Middleware\n(supabase.auth.getClaims)"]
      RSC["Server Components (RSC)\n/, /shop, /product, /account, /admin"]
      CC["Client Components\nCartDrawer · BulkMatrix · Checkout · Filters"]
      API["REST Route Handlers\n/api/products · /api/orders · /api/admin/*"]
    end

    subgraph Core["Pure Domain Layer (src/domain/)"]
      PR["pricing.ts\n6-Tier + MOQ + VAT"]
      RC["recommendations.ts\n3 Rule-Based Algos"]
      WF["workflow.ts\nOrder/RFQ/Company FSM"]
      CV["csv.ts & validation.ts\nBulk Parser & Zod"]
    end

    subgraph Infra["External Services & Persistence"]
      Repo["Repository Switch\n(supabase | memory)"]
      Auth["Supabase Auth\n(SSR Cookies + Trigger)"]
      DB["Supabase PostgreSQL\n(ap-south-1 · 10 Tables · RLS · RPCs)"]
      Khalti["Khalti ePayment v2\n(Live API / Sandbox)"]
    end

    D --> MW
    M --> MW
    MW --> RSC
    MW --> API
    RSC --> CC
    RSC --> Core
    CC --> API
    API --> Core
    API --> Repo
    API --> Khalti
    Repo --> Auth
    Repo --> DB
      </div>
    </div>
    <p class="caption">Figure 3.1: Complete system context and layered full-stack architecture diagram.</p>
  </section>

  <!-- PAGE 16: CHAPTER 3 — USE CASE DIAGRAM -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 3 · System Design &amp; Architecture</span><span>Page 9</span></div>
    <h2>3.2 Role-Based Use Case Modeling</h2>
    <p>Access privileges divide cleanly across three actors: <strong>Guest Visitor</strong> (unauthenticated), <strong>Approved Wholesale Buyer</strong> (company verified by admin), and <strong>Platform Admin</strong> (store owner / operations lead).</p>
    <div class="diagram-card tall">
      <div class="mermaid">
flowchart LR
    Guest["Guest Visitor\n(Unauthenticated)"]
    Buyer["Approved Buyer\n(status = approved)"]
    Admin["Admin User\n(role = admin)"]

    subgraph Sys["RetroKit B2B Wholesale System"]
      UC1(["Browse Catalog, Photos & Specs"])
      UC2(["Filter by League, Era, Type & Size"])
      UC3(["Register Company with PAN/VAT"])
      UC4(["View 6-Tier Wholesale Rates"])
      UC5(["Order via Bulk Matrix / Quick Add"])
      UC6(["Import SKU,QTY CSV to Cart"])
      UC7(["Pay via Khalti v2 / COD & View Email Receipt"])
      UC8(["Submit RFQ & Print VAT Invoice"])
      UC9(["Approve / Suspend Buyer Accounts"])
      UC10(["Create Live Jerseys & Edit Stock"])
    end

    Guest --> UC1
    Guest --> UC2
    Guest --> UC3
    Buyer --> UC1
    Buyer --> UC2
    Buyer --> UC4
    Buyer --> UC5
    Buyer --> UC6
    Buyer --> UC7
    Buyer --> UC8
    Admin --> UC4
    Admin --> UC9
    Admin --> UC10
      </div>
    </div>
    <p class="caption">Figure 3.2: Role-based use case diagram across Guest, Approved Buyer, and Admin actors.</p>
  </section>

  <!-- PAGE 17: CHAPTER 3 — ER DIAGRAM -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 3 · System Design &amp; Architecture</span><span>Page 10</span></div>
    <h2>3.3 Entity-Relationship (ER) Diagram</h2>
    <p>Ten normalized PostgreSQL tables enforce relational integrity using UUID primary keys, unique business keys (<code>tax_id</code>, <code>slug</code>, <code>sku</code>, <code>order_number</code>, <code>quote_number</code>), non-negative check constraints, and 19 query/foreign-key indexes.</p>
    <div class="diagram-card tall">
      <div class="mermaid">
erDiagram
    COMPANIES ||--o{ PROFILES : employs
    COMPANIES ||--o{ ORDERS : places
    COMPANIES ||--o{ QUOTES : requests
    PRODUCTS ||--o{ PRODUCT_VARIANTS : has
    PRODUCTS ||--o{ PRICE_TIERS : defines
    ORDERS ||--o{ ORDER_ITEMS : contains
    QUOTES ||--o{ QUOTE_ITEMS : contains
    PRODUCT_VARIANTS ||--o{ ORDER_ITEMS : references
    PRODUCT_VARIANTS ||--o{ QUOTE_ITEMS : references
    PROFILES ||--o{ AUDIT_LOGS : logs

    COMPANIES {
      uuid id PK
      text legal_name
      text tax_id UK
      company_status status
      numeric credit_limit_npr
      int payment_terms_days
    }
    PROFILES {
      uuid id PK
      uuid company_id FK
      text full_name
      text email
      user_role role
    }
    PRODUCTS {
      uuid id PK
      text slug UK
      text title
      text category
      text collection
      text era
      text kit_type
      text image_url
      int moq
      numeric base_wholesale_npr
    }
    PRODUCT_VARIANTS {
      uuid id PK
      uuid product_id FK
      text sku UK
      text size
      int stock_qty
      int reorder_level
    }
    PRICE_TIERS {
      uuid id PK
      uuid product_id FK
      text label
      int min_qty
      int max_qty
      numeric unit_price_npr
    }
    ORDERS {
      uuid id PK
      text order_number UK
      uuid company_id FK
      order_status status
      payment_method payment_method
      payment_status payment_status
      text khalti_pidx
      numeric total_npr
    }
    ORDER_ITEMS {
      uuid id PK
      uuid order_id FK
      uuid variant_id FK
      int quantity
      numeric unit_price_npr
      numeric line_total_npr
    }
    QUOTES {
      uuid id PK
      text quote_number UK
      uuid company_id FK
      quote_status status
      numeric total_npr
    }
    AUDIT_LOGS {
      uuid id PK
      uuid actor_id FK
      text action
      text entity_type
      uuid entity_id
    }
      </div>
    </div>
    <p class="caption">Figure 3.3: Complete PostgreSQL Entity-Relationship (ER) diagram.</p>
  </section>

  <!-- PAGE 18: DATA DICTIONARY PART 1 -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 3 · System Design &amp; Architecture</span><span>Page 11</span></div>
    <h2>3.4 Complete Database Data Dictionary (Tables 1–5)</h2>
    <h3>Table: <code>public.companies</code> — Wholesale Tenant Organizations</h3>
    <table>
      <thead><tr><th>Column</th><th>Type</th><th>Constraints</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td><code>id</code></td><td><code>uuid</code></td><td>PK, default <code>gen_random_uuid()</code></td><td>Unique company identifier</td></tr>
        <tr><td><code>legal_name</code></td><td><code>text</code></td><td>NOT NULL</td><td>Registered business name</td></tr>
        <tr><td><code>tax_id</code></td><td><code>text</code></td><td>NOT NULL, UNIQUE</td><td>PAN / VAT / Tax registration ID</td></tr>
        <tr><td><code>email</code>, <code>phone</code></td><td><code>text</code></td><td>NOT NULL</td><td>Primary contact details</td></tr>
        <tr><td><code>city</code>, <code>address_line</code></td><td><code>text</code></td><td>NOT NULL</td><td>Default dispatch address</td></tr>
        <tr><td><code>status</code></td><td><code>company_status</code></td><td>default <code>'pending'</code></td><td><code>pending</code> | <code>approved</code> | <code>suspended</code></td></tr>
        <tr><td><code>credit_limit_npr</code></td><td><code>numeric(12,2)</code></td><td>CHECK &gt;= 0</td><td>Approved credit ceiling in NPR</td></tr>
        <tr><td><code>payment_terms_days</code></td><td><code>int</code></td><td>CHECK &gt;= 0</td><td>Net settlement window (0, 15, 30)</td></tr>
      </tbody>
    </table>

    <h3>Table: <code>public.profiles</code> — Authenticated User Accounts</h3>
    <table>
      <thead><tr><th>Column</th><th>Type</th><th>Constraints</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td><code>id</code></td><td><code>uuid</code></td><td>PK, FK → <code>auth.users.id</code></td><td>Supabase Auth user ID</td></tr>
        <tr><td><code>company_id</code></td><td><code>uuid</code></td><td>FK → <code>companies.id</code>, indexed</td><td>Owning tenant organization</td></tr>
        <tr><td><code>full_name</code>, <code>email</code></td><td><code>text</code></td><td>NOT NULL</td><td>Display identity</td></tr>
        <tr><td><code>role</code></td><td><code>user_role</code></td><td>default <code>'buyer'</code></td><td><code>buyer</code> | <code>admin</code> (trigger-locked)</td></tr>
      </tbody>
    </table>

    <h3>Table: <code>public.products</code> — Master Retro Jersey Catalog</h3>
    <table>
      <thead><tr><th>Column</th><th>Type</th><th>Constraints</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td><code>id</code></td><td><code>uuid</code></td><td>PK</td><td>Unique product identifier</td></tr>
        <tr><td><code>slug</code></td><td><code>text</code></td><td>UNIQUE, NOT NULL</td><td>SEO-friendly URL identifier</td></tr>
        <tr><td><code>title</code>, <code>subtitle</code>, <code>description</code></td><td><code>text</code></td><td>NOT NULL</td><td>Catalog copy &amp; specs</td></tr>
        <tr><td><code>category</code>, <code>collection</code>, <code>era</code>, <code>kit_type</code></td><td><code>text</code></td><td>indexed</td><td>Faceted filtering &amp; recommender attributes</td></tr>
        <tr><td><code>msrp_npr</code>, <code>base_wholesale_npr</code></td><td><code>numeric(12,2)</code></td><td>CHECK &gt;= 0</td><td>Suggested retail &amp; 10+ base wholesale cost</td></tr>
        <tr><td><code>moq</code></td><td><code>int</code></td><td>default 10, CHECK &gt;= 1</td><td>Minimum combined order quantity</td></tr>
        <tr><td><code>image_url</code></td><td><code>text</code></td><td>nullable</td><td>Studio flat-lay path or external URL</td></tr>
        <tr><td><code>is_featured</code>, <code>is_active</code></td><td><code>boolean</code></td><td>default false / true</td><td>Storefront visibility flags</td></tr>
      </tbody>
    </table>

    <h3>Table: <code>public.product_variants</code> — Size-Level SKUs</h3>
    <table>
      <thead><tr><th>Column</th><th>Type</th><th>Constraints</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td><code>id</code>, <code>product_id</code></td><td><code>uuid</code></td><td>PK / FK → <code>products.id</code></td><td>Variant key &amp; parent link</td></tr>
        <tr><td><code>sku</code></td><td><code>text</code></td><td>UNIQUE, NOT NULL</td><td>Warehouse SKU (e.g., <code>ACM07-L</code>)</td></tr>
        <tr><td><code>size</code>, <code>colorway</code></td><td><code>text</code></td><td>UNIQUE(<code>product_id</code>,<code>size</code>,<code>colorway</code>)</td><td><code>S</code>, <code>M</code>, <code>L</code>, <code>XL</code>, <code>XXL</code></td></tr>
        <tr><td><code>stock_qty</code>, <code>reorder_level</code></td><td><code>int</code></td><td>CHECK &gt;= 0</td><td>Live inventory &amp; low-stock threshold</td></tr>
      </tbody>
    </table>

    <h3>Table: <code>public.price_tiers</code> — 6-Tier Variable Bulk Rates</h3>
    <table>
      <thead><tr><th>Column</th><th>Type</th><th>Constraints</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td><code>id</code>, <code>product_id</code></td><td><code>uuid</code></td><td>PK / FK → <code>products.id</code></td><td>Tier key &amp; parent link</td></tr>
        <tr><td><code>label</code></td><td><code>text</code></td><td>NOT NULL</td><td>e.g., <code>Bulk (100+)</code>, <code>Factory (1,000+)</code></td></tr>
        <tr><td><code>min_qty</code>, <code>max_qty</code></td><td><code>int</code></td><td>UNIQUE(<code>product_id</code>,<code>min_qty</code>)</td><td>Inclusive quantity bracket (<code>max_qty</code> NULL = open)</td></tr>
        <tr><td><code>unit_price_npr</code></td><td><code>numeric(12,2)</code></td><td>CHECK &gt;= 0</td><td>Gated wholesale price per unit</td></tr>
      </tbody>
    </table>
  </section>

  <!-- PAGE 19: DATA DICTIONARY PART 2 -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 3 · System Design &amp; Architecture</span><span>Page 12</span></div>
    <h2>3.4 Complete Database Data Dictionary (Tables 6–10)</h2>
    <h3>Table: <code>public.orders</code> — Confirmed &amp; Pending Wholesale Orders</h3>
    <table>
      <thead><tr><th>Column</th><th>Type</th><th>Constraints</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td><code>id</code>, <code>order_number</code></td><td><code>uuid</code> / <code>text</code></td><td>PK / UNIQUE</td><td>System key &amp; <code>ORD-YYYY-NNNNN</code></td></tr>
        <tr><td><code>company_id</code>, <code>placed_by</code></td><td><code>uuid</code></td><td>FK, indexed</td><td>Tenant company &amp; buyer user</td></tr>
        <tr><td><code>po_number</code></td><td><code>text</code></td><td>nullable</td><td>Buyer internal purchase order reference</td></tr>
        <tr><td><code>status</code></td><td><code>order_status</code></td><td>default <code>'pending_payment'</code></td><td>FSM lifecycle state</td></tr>
        <tr><td><code>payment_method</code></td><td><code>payment_method</code></td><td>NOT NULL</td><td><code>KHALTI</code>, <code>COD</code>, <code>BANK_TRANSFER</code>, <code>NET_30</code></td></tr>
        <tr><td><code>payment_status</code></td><td><code>payment_status</code></td><td>default <code>'unpaid'</code></td><td><code>unpaid</code> | <code>pending</code> | <code>paid</code> | <code>failed</code></td></tr>
        <tr><td><code>khalti_pidx</code>, <code>paid_at</code></td><td><code>text</code> / <code>timestamptz</code></td><td>nullable</td><td>Khalti lookup token &amp; verification time</td></tr>
        <tr><td><code>subtotal_npr</code>, <code>shipping_npr</code>, <code>vat_npr</code>, <code>total_npr</code></td><td><code>numeric(12,2)</code></td><td>CHECK &gt;= 0</td><td>Authoritative server-computed totals</td></tr>
      </tbody>
    </table>

    <h3>Table: <code>public.order_items</code> &amp; <code>public.quote_items</code> — Immutable Snapshots</h3>
    <table>
      <thead><tr><th>Column</th><th>Type</th><th>Constraints</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td><code>order_id</code> / <code>quote_id</code></td><td><code>uuid</code></td><td>FK, cascade, indexed</td><td>Parent order or RFQ quote</td></tr>
        <tr><td><code>product_id</code>, <code>variant_id</code></td><td><code>uuid</code></td><td>FK, restrict, indexed</td><td>Referenced jersey &amp; SKU</td></tr>
        <tr><td><code>sku_snapshot</code>, <code>title_snapshot</code>, <code>size_snapshot</code></td><td><code>text</code></td><td>NOT NULL</td><td>Frozen values for invoice integrity</td></tr>
        <tr><td><code>quantity</code>, <code>unit_price_npr</code>, <code>line_total_npr</code></td><td><code>int</code> / <code>numeric</code></td><td>CHECK &gt; 0 / &gt;= 0</td><td>Ordered qty &amp; locked tier rate</td></tr>
      </tbody>
    </table>

    <h3>Table: <code>public.quotes</code> — Formal Request for Quotations (RFQs)</h3>
    <table>
      <thead><tr><th>Column</th><th>Type</th><th>Constraints</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td><code>id</code>, <code>quote_number</code></td><td><code>uuid</code> / <code>text</code></td><td>PK / UNIQUE</td><td>System key &amp; <code>RFQ-YYYY-NNNNN</code></td></tr>
        <tr><td><code>company_id</code>, <code>requested_by</code></td><td><code>uuid</code></td><td>FK, indexed</td><td>Tenant &amp; submitting user</td></tr>
        <tr><td><code>status</code></td><td><code>quote_status</code></td><td>default <code>'submitted'</code></td><td><code>draft</code> → <code>submitted</code> → <code>quoted</code> → <code>converted</code></td></tr>
        <tr><td><code>buyer_notes</code>, <code>admin_notes</code>, <code>valid_until</code></td><td><code>text</code> / <code>date</code></td><td>nullable</td><td>Negotiation comments &amp; expiry date</td></tr>
      </tbody>
    </table>

    <h3>Table: <code>public.audit_logs</code> — Append-Only Privileged Event Log</h3>
    <table>
      <thead><tr><th>Column</th><th>Type</th><th>Constraints</th><th>Description</th></tr></thead>
      <tbody>
        <tr><td><code>id</code>, <code>actor_id</code></td><td><code>uuid</code></td><td>PK / FK, indexed</td><td>Event ID &amp; acting user</td></tr>
        <tr><td><code>action</code>, <code>entity_type</code>, <code>entity_id</code></td><td><code>text</code> / <code>uuid</code></td><td>indexed</td><td>e.g., <code>order.created</code>, <code>company.approved</code></td></tr>
        <tr><td><code>payload</code>, <code>created_at</code></td><td><code>jsonb</code> / <code>timestamptz</code></td><td>NOT NULL</td><td>Structured immutable metadata</td></tr>
      </tbody>
    </table>

    <h3>Table 3.1 — Six-Tier Variable Bulk Pricing Schedule (Example: AC Milan 06/07)</h3>
    <table>
      <thead><tr><th>Tier Label</th><th>Quantity Range</th><th>Multiplier</th><th>Unit Price (NPR)</th><th>Est. Retail Margin (MSRP Rs. 2,200)</th></tr></thead>
      <tbody>
        <tr><td>Starter (10+)</td><td>10 – 49 pcs</td><td>1.00×</td><td>Rs. 1,520</td><td>31%</td></tr>
        <tr><td>Retail (50+)</td><td>50 – 99 pcs</td><td>0.92×</td><td>Rs. 1,398</td><td>36%</td></tr>
        <tr><td>Bulk (100+)</td><td>100 – 199 pcs</td><td>0.85×</td><td>Rs. 1,292</td><td>41%</td></tr>
        <tr><td>Wholesale (200+)</td><td>200 – 499 pcs</td><td>0.78×</td><td>Rs. 1,186</td><td>46%</td></tr>
        <tr><td>Distributor (500+)</td><td>500 – 999 pcs</td><td>0.70×</td><td>Rs. 1,064</td><td>52%</td></tr>
        <tr><td>Factory (1,000+)</td><td>1,000+ pcs</td><td>0.62×</td><td>Rs. 942</td><td>57%</td></tr>
      </tbody>
    </table>
  </section>

  <!-- PAGE 20: RLS & SEQUENCE DIAGRAM -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 3 · System Design &amp; Architecture</span><span>Page 13</span></div>
    <h2>3.5 Row-Level Security (RLS) &amp; Auth Sequence</h2>
    <div class="diagram-card">
      <div class="mermaid">
sequenceDiagram
    participant B as Buyer Browser
    participant MW as Next.js Middleware
    participant AUTH as Supabase Auth
    participant API as POST /api/orders
    participant DB as PostgreSQL (RLS + RPC)

    B->>MW: HTTP Request + SSR Cookies
    MW->>AUTH: supabase.auth.getClaims()
    AUTH-->>MW: Signed JWT Claims (sub)
    MW->>API: Forward Authenticated Request
    API->>DB: Read profile role & company.status
    DB-->>API: role=buyer, status=approved
    API->>API: Validate payload with Zod
    API->>DB: RPC submit_order_from_cart()
    DB->>DB: Lock variants (FOR UPDATE)
    DB->>DB: Validate MOQ and stock
    DB->>DB: Recompute tier, VAT 13% and freight
    DB->>DB: Insert order and audit_log
    DB-->>API: Atomic order_id
    API-->>B: 201 Created { order }
      </div>
    </div>
    <p class="caption">Figure 3.4: Authenticated order placement and server-side authority sequence.</p>

    <h3>Row-Level Security Policy Matrix</h3>
    <table>
      <thead><tr><th>Table</th><th><code>anon</code> (Guest)</th><th>Approved Buyer (Own)</th><th>Buyer (Other Tenant)</th><th>Admin</th></tr></thead>
      <tbody>
        <tr><td><code>products</code> (active)</td><td>SELECT</td><td>SELECT</td><td>SELECT</td><td>ALL</td></tr>
        <tr><td><code>product_variants</code></td><td>SELECT</td><td>SELECT</td><td>SELECT</td><td>ALL</td></tr>
        <tr><td><code>price_tiers</code></td><td>DENY</td><td>SELECT</td><td>—</td><td>ALL</td></tr>
        <tr><td><code>companies</code></td><td>DENY</td><td>SELECT own</td><td>DENY</td><td>ALL</td></tr>
        <tr><td><code>profiles</code></td><td>DENY</td><td>SELECT / UPDATE own (non-role)</td><td>DENY</td><td>ALL</td></tr>
        <tr><td><code>quotes</code> / <code>quote_items</code></td><td>DENY</td><td>SELECT / INSERT own</td><td>DENY</td><td>ALL</td></tr>
        <tr><td><code>orders</code> / <code>order_items</code></td><td>DENY</td><td>SELECT own (writes via RPC)</td><td>DENY</td><td>SELECT / UPDATE</td></tr>
        <tr><td><code>audit_logs</code></td><td>DENY</td><td>DENY</td><td>DENY</td><td>SELECT</td></tr>
      </tbody>
    </table>
    <p class="caption">Table 3.2: Multi-tenant PostgreSQL RLS matrix (all helpers live in non-exposed <code>private</code> schema).</p>
  </section>

  <!-- PAGE 21: LINEAR PAYMENT & FSM -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 3 · System Design &amp; Architecture</span><span>Page 14</span></div>
    <h2>3.6 Linear 4-Step Payment Pipeline &amp; FSMs</h2>
    <div class="diagram-card">
      <div class="mermaid">
flowchart LR
    S1["Step 1\nCart & MOQ\n(/cart)"] --> S2["Step 2\nPO & Shipping\n(/checkout)"]
    S2 -->|"Khalti Selected"| S3["Step 3\nPayment Auth\n(/payment/khalti/sandbox\nor Live Khalti v2)"]
    S2 -->|"COD / Bank / Net-30"| S4["Step 4\nOrder & Email Receipt\n(Pseudo Email + VAT Invoice)"]
    S3 -->|"Server Lookup Verify\n(status + exact paisa)"| S4
      </div>
    </div>
    <p class="caption">Figure 3.5: Linear four-step payment process ensuring transparent buyer progression.</p>

    <h2>Order &amp; Quote Finite State Machines</h2>
    <p>Explicit transition maps inside <code>src/domain/workflow.ts</code> prevent illegal jumps (e.g., reopening a cancelled or delivered order).</p>
    <div class="diagram-card">
      <div class="mermaid">
flowchart LR
    Init(("Start")) --> PP["pending_payment"]
    PP -->|"paid"| CF["confirmed"]
    PP -->|"cancel"| CX["cancelled"]
    CF -->|"packed"| PR["processing"]
    PR -->|"shipped"| SH["shipped"]
    SH -->|"signed"| DL["delivered"]
    DL --> Done(("End"))
    CX --> Done
      </div>
    </div>
    <p class="caption">Figure 3.6: Order lifecycle Finite State Machine (<code>ORDER_STATUS_TRANSITIONS</code>).</p>
  </section>

  <!-- PAGE 22: RECOMMENDATION ENGINE -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 3 · System Design &amp; Architecture</span><span>Page 15</span></div>
    <h2>3.7 Three-Strategy Rule-Based Recommendation Engine</h2>
    <p>Every jersey page displays three distinct, non-ML recommendation rows implemented as pure deterministic functions in <code>src/domain/recommendations.ts</code> — zero user tracking, zero cold-start blank shelves, and full academic explainability.</p>
    <div class="diagram-card tall">
      <div class="mermaid">
flowchart TB
    T["Target Jersey Viewed\n(e.g., AC Milan 2006/07)"]
    T --> R1["Algorithm 1: Similar Archive Kits\n+3 Same League (Category)\n+2 Same Collection\n+2 Same Era\n+1 Same Kit Type"]
    T --> R2["Algorithm 2: Comparable Margin Band\nMargin = ((MSRP - Base) / MSRP) * 100\nDist = 0.6*|ΔMargin| + 0.4*|ΔPrice%|"]
    T --> R3["Algorithm 3: Frequently Ordered Together\nCount distinct non-cancelled orders\ncontaining both Target and Candidate\nCold-start fallback: same league featured"]
    R1 --> Out["Rendered as 3 Explainable Grids\nEach card displays its exact reason"]
    R2 --> Out
    R3 --> Out
      </div>
    </div>
    <p class="caption">Figure 3.7: Three deterministic rule-based recommendation pipelines.</p>

    <table>
      <thead><tr><th>Algorithm</th><th>Input Signals</th><th>Time Complexity</th><th>Cold-Start Strategy</th></tr></thead>
      <tbody>
        <tr><td>Similar Archive Kits</td><td>Category, Collection, Era, Kit Type</td><td><code>O(N log N)</code></td><td>Always works from catalog metadata</td></tr>
        <tr><td>Comparable Margin Band</td><td>MSRP, Base Wholesale Price</td><td><code>O(N log N)</code></td><td>Always works from pricing fields</td></tr>
        <tr><td>Frequently Ordered Together</td><td>Historical <code>order_items</code> pairs</td><td><code>O(O × K + N log N)</code></td><td>Falls back to same-category featured kits</td></tr>
      </tbody>
    </table>
    <p class="caption">Table 3.3: Complexity and cold-start analysis of the recommendation engine.</p>
  </section>

  <!-- PAGE 23: DESIGN SYSTEM -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 3 · System Design &amp; Architecture</span><span>Page 16</span></div>
    <h2>3.8 Neo-Brutalist &amp; Mobile-First Design System</h2>
    <p>Inspired by the sharp, editorial aesthetic of Retro Kit Nepal, the UI rejects blurry shadows and rounded pills in favor of stark geometry (<code>0px</code> corners, <code>2px solid #0A0A0A</code> borders), high-contrast WCAG AA/AAA readability, and fast scannable tabular figures.</p>
    <table>
      <thead><tr><th>Token / Rule</th><th>Value</th><th>Usage</th></tr></thead>
      <tbody>
        <tr><td><code>--background</code></td><td><code>#FFFFFF</code></td><td>Main canvas, cards, inputs, tables</td></tr>
        <tr><td><code>--foreground</code></td><td><code>#0A0A0A</code></td><td>Primary ink, <code>2px</code> borders, dark banners</td></tr>
        <tr><td><code>--accent</code></td><td><code>#D4FF00</code></td><td>Electric neon volt badges, active tier, hovers</td></tr>
        <tr><td><code>--muted</code></td><td><code>#F4F4F5</code></td><td>Studio flat-lay backdrop &amp; secondary strips</td></tr>
        <tr><td><code>--danger</code> / <code>--success</code></td><td><code>#DC2626</code> / <code>#15803D</code></td><td>MOQ deficit, low stock, approved/paid states</td></tr>
        <tr><td>Display Font</td><td><code>Oswald</code> (500–700)</td><td>Uppercase titles, nav tabs, prices, buttons</td></tr>
        <tr><td>Body / Data Font</td><td><code>Space Mono</code> (400, 700)</td><td>Specs, SKUs, invoices, email receipts (<code>tabular-nums</code>)</td></tr>
      </tbody>
    </table>
    <h3>Responsive Breakpoint Strategy</h3>
    <table>
      <thead><tr><th>Viewport Class</th><th>Width</th><th>Key Layout Adaptation</th></tr></thead>
      <tbody>
        <tr><td>Samsung Galaxy / Compact Android</td><td><code>360×800</code></td><td>Single-col grid, collapsible Filters button, sticky 5-tab bar, safe-area inset</td></tr>
        <tr><td>iPhone / Redmi Standard</td><td><code>390×844</code></td><td>40px+ touch steppers, slide-over Cart Drawer, products visible above fold</td></tr>
        <tr><td>Tablet / Small Laptop</td><td><code>768px–1023px</code></td><td>2–3 col catalog grid, connected bordered desktop header tabs</td></tr>
        <tr><td>Desktop Widescreen</td><td><code>1440×900+</code></td><td>Split hero w/ 6-tier ladder, persistent sidebar filters, 3–4 col grids</td></tr>
      </tbody>
    </table>
    <p class="caption">Table 3.4: Design tokens and multi-device responsive adaptation rules.</p>
  </section>

  <!-- PAGE 24: CHAPTER 4 — TECH STACK -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 4 · Implementation, Screenshots &amp; Testing</span><span>Page 17</span></div>
    <h1 class="chapter"><span class="ch-num">Chapter 4</span>Implementation, Screenshots &amp; Testing</h1>
    <h2>4.1 Technology Stack &amp; Repository Layout</h2>
    <table>
      <thead><tr><th>Layer</th><th>Technology &amp; Version</th><th>Purpose</th></tr></thead>
      <tbody>
        <tr><td>Web Framework</td><td>Next.js <code>15.5.31</code> (App Router)</td><td>SSR/RSC rendering, API routes, patched for <code>CVE-2025-66478</code></td></tr>
        <tr><td>UI Runtime</td><td>React <code>19.0.0</code>, Tailwind CSS <code>3.4.17</code></td><td>Component architecture &amp; neo-brutalist utility tokens</td></tr>
        <tr><td>Type System</td><td>TypeScript <code>5.7.2</code> (<code>strict</code>)</td><td>Compile-time safety incl. <code>noUncheckedIndexedAccess</code></td></tr>
        <tr><td>Validation</td><td>Zod <code>3.24.1</code></td><td>Runtime input validation across forms &amp; REST APIs</td></tr>
        <tr><td>Database &amp; Auth</td><td>Supabase PostgreSQL + <code>@supabase/ssr@0.10.0</code></td><td>Relational data, private RLS, <code>getClaims()</code> middleware</td></tr>
        <tr><td>Payments</td><td>Khalti ePayment v2 + COD</td><td>Server-verified initiate/lookup + Cash on Delivery</td></tr>
        <tr><td>Testing / Lint</td><td>Vitest <code>2.1.9</code>, ESLint <code>9</code></td><td>Unit test suite &amp; static code analysis</td></tr>
        <tr><td>CI/CD &amp; Hosting</td><td>GitHub Actions + Vercel Hobby</td><td>Automated build gates &amp; global HTTPS deploys</td></tr>
      </tbody>
    </table>
    <pre>kitline-b2b/
├── .github/workflows/ci.yml      # GitHub Actions: npm ci -> tsc -> lint -> test -> build
├── docs/                         # SDLC suite, 4 ADRs, report Markdown, HTML & screenshots
├── public/images/products/       # 9 studio flat-lay retro jersey JPEGs (~400–500 KB each)
├── supabase/migrations/          # Versioned SQL migrations 0001 through 0006 + seed.sql
├── src/
│   ├── app/                      # App Router pages, 11 API routes, Khalti sandbox/callback, SEO
│   ├── components/               # UI primitives, CartDrawer, BulkMatrix, AdminAddProductForm
│   ├── config/                   # Brand tokens, env Zod schema, payment methods
│   ├── domain/                   # Pure TS: pricing, recommendations, workflow FSM, csv, validation
│   ├── lib/                      # Supabase SSR clients, getClaims session, Khalti v2, logger
│   └── repositories/             # Ports + Supabase production & memory preview adapters
└── tests/                        # 5 Vitest test suites (18 automated assertions)</pre>
  </section>

  <!-- PAGE 25: CODE LISTINGS 1 -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 4 · Implementation, Screenshots &amp; Testing</span><span>Page 18</span></div>
    <h2>4.2 Core Source Code Listings</h2>
    <h3>Listing 4.1 — 6-Tier Pricing Resolution (<code>src/domain/pricing.ts</code>)</h3>
    <pre>${readSnippet('src/domain/pricing.ts', 1, 56)}</pre>

    <h3>Listing 4.2 — Weighted Attribute &amp; Margin Recommenders (<code>src/domain/recommendations.ts</code>)</h3>
    <pre>${readSnippet('src/domain/recommendations.ts', 1, 64)}</pre>
  </section>

  <!-- PAGE 26: CODE LISTINGS 2 -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 4 · Implementation, Screenshots &amp; Testing</span><span>Page 19</span></div>
    <h3>Listing 4.3 — Khalti ePayment v2 Server Client (<code>src/lib/payments/khalti.ts</code>)</h3>
    <pre>${readSnippet('src/lib/payments/khalti.ts', 30, 102)}</pre>

    <h3>Listing 4.4 — CSV Quick-Order Parser (<code>src/domain/csv.ts</code>)</h3>
    <pre>${readSnippet('src/domain/csv.ts', 1, 60)}</pre>
  </section>

  <!-- PAGE 27: CODE LISTINGS 3 & SEO -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 4 · Implementation, Screenshots &amp; Testing</span><span>Page 20</span></div>
    <h3>Listing 4.5 — Hardened Onboarding Trigger (<code>supabase/migrations/0005_onboarding_trigger.sql</code>)</h3>
    <pre>${readSnippet('supabase/migrations/0005_onboarding_trigger.sql', 1, 55)}</pre>

    <h2>4.3 Subtle, Analytics-Free SEO Implementation</h2>
    <p>In strict compliance with the syllabus and privacy goals, <strong>no Google Analytics, Facebook Pixel, or Twitter tracking scripts</strong> exist anywhere in the codebase. Instead, clean organic search signals are built directly into Next.js:</p>
    <ul>
      <li><strong>Dynamic Metadata API:</strong> Every jersey route exports <code>generateMetadata()</code> generating unique title, description, canonical link, and OpenGraph tags.</li>
      <li><strong>JSON-LD Structured Data:</strong> Emits <code>schema.org/Product</code> JSON-LD while intentionally omitting gated wholesale prices from public crawlers.</li>
      <li><strong>Dynamic Sitemap &amp; Robots:</strong> <code>src/app/sitemap.ts</code> lists all public pages &amp; active jerseys; <code>src/app/robots.ts</code> blocks private paths (<code>/admin</code>, <code>/account</code>, <code>/api</code>, <code>/cart</code>, <code>/checkout</code>, <code>/payment</code>).</li>
    </ul>
    <pre>${readSnippet('src/app/sitemap.ts', 1, 25)}</pre>
  </section>

  <!-- PAGE 28: SCREENSHOTS 1 (HOME) -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 4 · Live System Screenshots</span><span>Page 21</span></div>
    <h2>4.4 Live Production Screenshots (<code>https://kitline-b2b.vercel.app</code>)</h2>
    <div class="shot-card">
      <img src="screenshots/01-home-full-desktop.png" alt="RetroKit B2B Desktop Homepage" />
    </div>
    <p class="caption">Figure 4.1: Desktop Homepage (<code>/</code>, 1440×900) showing marquee, connected bordered nav, split hero, 6-tier bulk rate ladder, value pillars, and 6 league categories.</p>
  </section>

  <!-- PAGE 29: SCREENSHOTS 2 (SHOP) -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 4 · Live System Screenshots</span><span>Page 22</span></div>
    <div class="shot-card">
      <img src="screenshots/02-shop-desktop.png" alt="RetroKit B2B Wholesale Catalog" />
    </div>
    <p class="caption">Figure 4.2: Wholesale Catalog (<code>/shop</code>) displaying <strong>14 Products Ready</strong> from live Supabase Postgres with bespoke studio jersey photography, League/Collection/Kit Type/Era/Size filters, and gated <em>Trade Login for Price</em> badges.</p>
  </section>

  <!-- PAGE 30: SCREENSHOTS 3 (PRODUCT + RECOMMENDERS) -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 4 · Live System Screenshots</span><span>Page 23</span></div>
    <div class="shot-card">
      <img src="screenshots/03-product-desktop.png" alt="Product Detail with 6-Tier Lock and 3 Recommenders" />
    </div>
    <p class="caption">Figure 4.3: Product Detail Page (<code>/product/ac-milan-2007-athens-retro-home</code>) showing studio flat-lay photo, technical specs, locked 6-tier wholesale card (<code>10+</code> to <code>1,000+ pcs</code>), and all <strong>3 rule-based recommendation grids</strong>.</p>
  </section>

  <!-- PAGE 31: SCREENSHOTS 4 (WHOLESALE + CART + ADMIN) -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 4 · Live System Screenshots</span><span>Page 24</span></div>
    <div class="shot-card">
      <img src="screenshots/04-wholesale-desktop.png" alt="6-Tier Wholesale Terms Page" />
    </div>
    <p class="caption">Figure 4.4: Wholesale Trade Program (<code>/wholesale</code>) detailing all 6 volume pricing brackets.</p>
    <div class="shot-card">
      <img src="screenshots/07-cart-stepper-desktop.png" alt="Cart Page with Linear 4-Step Stepper" />
    </div>
    <p class="caption">Figure 4.5: Bulk Cart (<code>/cart</code>) displaying the linear 4-step payment progress bar and CSV Quick-Order importer.</p>
  </section>

  <!-- PAGE 32: SCREENSHOTS 5 (REGISTER + LOGIN + ADMIN) -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 4 · Live System Screenshots</span><span>Page 25</span></div>
    <div class="shot-pair">
      <div>
        <div class="shot-card"><img src="screenshots/05-register-desktop.png" alt="Trade Registration Form" /></div>
        <p class="caption">Figure 4.6: Trade Registration (<code>/register</code>) with PAN/VAT validation.</p>
      </div>
      <div>
        <div class="shot-card"><img src="screenshots/06-login-desktop.png" alt="Trade Partner Login" /></div>
        <p class="caption">Figure 4.7: Partner Sign In (<code>/login</code>) wired to Supabase SSR Auth.</p>
      </div>
    </div>
    <div class="shot-card">
      <img src="screenshots/08-admin-desktop.png" alt="Admin Operations Console" />
    </div>
    <p class="caption">Figure 4.8: Admin Console (<code>/admin</code>) featuring KPI summary, Dynamic Catalog Manager, partner approval queue, and active jersey catalog with thumbnails and media badges.</p>
  </section>

  <!-- PAGE 33: SCREENSHOTS 6 (MOBILE) -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 4 · Mobile Responsive Screenshots</span><span>Page 26</span></div>
    <h2>Mobile Viewport Verification (iPhone / Redmi / Samsung)</h2>
    <div class="shot-pair">
      <div>
        <div class="shot-card"><img src="screenshots/09-home-mobile.png" alt="Mobile Homepage" /></div>
        <p class="caption">Figure 4.9: Mobile Homepage (412×915) showing responsive hero, stacked CTAs, and sticky 5-tab bottom navigation bar.</p>
      </div>
      <div>
        <div class="shot-card"><img src="screenshots/10-shop-mobile.png" alt="Mobile Catalog with Collapsible Filters" /></div>
        <p class="caption">Figure 4.10: Mobile Catalog (<code>/shop</code>, 412×915) with collapsible <strong>Filters</strong> button keeping jersey photography visible above the fold.</p>
      </div>
    </div>
  </section>

  <!-- PAGE 34: DETAILED TEST CASES PART 1 -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 4 · Testing &amp; Verification</span><span>Page 27</span></div>
    <h2>4.5 Detailed Test Case Matrix (TC-01 – TC-18: Automated Unit Tests)</h2>
    <p>Every business rule in <code>src/domain/</code> is verified deterministically via <strong>Vitest 2.1.9</strong> with zero mocks or external network dependency.</p>
    <table>
      <thead><tr><th style="width:48px;">ID</th><th>Module</th><th>Test Scenario &amp; Input</th><th>Expected Output</th><th>Actual</th><th style="width:48px;">Status</th></tr></thead>
      <tbody>
        <tr><td>TC-01</td><td>pricing</td><td>Read tier breakpoints on seeded jersey</td><td><code>[10, 50, 100, 200, 500, 1000]</code></td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-02</td><td>pricing</td><td>Unit price for 10 / 50 / 100 / 200 / 500 / 1200 pcs</td><td>Starter → Factory multipliers (1.00–0.62×)</td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-03</td><td>pricing</td><td>Next tier nudge at 160 pcs</td><td><code>Wholesale (200+)</code>, 40 pcs needed</td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-04</td><td>pricing</td><td>Order 4×S + 3×M (7 pcs &lt; MOQ 10)</td><td><code>isOrderable=false</code>, shortfall 3</td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-05</td><td>pricing</td><td>100×M @ Rs. 1,292 (≥ Rs. 50,000 freight)</td><td>Sub 129,200; Ship 0; VAT 16,796; Total 145,996</td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-06</td><td>pricing</td><td>Margin % for MSRP 2200, cost 1100 &amp; MSRP 0</td><td><code>50</code> and <code>0</code></td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-07</td><td>workflow</td><td>Company: pending→approved, approved→pending</td><td><code>true</code> / <code>false</code></td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-08</td><td>workflow</td><td>Order: pending→confirmed, shipped→cancelled</td><td><code>true</code> / <code>false</code> + throw on delivered→confirmed</td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-09</td><td>workflow</td><td>Quote: submitted→quoted→accepted→converted</td><td>Allowed; rejected→accepted blocked</td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-10</td><td>csv</td><td>CSV header + mixed case duplicate <code>acm07-m</code></td><td>Normalized &amp; summed to qty 15</td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-11</td><td>csv</td><td>Malformed lines (<code>BADLINE</code>, <code>abc</code>, <code>-3</code>)</td><td>3 line errors; valid row kept</td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-12</td><td>validation</td><td>Valid company registration payload</td><td><code>success: true</code></td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-13</td><td>validation</td><td>Bad tax ID (<code>bad id!</code>) &amp; short password</td><td><code>success: false</code> w/ field issues</td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-14</td><td>validation</td><td>Order with empty <code>items: []</code></td><td><code>success: false</code></td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-15</td><td>recommender</td><td>Similar kits for Arsenal 2003/04</td><td>Liverpool 2005 &amp; Man Utd 1998 tie at score 5</td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-16</td><td>recommender</td><td>Comparable margin band for AC Milan 06/07</td><td>3 distinct jerseys w/ margin-band reason</td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-17</td><td>recommender</td><td>Co-occurrence for AC Milan from historical orders</td><td>Returns Man Utd, Arsenal &amp; Barcelona</td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-18</td><td>recommender</td><td>Co-occurrence with empty order history</td><td>Cold-start fallback returns 3 active kits</td><td>Exact match</td><td><span class="badge-pass">PASS</span></td></tr>
      </tbody>
    </table>
    <p class="caption">Table 4.2: Automated Vitest unit test cases (TC-01 through TC-18).</p>
  </section>

  <!-- PAGE 35: TEST CASES PART 2 + REAL CLI OUTPUT -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 4 · Testing &amp; Verification</span><span>Page 28</span></div>
    <h2>Integration, Security, Payment &amp; Mobile QA (TC-19 – TC-30)</h2>
    <table>
      <thead><tr><th style="width:48px;">ID</th><th>Area</th><th>Scenario Verified</th><th>Expected</th><th>Observed</th><th style="width:48px;">Status</th></tr></thead>
      <tbody>
        <tr><td>TC-19</td><td>Security</td><td>Unauthenticated visit to <code>/shop</code></td><td>Wholesale prices hidden (<code>Trade Login for Price</code>)</td><td>Locked on all cards</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-20</td><td>Auth/DB</td><td>Signup via <code>/register</code> on live Supabase</td><td>Trigger sets <code>role='buyer'</code>, <code>status='pending'</code></td><td>Verified live in DB</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-21</td><td>RBAC</td><td>Admin approves buyer in <code>/admin</code></td><td>Company status flips to <code>approved</code>, unlocks prices</td><td>Verified live</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-22</td><td>CRUD</td><td>Admin adds new jersey via Dynamic Catalog Manager</td><td>Creates jersey + 6 tiers + S–XXL SKUs live</td><td>Live count grew 12→14</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-23</td><td>Cart</td><td>Open slide-over Cart Drawer on Samsung <code>360×800</code></td><td>Drawer fits cleanly &amp; closes on <code>X</code></td><td>Verified OK</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-24</td><td>Payment</td><td>Khalti linear Step 3 → Step 4 callback</td><td>Validates <code>pidx</code> + amount; renders pseudo email</td><td>Verified build &amp; flow</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-25</td><td>Mobile</td><td>Horizontal overflow on <code>360×800</code> &amp; <code>390×844</code></td><td><code>0px</code> horizontal overflow</td><td><code>0px</code> overflow</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-26</td><td>Mobile</td><td>Collapsible <code>Filters</code> toggle on <code>/shop</code></td><td>Expands/collapses cleanly above product grid</td><td>Verified OK</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-27</td><td>PWA</td><td>Fetch <code>/manifest.webmanifest</code></td><td>HTTP 200 valid JSON manifest</td><td>HTTP 200 OK</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-28</td><td>SEO</td><td>Fetch <code>/sitemap.xml</code> &amp; <code>/robots.txt</code></td><td>Active jersey URLs indexed; admin disallowed</td><td>Built &amp; verified</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-29</td><td>Health</td><td>GET <code>https://kitline-b2b.vercel.app/api/health</code></td><td>HTTP 200, <code>adapter: "supabase"</code></td><td>Confirmed live</td><td><span class="badge-pass">PASS</span></td></tr>
        <tr><td>TC-30</td><td>Advisors</td><td>Supabase Security &amp; Performance linters</td><td>0 critical errors, 0 unindexed FKs</td><td>2 intentional RPC WARNs</td><td><span class="badge-info">NOTE</span></td></tr>
      </tbody>
    </table>

    <h3>Real Verbatim CLI Test Output (<code>npx vitest run --reporter=verbose</code>)</h3>
    <pre class="cli">${vitestOutput}</pre>
  </section>

  <!-- PAGE 36: CI/CD -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 4 · CI/CD &amp; Deployment</span><span>Page 29</span></div>
    <h2>4.6 CI/CD Pipeline &amp; Production Deployment</h2>
    <div class="diagram-card">
      <div class="mermaid">
flowchart LR
    Dev["Developer Push\n(git push main)"] --> GH["GitHub Repo\nMarky909/kitline-b2b"]
    GH --> CI["GitHub Actions CI\nnpm ci → tsc → eslint\n→ vitest → next build"]
    GH --> VC["Vercel Build\nNext.js 15.5.31\nNode 22.x"]
    VC --> Edge["Global HTTPS\nkitline-b2b.vercel.app"]
    Edge --> SB["Supabase Postgres\nap-south-1 (Mumbai)"]
      </div>
    </div>
    <p class="caption">Figure 4.11: Continuous integration and automatic production deployment pipeline.</p>

    <h3>Security Hardening Highlights</h3>
    <ul>
      <li><strong>CVE Remediation:</strong> Upgraded Next.js from <code>15.1.3</code> to <strong><code>15.5.31</code></strong> to patch <code>CVE-2025-66478</code>.</li>
      <li><strong>Modern Supabase Keys:</strong> Uses <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> (<code>sb_publishable_...</code>) instead of deprecated legacy <code>anon</code> keys.</li>
      <li><strong>HTTP Security Headers:</strong> <code>X-Frame-Options: DENY</code>, <code>X-Content-Type-Options: nosniff</code>, <code>Referrer-Policy</code>, and <code>Permissions-Policy</code> configured in <code>next.config.ts</code>.</li>
      <li><strong>Zero Committed Secrets:</strong> <code>.env.local</code> is gitignored; Vercel stores runtime environment variables securely.</li>
    </ul>

    <h3>Git Commit Progression Summary</h3>
    <table>
      <thead><tr><th style="width:90px;">Commit</th><th>Milestone Summary</th></tr></thead>
      <tbody>
        <tr><td><code>701f7b6</code></td><td>Scaffold full-stack B2B platform with SDLC docs, schema, domain engine, UI &amp; tests</td></tr>
        <tr><td><code>83fdce7</code></td><td>Harden RLS in <code>private</code> schema, add FK indexes, publishable keys &amp; <code>getClaims()</code> middleware</td></tr>
        <tr><td><code>b08857e</code></td><td>Rebrand to RetroKit B2B &amp; implement 6-tier bulk pricing (<code>10</code>–<code>1,000+</code> pcs)</td></tr>
        <tr><td><code>60dadb3</code></td><td>Add three simple rule-based jersey recommenders with unit tests</td></tr>
        <tr><td><code>6cf42d7</code></td><td>Wire Khalti ePayment v2 verification flow alongside COD</td></tr>
        <tr><td><code>93fa33f</code></td><td>Gate wholesale prices behind approval, add subtle SEO files &amp; update docs</td></tr>
        <tr><td><code>9b30bf1</code></td><td>Merge overlapping profile update RLS policies (resolved Advisor warning)</td></tr>
        <tr><td><code>bddf15f</code></td><td>Upgrade Next.js to <code>15.5.31</code>, wire live Supabase auth flows &amp; commit lockfile</td></tr>
        <tr><td><code>e3ca008</code></td><td>Add 9 studio jersey photos, expand catalog to 12 kits &amp; Collection/Kit Type filters</td></tr>
        <tr><td><code>017c7f4</code></td><td>Add slide-over Cart Drawer, Quick Add, Dynamic Admin CRUD, PWA manifest &amp; mobile polish</td></tr>
        <tr><td><code>72b8a2e</code></td><td>Add linear 4-step payment flow, Khalti sandbox screen &amp; pseudo email receipt</td></tr>
      </tbody>
    </table>
  </section>

  <!-- PAGE 37: CHAPTER 5 + REFERENCES -->
  <section class="sheet">
    <div class="running-head"><span>Chapter 5 · Conclusion &amp; References</span><span>Page 30</span></div>
    <h1 class="chapter"><span class="ch-num">Chapter 5</span>Conclusion &amp; Future Enhancements</h1>
    <h2>5.1 Conclusion</h2>
    <p>
      <strong>RetroKit B2B</strong> demonstrates that academic coursework can meet real-world production engineering standards. The platform replaces manual wholesale spreadsheets with a cohesive, responsive, and secure B2B e-commerce system delivering six-tier variable bulk pricing (<code>10</code>–<code>1,000+</code> pcs), strict multi-tenant PostgreSQL RLS gating, dynamic carting and catalog CRUD, a linear four-step Khalti/COD payment pipeline with pseudo confirmation email receipts, subtle analytics-free SEO, and three explainable rule-based recommendation algorithms — all continuously tested and live at <strong>https://kitline-b2b.vercel.app</strong>.
    </p>
    <h2>5.2 Lessons Learned</h2>
    <ul>
      <li><strong>Database-Enforced Security:</strong> Moving RLS helpers to a non-exposed <code>private</code> schema and locking signup roles in a trigger prevents client-side privilege escalation.</li>
      <li><strong>Pure Domain Architecture:</strong> Isolating pricing, MOQ, FSM, CSV, and recommender logic inside framework-free modules makes automated testing fast (<code>1.1s</code>) and maintainable.</li>
      <li><strong>Mobile-First Verification:</strong> Testing on real <code>360px</code> and <code>390px</code> viewports uncovered concrete UX improvements (collapsible filters, safe-area inset padding, <code>40px+</code> touch steppers).</li>
      <li><strong>Honest Sandbox Engineering:</strong> Separating live Khalti v2 credentials from sandbox simulation lets anyone demonstrate the complete payment lifecycle safely.</li>
    </ul>
    <h2>5.3 Future Enhancements</h2>
    <ol>
      <li>Activate live Khalti NPR merchant keys (<code>KHALTI_SECRET_KEY</code>) for real wallet settlement.</li>
      <li>Integrate transactional SMTP (<strong>Resend</strong> or <strong>Brevo</strong>) to send real emails and lift Supabase free-tier signup rate limits.</li>
      <li>Add drag-and-drop image uploads to Supabase Storage inside <code>/admin</code> and supply photos for the remaining 3 poster jerseys.</li>
      <li>Support multi-warehouse stock allocation across Kathmandu, Chitwan, Pokhara, and Biratnagar.</li>
      <li>Add Playwright end-to-end browser tests in GitHub Actions covering the full register → approve → checkout → invoice flow.</li>
    </ol>

    <h1 class="chapter" style="margin-top:26px;">References</h1>
    <ol style="font-size:9.8pt; line-height:1.7;">
      <li>Tribhuvan University, IOST — <em>B.Sc. CSIT Sixth Semester E-Commerce Syllabus</em>, https://hamrocsit.com/semester/sixth/e-commerce/syllabus/</li>
      <li>Vercel Inc. — <em>Next.js 15 App Router, Metadata &amp; Middleware Documentation</em>, https://nextjs.org/docs</li>
      <li>Supabase Inc. — <em>PostgreSQL Row-Level Security, <code>@supabase/ssr</code> &amp; API Keys Guide</em>, https://supabase.com/docs</li>
      <li>Khalti Digital Wallet — <em>ePayment v2 API Initiate &amp; Lookup Reference</em>, https://docs.khalti.com/khalti-epayment/</li>
      <li>Tailwind Labs — <em>Tailwind CSS v3 Utility-First Documentation</em>, https://tailwindcss.com/docs</li>
      <li>Vitest Team — <em>Vitest Unit Testing Guide</em>, https://vitest.dev/guide/</li>
      <li>Retro Kit Nepal — <em>Visual Storefront Inspiration</em>, https://www.retrokitnepal.com/</li>
    </ol>
  </section>

  <!-- PAGE 38: APPENDICES -->
  <section class="sheet">
    <div class="running-head"><span>Appendices A–C</span><span>Page 31</span></div>
    <h1 class="chapter">Appendix A — REST API Directory</h1>
    <table>
      <thead><tr><th>Method &amp; Endpoint</th><th>Auth</th><th>Purpose</th></tr></thead>
      <tbody>
        <tr><td><code>GET /api/health</code></td><td>Public</td><td>Readiness probe returning active <code>DATA_ADAPTER</code></td></tr>
        <tr><td><code>GET /api/products</code></td><td>Public</td><td>Faceted catalog query (league, collection, era, kitType, size, sort)</td></tr>
        <tr><td><code>GET /api/products/[slug]</code></td><td>Public</td><td>Product detail, variants &amp; tier schedule</td></tr>
        <tr><td><code>POST /api/orders</code></td><td>Approved Buyer</td><td>Zod-validated PO order submission</td></tr>
        <tr><td><code>POST /api/quotes</code></td><td>Approved Buyer</td><td>Formal RFQ quote submission</td></tr>
        <tr><td><code>POST /api/payments/khalti/initiate</code></td><td>Approved Buyer</td><td>Creates Khalti v2 / sandbox checkout session</td></tr>
        <tr><td><code>POST /api/payments/khalti/verify</code></td><td>Server</td><td>Server-side Lookup verifying <code>status</code> + exact paisa</td></tr>
        <tr><td><code>POST /api/admin/companies/[id]/status</code></td><td>Admin</td><td>Approve or suspend buyer company</td></tr>
        <tr><td><code>POST /api/admin/products</code></td><td>Admin</td><td>Publish new jersey + 6 tiers + S–XXL SKUs</td></tr>
        <tr><td><code>PATCH /api/admin/products/[id]</code></td><td>Admin</td><td>Toggle active/featured flags or update <code>image_url</code></td></tr>
        <tr><td><code>PATCH /api/admin/variants/[id]/stock</code></td><td>Admin</td><td>Update SKU warehouse stock count</td></tr>
      </tbody>
    </table>

    <h1 class="chapter" style="margin-top:20px;">Appendix B — SQL Migrations &amp; Team</h1>
    <table>
      <thead><tr><th>Migration File</th><th>Summary</th></tr></thead>
      <tbody>
        <tr><td><code>0001_initial_schema.sql</code></td><td>Enums, 10 relational tables, payment tracking columns, 19 indexes</td></tr>
        <tr><td><code>0002_rls_policies.sql</code></td><td>Non-exposed <code>private</code> helpers &amp; strict tenant-isolated RLS policies</td></tr>
        <tr><td><code>0003_functions.sql</code></td><td><code>next_document_number</code> &amp; atomic <code>submit_order_from_cart</code> RPC</td></tr>
        <tr><td><code>0004_merge_profiles_update_policy.sql</code></td><td>Merged overlapping <code>profiles</code> UPDATE RLS policy</td></tr>
        <tr><td><code>0005_onboarding_trigger.sql</code></td><td>Secure <code>on_auth_user_created</code> trigger (<code>buyer</code> + <code>pending</code>)</td></tr>
        <tr><td><code>0006_product_images_and_catalog.sql</code></td><td>Added <code>image_url</code> &amp; expanded seeded catalog to 12 jerseys / 60 SKUs</td></tr>
      </tbody>
    </table>

    <h2>Group Members &amp; Key Contributions</h2>
    <table>
      <thead><tr><th>S.N.</th><th>Student Name</th><th>Roll No.</th><th>Primary Responsibilities</th></tr></thead>
      <tbody>
        <tr><td>1</td><td><strong>Mark Dangal</strong></td><td><code>80010314</code></td><td>Architecture, Supabase schema/RLS, Next.js App Router, CI/CD &amp; Vercel deploy</td></tr>
        <tr><td>2</td><td><strong>Ashok Kumar Yadav</strong></td><td><code>80010295</code></td><td>Catalog, Bulk Variant Matrix, Dynamic Cart Drawer, Khalti/COD flow &amp; QA</td></tr>
        <tr><td>3</td><td><strong>Nishant Nepal</strong></td><td><code>80010321</code></td><td>Recommenders, SEO (<code>sitemap</code>/<code>robots</code>/JSON-LD), unit tests &amp; documentation</td></tr>
      </tbody>
    </table>

    <h2>Live Project Links</h2>
    <ul>
      <li><strong>Production Website:</strong> <a href="https://kitline-b2b.vercel.app">https://kitline-b2b.vercel.app</a></li>
      <li><strong>Health Check JSON:</strong> <a href="https://kitline-b2b.vercel.app/api/health">https://kitline-b2b.vercel.app/api/health</a></li>
      <li><strong>GitHub Repository:</strong> <a href="https://github.com/Marky909/kitline-b2b">https://github.com/Marky909/kitline-b2b</a></li>
      <li><strong>Supabase Region:</strong> <code>ap-south-1</code> (Mumbai) · Project Ref: <code>spjeizofaxbdpzhfjxui</code></li>
    </ul>
  </section>

  <script type="module">
    import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      securityLevel: 'loose',
      themeVariables: {
        primaryColor: '#f4f4f5',
        primaryTextColor: '#0a0a0a',
        primaryBorderColor: '#0a0a0a',
        lineColor: '#0a0a0a',
        secondaryColor: '#d4ff00',
        tertiaryColor: '#ffffff',
        fontFamily: 'Arial, sans-serif',
        fontSize: '12px'
      },
      flowchart: { htmlLabels: false, curve: 'linear', nodeSpacing: 40, rankSpacing: 46, padding: 12, useMaxWidth: true },
      er: { layoutDirection: 'TB', entityPadding: 12, fontSize: 11, useMaxWidth: true },
      sequence: { actorMargin: 40, messageMargin: 28, boxMargin: 10, useMaxWidth: true },
      state: { htmlLabels: false, useMaxWidth: true }
    });

    const nodes = Array.from(document.querySelectorAll('.mermaid'));
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      const code = el.textContent.trim();
      try {
        const { svg } = await mermaid.render('retrokit-diag-' + i, code);
        el.innerHTML = svg;
        const svgEl = el.querySelector('svg');
        if (svgEl) {
          svgEl.style.maxWidth = '100%';
          svgEl.style.maxHeight = el.closest('.tall') ? '175mm' : '125mm';
          svgEl.style.width = 'auto';
          svgEl.style.height = 'auto';
          svgEl.style.display = 'block';
          svgEl.style.margin = '0 auto';
        }
      } catch (err) {
        el.textContent = 'Diagram render error: ' + err;
      }
    }
    window.__mermaidDone = true;
  </script>
</body>
</html>
`;

const outPath = path.join(__dirname, 'PRINTABLE-REPORT.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log(`Generated ${outPath} (${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)} KB)`);
