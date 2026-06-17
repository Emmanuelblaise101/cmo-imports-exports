const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType,
  LevelFormat, PageNumber, VerticalAlign
} = require('docx');
const fs = require('fs');

const BRAND_RED = "C0392B";
const BRAND_NAVY = "1B2A4A";
const LIGHT_GREY = "F5F5F5";
const MID_GREY = "CCCCCC";
const DARK_TEXT = "1A1A1A";
const MUTED = "666666";

const border = { style: BorderStyle.SINGLE, size: 1, color: MID_GREY };
const borders = { top: border, bottom: border, left: border, right: border };
const noBorder = { style: BorderStyle.NIL, size: 0, color: "FFFFFF" };
const noBorders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 160 },
    children: [new TextRun({ text, bold: true, size: 32, font: "Arial", color: BRAND_NAVY })]
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 120 },
    children: [new TextRun({ text, bold: true, size: 26, font: "Arial", color: BRAND_NAVY })]
  });
}

function h3(text) {
  return new Paragraph({
    spacing: { before: 200, after: 80 },
    children: [new TextRun({ text, bold: true, size: 22, font: "Arial", color: BRAND_NAVY })]
  });
}

function body(text, opts = {}) {
  return new Paragraph({
    spacing: { before: 80, after: 80 },
    children: [new TextRun({ text, size: 20, font: "Arial", color: DARK_TEXT, ...opts })]
  });
}

function muted(text) {
  return new Paragraph({
    spacing: { before: 60, after: 60 },
    children: [new TextRun({ text, size: 18, font: "Arial", color: MUTED, italics: true })]
  });
}

function bullet(text, ref = "bullets") {
  return new Paragraph({
    numbering: { reference: ref, level: 0 },
    spacing: { before: 60, after: 60 },
    children: [new TextRun({ text, size: 20, font: "Arial", color: DARK_TEXT })]
  });
}

function divider() {
  return new Paragraph({
    spacing: { before: 200, after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: MID_GREY, space: 1 } },
    children: []
  });
}

function redRule() {
  return new Paragraph({
    spacing: { before: 120, after: 240 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: BRAND_RED, space: 1 } },
    children: []
  });
}

function labeledRow(label, value) {
  return new TableRow({
    children: [
      new TableCell({
        borders,
        width: { size: 2400, type: WidthType.DXA },
        shading: { fill: LIGHT_GREY, type: ShadingType.CLEAR },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: label, bold: true, size: 19, font: "Arial", color: BRAND_NAVY })] })]
      }),
      new TableCell({
        borders,
        width: { size: 6960, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: value, size: 19, font: "Arial", color: DARK_TEXT })] })]
      })
    ]
  });
}

function twoColRow(left, right, headerRow = false) {
  const shading = headerRow ? { fill: BRAND_NAVY, type: ShadingType.CLEAR } : { fill: "FFFFFF", type: ShadingType.CLEAR };
  const textColor = headerRow ? "FFFFFF" : DARK_TEXT;
  return new TableRow({
    children: [
      new TableCell({
        borders,
        width: { size: 4680, type: WidthType.DXA },
        shading,
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: left, bold: headerRow, size: 19, font: "Arial", color: textColor })] })]
      }),
      new TableCell({
        borders,
        width: { size: 4680, type: WidthType.DXA },
        shading,
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: right, bold: headerRow, size: 19, font: "Arial", color: textColor })] })]
      })
    ]
  });
}

function threeColRow(c1, c2, c3, headerRow = false) {
  const shading = headerRow ? { fill: BRAND_NAVY, type: ShadingType.CLEAR } : { fill: "FFFFFF", type: ShadingType.CLEAR };
  const textColor = headerRow ? "FFFFFF" : DARK_TEXT;
  return new TableRow({
    children: [c1, c2, c3].map(text =>
      new TableCell({
        borders,
        width: { size: 3120, type: WidthType.DXA },
        shading,
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text, bold: headerRow, size: 19, font: "Arial", color: textColor })] })]
      })
    )
  });
}

// Cover block as a table
function coverTable() {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: noBorders,
            width: { size: 9360, type: WidthType.DXA },
            shading: { fill: BRAND_NAVY, type: ShadingType.CLEAR },
            margins: { top: 600, bottom: 600, left: 600, right: 600 },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 200, after: 120 },
                children: [new TextRun({ text: "CMO IMPORTS & EXPORTS", bold: true, size: 52, font: "Arial", color: "FFFFFF" })]
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 0, after: 200 },
                children: [new TextRun({ text: "Product Requirements Document (PRD)", size: 28, font: "Arial", color: "BBBBBB" })]
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 0, after: 120 },
                children: [new TextRun({ text: "Corporate Website Build", size: 24, font: "Arial", color: BRAND_RED, bold: true })]
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 120, after: 80 },
                children: [new TextRun({ text: "Version 1.0  |  June 2026", size: 20, font: "Arial", color: "AAAAAA" })]
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 0, after: 0 },
                children: [new TextRun({ text: "Status: Draft for Review", size: 20, font: "Arial", color: "AAAAAA" })]
              }),
            ]
          })
        ]
      })
    ]
  });
}

function sectionTag(text) {
  return new Table({
    width: { size: 2800, type: WidthType.DXA },
    columnWidths: [2800],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: noBorders,
            width: { size: 2800, type: WidthType.DXA },
            shading: { fill: BRAND_RED, type: ShadingType.CLEAR },
            margins: { top: 60, bottom: 60, left: 120, right: 120 },
            children: [new Paragraph({ children: [new TextRun({ text, bold: true, size: 18, font: "Arial", color: "FFFFFF" })] })]
          })
        ]
      })
    ]
  });
}

const doc = new Document({
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
      {
        reference: "numbers",
        levels: [{
          level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      }
    ]
  },
  styles: {
    default: { document: { run: { font: "Arial", size: 20 } } },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Arial", color: BRAND_NAVY },
        paragraph: { spacing: { before: 360, after: 160 }, outlineLevel: 0 }
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Arial", color: BRAND_NAVY },
        paragraph: { spacing: { before: 280, after: 120 }, outlineLevel: 1 }
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1260, bottom: 1440, left: 1260 }
      }
    },
    children: [

      // COVER
      coverTable(),
      new Paragraph({ spacing: { before: 0, after: 400 }, children: [] }),

      // DOCUMENT INFO TABLE
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2400, 6960],
        rows: [
          labeledRow("Document Owner", "CMO Imports & Exports"),
          labeledRow("Prepared By", "Product & Design Team"),
          labeledRow("Last Updated", "June 2026"),
          labeledRow("Version", "1.0"),
          labeledRow("Status", "Draft for Review"),
          labeledRow("Target Delivery", "Q3 2026"),
        ]
      }),

      divider(),

      // 1. EXECUTIVE SUMMARY
      sectionTag("SECTION 1"),
      h1("Executive Summary"),
      body("CMO Imports & Exports requires a fully designed, publicly accessible corporate website to establish its digital presence, generate qualified leads, and communicate its service offering to international trade partners and prospective clients. This document defines the complete product requirements for that website build."),
      body("The website will serve as the primary digital touchpoint for the company. It must project credibility, clearly present the company's import and export capabilities, and drive inbound enquiries through a structured contact flow. The design reference is the Hemkant Exports website (hemkant.com), adapted to reflect the CMO brand identity with a navy and red colour palette."),
      body("The deliverable is a fully functional, responsive, multi-section website built to production quality. The developer will use the detailed build prompt produced alongside this PRD as the technical specification for implementation."),

      divider(),

      // 2. OBJECTIVES
      sectionTag("SECTION 2"),
      h1("Project Objectives"),
      h2("Primary Objectives"),
      bullet("Establish a credible online presence for CMO Imports & Exports"),
      bullet("Communicate the company's core services and capabilities clearly to international trade clients"),
      bullet("Generate inbound leads through a visible contact and quote request flow"),
      bullet("Convey trust signals including certifications, statistics, and years of experience"),
      bullet("Provide a professional digital foundation for future marketing and sales activity"),

      h2("Secondary Objectives"),
      bullet("Support SEO visibility for search terms related to import/export logistics in target markets"),
      bullet("Deliver a mobile-responsive experience for users on all device types"),
      bullet("Ensure the site is fast-loading and performs well on lower-bandwidth connections common in Nigeria and West Africa"),
      bullet("Create a maintainable codebase that can be handed off and updated by non-specialist staff"),

      divider(),

      // 3. SCOPE
      sectionTag("SECTION 3"),
      h1("Scope of Work"),
      h2("In Scope"),
      bullet("Design and development of a single multi-section website (one-page scroll architecture with anchor navigation)"),
      bullet("8 primary sections as listed in Section 5 of this document"),
      bullet("Fully responsive layout across desktop, tablet, and mobile breakpoints"),
      bullet("All animations, transitions, and scroll-reveal effects described in the build prompt"),
      bullet("Contact form with basic client-side validation"),
      bullet("Static hero image slider (3 slides, auto-advancing)"),
      bullet("SEO meta tags, page title, and Open Graph data"),
      bullet("Deployment-ready output (clean code, no placeholder content)"),

      h2("Out of Scope"),
      bullet("Backend CMS or content management system integration"),
      bullet("E-commerce or payment processing functionality"),
      bullet("User login, authentication, or customer portal"),
      bullet("Live shipment tracking integration with a logistics API"),
      bullet("Blog or news section"),
      bullet("Multi-language support"),
      bullet("Google Analytics or third-party tracking setup (placeholder only)"),

      divider(),

      // 4. USERS & STAKEHOLDERS
      sectionTag("SECTION 4"),
      h1("Target Users and Stakeholders"),

      h2("Primary Users"),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [3120, 3120, 3120],
        rows: [
          threeColRow("User Type", "Primary Need", "Expected Behaviour", true),
          threeColRow("Prospective Import/Export Clients", "Understand services and request a quote", "Lands on hero, scans services, submits contact form"),
          threeColRow("International Trade Partners", "Verify company credibility and capability", "Reviews About section and stats, seeks contact details"),
          threeColRow("Freight and Logistics Buyers", "Confirm coverage and pricing process", "Reads Services grid, navigates to Contact"),
          threeColRow("Internal Staff (CMO Team)", "Direct prospective clients to the site", "Shares the site URL in proposals and emails"),
        ]
      }),

      new Paragraph({ spacing: { before: 200, after: 80 }, children: [] }),

      h2("Key Stakeholders"),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2400, 6960],
        rows: [
          labeledRow("CMO Management", "Final sign-off on design, content, and go-live decision"),
          labeledRow("Marketing Lead", "Responsible for content accuracy and brand consistency"),
          labeledRow("Developer / Build Team", "Responsible for technical implementation against this PRD"),
          labeledRow("Design Reviewer", "Reviews the implemented site against the reference UI and build prompt"),
        ]
      }),

      divider(),

      // 5. SITE STRUCTURE
      sectionTag("SECTION 5"),
      h1("Site Architecture and Page Sections"),

      body("The website follows a single-page scroll architecture. All sections live on one URL. The navigation bar contains anchor links that smooth-scroll the user to each section. The sections are delivered in the following order:"),

      new Paragraph({ spacing: { before: 160, after: 80 }, children: [] }),

      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1200, 3360, 4800],
        rows: [
          new TableRow({
            children: [
              new TableCell({ borders, width: { size: 1200, type: WidthType.DXA }, shading: { fill: BRAND_NAVY, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "#", bold: true, size: 19, font: "Arial", color: "FFFFFF" })] })] }),
              new TableCell({ borders, width: { size: 3360, type: WidthType.DXA }, shading: { fill: BRAND_NAVY, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Section Name", bold: true, size: 19, font: "Arial", color: "FFFFFF" })] })] }),
              new TableCell({ borders, width: { size: 4800, type: WidthType.DXA }, shading: { fill: BRAND_NAVY, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Purpose", bold: true, size: 19, font: "Arial", color: "FFFFFF" })] })] }),
            ]
          }),
          ...[
            ["1", "Navigation Bar", "Persistent sticky header. Contains logo, nav links, contact strip, and primary CTA."],
            ["2", "Hero Slider", "Full-screen auto-advancing slider (3 slides). First visual impression and primary CTA placement."],
            ["3", "Feature Strip", "4-column band below hero. Highlights top service attributes with icons."],
            ["4", "About / Why Choose Us", "Two-column section. Company narrative on one side, differentiators and stat badges on the other."],
            ["5", "Services Grid", "6-card grid. Each card represents a core service with icon, title, and brief description."],
            ["6", "Stats + Quote Request", "Red-background banner with 4 key business metrics plus a split-column quote form."],
            ["7", "Contact Section", "Navy-background section with office address, phone, email, operating hours, and a map embed."],
            ["8", "Footer", "Corporate footer with logo block, quick links, services links, newsletter signup, and social icons."],
          ].map(([num, name, purpose]) =>
            new TableRow({
              children: [
                new TableCell({ borders, width: { size: 1200, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: num, size: 19, font: "Arial", color: BRAND_RED, bold: true })] })] }),
                new TableCell({ borders, width: { size: 3360, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: name, size: 19, font: "Arial", bold: true, color: BRAND_NAVY })] })] }),
                new TableCell({ borders, width: { size: 4800, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: purpose, size: 19, font: "Arial", color: DARK_TEXT })] })] }),
              ]
            })
          )
        ]
      }),

      divider(),

      // 6. SECTION REQUIREMENTS
      sectionTag("SECTION 6"),
      h1("Detailed Section Requirements"),

      h2("6.1  Navigation Bar"),
      body("The navigation is a two-bar sticky header that remains fixed at the top of the viewport on scroll."),
      h3("Top Utility Bar"),
      bullet("Background: Dark navy (#1B2A4A)"),
      bullet("Content: Phone number, email address, and operating hours displayed inline"),
      bullet("Typography: Small caps, white text, 12px"),
      bullet("Aligned right on desktop; hidden on mobile (below 768px)"),
      h3("Main Navigation Bar"),
      bullet("Background: White with a bottom box-shadow on scroll"),
      bullet("Logo: Left-aligned. CMO wordmark or lettermark; text fallback acceptable for initial build"),
      bullet("Nav links: Home, About, Services (with dropdown arrow), Export (with dropdown arrow), Import (with dropdown arrow), Contact"),
      bullet("Hover state: Red underline animation on each link"),
      bullet("CTA button: Right-aligned red filled button labelled Get a Quote; smooth-scrolls to the Quote Request form"),
      bullet("Mobile: Collapses to a hamburger icon at 768px breakpoint. Drawer slides in from the right"),

      h2("6.2  Hero Slider"),
      body("Full-screen image slider. Images must convey international trade and logistics. Three confirmed slides:"),
      bullet("Slide 1: Cargo ship at sea with headline around CMO Imports and Exports and a subheadline referencing global trade"),
      bullet("Slide 2: Warehouse or industrial facility with a headline referencing quality and infrastructure"),
      bullet("Slide 3: Export product flat-lay (commodity goods) with a headline referencing reliable export partners"),
      body("Each slide contains:"),
      bullet("Left-aligned bold white headline (max 60 characters)"),
      bullet("Subheadline in regular weight (max 100 characters)"),
      bullet("Single red CTA button labelled Discover More, smooth-scrolls to Services section"),
      bullet("Dark overlay (rgba 0,0,0,0.45) over the background image for text legibility"),
      body("Slider behaviour:"),
      bullet("Auto-advances every 5 seconds"),
      bullet("Dot indicators at the bottom centre"),
      bullet("Previous / Next arrow controls on desktop"),
      bullet("Pause on hover"),
      bullet("Transition: crossfade or slide-left at 600ms"),

      h2("6.3  Feature Strip"),
      body("A dark navy (#1B2A4A) full-width band immediately below the hero with no gap."),
      bullet("4 equal columns on desktop; 2x2 grid on tablet; single column on mobile"),
      bullet("Each column: icon (red, 32px), bold white title, short white descriptor (max 12 words)"),
      bullet("Hover state: column background lightens slightly, red accent line appears at top"),
      bullet("Column content: Fast & Reliable Delivery, Consistent Quality Assurance, Worldwide Shipping Network, Secure & Insured Cargo"),

      h2("6.4  About / Why Choose Us"),
      body("Two-column layout on desktop; single column stacked on mobile."),
      bullet("Left column: Section label (ABOUT US), bold navy headline, 2 to 3 paragraphs of company description, a Read More text link"),
      bullet("Right column: Section label (WHY CHOOSE US), 4 to 5 bullet differentiators with red checkmark icons, two floating stat badges (98.6% Client Satisfaction, 25+ Warehouses and Partners)"),
      bullet("Scroll-reveal animation: left column slides in from left, right column slides in from right"),
      bullet("Background: Light grey (#F5F5F5)"),

      h2("6.5  Services Grid"),
      body("6-card grid displaying the company's core service lines."),
      bullet("3 columns on desktop; 2 columns on tablet; 1 column on mobile"),
      bullet("Card structure: service icon (navy, 48px), bold card title, 2 to 3 sentence description, Learn More link"),
      bullet("Hover state: red top-border reveal (4px), card lifts with box-shadow"),
      bullet("Scroll-reveal: cards stagger in from bottom at 100ms intervals"),
      bullet("Service cards: Sea Freight, Air Freight, Customs Clearance, Warehousing & Storage, Supply Chain Management, Trade Consultancy"),

      h2("6.6  Stats and Quote Request"),
      body("Full-width section with a red (#C0392B) background."),
      h3("Stats Row"),
      bullet("4 statistics displayed in a horizontal row"),
      bullet("Each stat: large white number (e.g. 500+), bold label below (e.g. Shipments Completed)"),
      bullet("Suggested stats: 500+ Shipments Completed, 20+ Countries Served, 15 Years Experience, 98% Client Retention"),
      bullet("Counter animation on scroll-into-view: numbers count up from 0"),
      h3("Quote Request Form"),
      bullet("Split layout: left side is a dark navy panel with headline and supporting copy; right side is the form on white/light background"),
      bullet("Form fields: Full Name, Company Name, Email Address, Phone Number, Service Required (dropdown), Message / Cargo Details"),
      bullet("Submit button: Red, full-width, labelled Request a Quote"),
      bullet("Client-side validation: required fields highlighted in red on empty submit attempt"),
      bullet("Success state: inline confirmation message, form fields reset"),

      h2("6.7  Contact Section"),
      body("Navy (#1B2A4A) background section providing all direct contact information."),
      bullet("Left column: Office address (Nigeria), phone number, email address, operating hours"),
      bullet("Right column: Embedded Google Map or static map image showing office location"),
      bullet("Icons: Location pin, phone, email, clock (white outlined icons)"),
      bullet("Mobile: stacks vertically, map full-width below contact details"),

      h2("6.8  Footer"),
      bullet("Background: Deep navy (#0F1E35) or black"),
      bullet("Column 1: CMO logo, 2-line company tagline, social media icon row (LinkedIn, Twitter, Facebook, Instagram)"),
      bullet("Column 2: Quick Links (anchors to each page section)"),
      bullet("Column 3: Services Links (anchors to specific service subsections or the Services grid)"),
      bullet("Column 4: Newsletter signup (email input + Subscribe button)"),
      bullet("Bottom bar: copyright line, Privacy Policy link, Terms of Use link"),
      bullet("All footer text: white or light grey; hover states: red accent"),

      divider(),

      // 7. DESIGN SYSTEM
      sectionTag("SECTION 7"),
      h1("Design System and Visual Identity"),

      h2("Colour Palette"),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2400, 2400, 4560],
        rows: [
          new TableRow({
            children: [
              new TableCell({ borders, width: { size: 2400, type: WidthType.DXA }, shading: { fill: BRAND_NAVY, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Token", bold: true, size: 19, font: "Arial", color: "FFFFFF" })] })] }),
              new TableCell({ borders, width: { size: 2400, type: WidthType.DXA }, shading: { fill: BRAND_NAVY, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Hex Value", bold: true, size: 19, font: "Arial", color: "FFFFFF" })] })] }),
              new TableCell({ borders, width: { size: 4560, type: WidthType.DXA }, shading: { fill: BRAND_NAVY, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Usage", bold: true, size: 19, font: "Arial", color: "FFFFFF" })] })] }),
            ]
          }),
          ...[
            ["Brand Navy", "#1B2A4A", "Navigation, section backgrounds, headings"],
            ["Deep Navy", "#0F1E35", "Footer background"],
            ["Brand Red", "#C0392B", "CTA buttons, hover accents, stats band, feature icons"],
            ["White", "#FFFFFF", "Primary text on dark backgrounds, card backgrounds"],
            ["Light Grey", "#F5F5F5", "About section background, form fields"],
            ["Mid Grey", "#CCCCCC", "Borders, dividers, muted text elements"],
            ["Dark Text", "#1A1A1A", "Body copy on light backgrounds"],
          ].map(([token, hex, usage]) =>
            new TableRow({
              children: [
                new TableCell({ borders, width: { size: 2400, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: token, size: 19, font: "Arial", color: DARK_TEXT })] })] }),
                new TableCell({ borders, width: { size: 2400, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: hex, size: 19, font: "Courier New", color: BRAND_RED })] })] }),
                new TableCell({ borders, width: { size: 4560, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: usage, size: 19, font: "Arial", color: DARK_TEXT })] })] }),
              ]
            })
          )
        ]
      }),

      new Paragraph({ spacing: { before: 200, after: 80 }, children: [] }),

      h2("Typography"),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2400, 2400, 2400, 2160],
        rows: [
          new TableRow({
            children: ["Role", "Typeface", "Weight", "Size Range"].map(t =>
              new TableCell({ borders, width: { size: 2340, type: WidthType.DXA }, shading: { fill: BRAND_NAVY, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: t, bold: true, size: 19, font: "Arial", color: "FFFFFF" })] })] })
            )
          }),
          ...[
            ["Display / Hero Headline", "Syne", "700 Bold", "48px to 72px"],
            ["Section Headings (H2, H3)", "Syne or DM Sans", "600 to 700", "28px to 36px"],
            ["Body Copy", "DM Sans", "400 Regular", "15px to 17px"],
            ["Navigation Links", "DM Sans", "500 Medium", "14px to 15px"],
            ["Button Labels", "DM Sans", "600 SemiBold", "14px to 15px"],
            ["Stat Numbers", "Syne", "700 Bold", "48px to 56px"],
          ].map(row =>
            new TableRow({
              children: row.map((cell, i) =>
                new TableCell({ borders, width: { size: [2400, 2400, 2400, 2160][i], type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: cell, size: 19, font: "Arial", color: DARK_TEXT })] })] })
              )
            })
          )
        ]
      }),

      new Paragraph({ spacing: { before: 200, after: 80 }, children: [] }),

      h2("Animation and Motion Principles"),
      bullet("Scroll-reveal: all major section elements fade and slide into view on scroll. Default: translateY(30px) to translateY(0) at opacity 0 to 1 over 600ms ease-out"),
      bullet("Stagger: grid items (services cards, feature columns) stagger at 100ms intervals"),
      bullet("Hover transitions: all interactive elements transition at 250ms ease"),
      bullet("Counter animation: stat numbers count from 0 to final value over 1800ms using easeOut"),
      bullet("Hero slider: crossfade or slide-left transition at 600ms cubic-bezier ease"),
      bullet("No animation on reduced-motion preference (prefers-reduced-motion: reduce respected)"),

      divider(),

      // 8. CONTENT REQUIREMENTS
      sectionTag("SECTION 8"),
      h1("Content Requirements"),

      body("CMO Imports & Exports is responsible for providing the following content before the developer can finalise the build. All placeholder content used during development must be replaced before go-live."),

      new Paragraph({ spacing: { before: 160, after: 80 }, children: [] }),

      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [3600, 3360, 2400],
        rows: [
          new TableRow({
            children: ["Content Item", "Description", "Status"].map(t =>
              new TableCell({ borders, width: { size: [3600,3360,2400][["Content Item","Description","Status"].indexOf(t)], type: WidthType.DXA }, shading: { fill: BRAND_NAVY, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: t, bold: true, size: 19, font: "Arial", color: "FFFFFF" })] })] })
            )
          }),
          ...[
            ["Company Logo", "Vector format (SVG or EPS preferred). Wordmark or lettermark.", "Needed from client"],
            ["Hero Slide Images", "3 high-resolution images (min 1920x1080px). Cargo ship, warehouse/industrial, export goods.", "Needed from client"],
            ["Company Description", "2 to 3 paragraphs for the About section.", "Needed from client"],
            ["Service Descriptions", "1 short paragraph per service (6 service cards).", "Needed from client"],
            ["Office Address", "Full postal address of Nigeria office.", "Needed from client"],
            ["Phone Number", "Primary contact phone number.", "Needed from client"],
            ["Email Address", "Primary contact email address.", "Needed from client"],
            ["Operating Hours", "Business hours string (e.g. Monday to Friday, 8am to 5pm WAT).", "Needed from client"],
            ["Business Statistics", "4 key metrics for the stats counter row.", "Needed from client"],
            ["Social Media Handles", "LinkedIn, Twitter/X, Facebook, Instagram URLs.", "Needed from client"],
            ["Google Maps Link", "Google Maps embed URL for the office location.", "Needed from client"],
          ].map(([item, desc, status]) =>
            new TableRow({
              children: [
                new TableCell({ borders, width: { size: 3600, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: item, size: 19, font: "Arial", bold: true, color: BRAND_NAVY })] })] }),
                new TableCell({ borders, width: { size: 3360, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: desc, size: 19, font: "Arial", color: DARK_TEXT })] })] }),
                new TableCell({ borders, width: { size: 2400, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: status, size: 19, font: "Arial", color: BRAND_RED, bold: true })] })] }),
              ]
            })
          )
        ]
      }),

      divider(),

      // 9. TECHNICAL REQUIREMENTS
      sectionTag("SECTION 9"),
      h1("Technical Requirements"),

      h2("Frontend Stack"),
      bullet("Framework: React (preferred) or plain HTML / CSS / JavaScript. Either is acceptable as long as the output is a static deployable build."),
      bullet("Styling: Tailwind CSS or custom CSS. No Bootstrap."),
      bullet("Fonts: Syne and DM Sans loaded from Google Fonts"),
      bullet("Icons: Lucide React, Heroicons, or equivalent open-source icon library"),
      bullet("Slider: Custom or lightweight library (e.g. Swiper.js). No heavy dependencies."),
      bullet("Animations: CSS transitions and IntersectionObserver API. GSAP is acceptable if already in the stack."),

      h2("Responsive Breakpoints"),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [3120, 3120, 3120],
        rows: [
          threeColRow("Breakpoint", "Viewport Width", "Layout Behaviour", true),
          threeColRow("Mobile", "Below 768px", "Single column. Nav collapses to hamburger. Feature strip stacks 1 column."),
          threeColRow("Tablet", "768px to 1024px", "2-column grids where applicable. Hero CTA preserved."),
          threeColRow("Desktop", "1025px and above", "Full multi-column layout as designed. Max content width 1280px."),
        ]
      }),

      new Paragraph({ spacing: { before: 200, after: 80 }, children: [] }),

      h2("Performance Requirements"),
      bullet("Lighthouse Performance score: 80 or above on desktop, 70 or above on mobile"),
      bullet("Images: WebP format with JPEG fallback. Lazy-load all below-the-fold images."),
      bullet("Fonts: Preloaded with font-display: swap"),
      bullet("Core Web Vitals: LCP below 2.5s, CLS below 0.1, FID/INP below 100ms"),
      bullet("No render-blocking scripts. All JavaScript deferred or loaded asynchronously."),

      h2("Browser Support"),
      bullet("Chrome (latest 2 versions)"),
      bullet("Firefox (latest 2 versions)"),
      bullet("Safari (latest 2 versions)"),
      bullet("Edge (latest 2 versions)"),
      bullet("Mobile Safari on iOS 15 and above"),
      bullet("Chrome for Android (latest)"),

      h2("Accessibility"),
      bullet("WCAG 2.1 Level AA compliance target"),
      bullet("All images include descriptive alt text"),
      bullet("Colour contrast ratio: minimum 4.5:1 for normal text, 3:1 for large text"),
      bullet("Keyboard navigable: all interactive elements reachable and operable via keyboard"),
      bullet("Focus indicators visible on all interactive elements"),
      bullet("Form labels associated with inputs via for/id pairing"),
      bullet("Hero slider includes pause control and ARIA live region announcements"),

      h2("SEO Requirements"),
      bullet("Unique page title: CMO Imports & Exports | International Trade and Logistics"),
      bullet("Meta description: 150 to 160 characters describing the company and services"),
      bullet("Open Graph tags: og:title, og:description, og:image (1200x630px), og:url"),
      bullet("Semantic HTML: use of header, main, section, nav, footer, h1 through h3 correctly nested"),
      bullet("Structured data (JSON-LD): LocalBusiness schema with name, address, telephone, openingHours"),
      bullet("Sitemap.xml and robots.txt included in the deployable build"),

      divider(),

      // 10. FORM HANDLING
      sectionTag("SECTION 10"),
      h1("Form and Contact Handling"),

      body("The website includes two form touchpoints: the Quote Request form (Section 6.6) and the Newsletter signup in the footer (Section 6.8)."),

      h2("Quote Request Form"),
      bullet("Fields: Full Name (required), Company Name (optional), Email Address (required), Phone Number (required), Service Required (required dropdown), Message / Cargo Details (optional textarea)"),
      bullet("Validation: client-side only for v1. Required fields highlighted with red border and inline error message on failed submit attempt."),
      bullet("Submission: For v1, form data sent via a third-party service such as Formspree, Netlify Forms, or EmailJS. The client must set up the receiving account and provide the endpoint before go-live."),
      bullet("Success state: Form fields clear and a green success banner appears inline: Your quote request has been received. We will be in touch within 24 hours."),
      bullet("No CAPTCHA required for v1. Can be added in a future iteration if spam becomes an issue."),

      h2("Newsletter Signup"),
      bullet("Single email field with a Subscribe button"),
      bullet("For v1, connected to Mailchimp or equivalent. Client must provide the embed code or API key."),
      bullet("Success message: Thank you for subscribing. We will keep you updated."),

      divider(),

      // 11. ACCEPTANCE CRITERIA
      sectionTag("SECTION 11"),
      h1("Acceptance Criteria and QA Checklist"),

      body("The following criteria must be met before the website is considered ready for client review and sign-off."),

      h2("Visual Fidelity"),
      bullet("All 8 sections are present and match the design reference and build prompt specifications"),
      bullet("Colour values match the defined palette within acceptable tolerance"),
      bullet("Typography matches the specified typefaces, weights, and size hierarchy"),
      bullet("Hover states and animations function as specified in Section 7"),
      bullet("No placeholder text (Lorem Ipsum) or broken image slots visible"),

      h2("Functionality"),
      bullet("Navigation anchor links smooth-scroll to the correct section"),
      bullet("Hero slider auto-advances and pauses on hover"),
      bullet("Quote request form validates correctly and displays success state on submission"),
      bullet("Newsletter form submits and displays success state"),
      bullet("CTA buttons scroll to or link to the correct destination"),
      bullet("Mobile hamburger menu opens and closes correctly"),

      h2("Responsiveness"),
      bullet("Layout renders correctly at 375px (mobile), 768px (tablet), and 1440px (desktop)"),
      bullet("No horizontal overflow or broken layouts at any breakpoint"),
      bullet("Font sizes scale appropriately across breakpoints"),
      bullet("Touch targets are minimum 44x44px on mobile"),

      h2("Performance and Technical"),
      bullet("Lighthouse Performance 80 or above on desktop"),
      bullet("No console errors in Chrome DevTools on page load"),
      bullet("All images load correctly and have alt text"),
      bullet("Page title and meta description are present and correct"),
      bullet("Site loads successfully over HTTPS"),
      bullet("prefers-reduced-motion is respected (animations disabled when user setting is active)"),

      divider(),

      // 12. TIMELINE
      sectionTag("SECTION 12"),
      h1("Delivery Timeline"),

      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1800, 3600, 3960],
        rows: [
          new TableRow({
            children: ["Phase", "Deliverable", "Target"].map(t =>
              new TableCell({ borders, width: { size: [1800,3600,3960][["Phase","Deliverable","Target"].indexOf(t)], type: WidthType.DXA }, shading: { fill: BRAND_NAVY, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: t, bold: true, size: 19, font: "Arial", color: "FFFFFF" })] })] })
            )
          }),
          ...[
            ["Phase 1", "PRD sign-off and content handover from CMO", "Week 1"],
            ["Phase 2", "Development build: all 8 sections implemented with placeholder content", "Weeks 2 and 3"],
            ["Phase 3", "Content integration: real images, copy, contact details, form endpoints", "Week 4"],
            ["Phase 4", "QA, cross-browser testing, performance review, bug fixes", "Week 5"],
            ["Phase 5", "Client review and feedback round", "Week 6"],
            ["Phase 6", "Revisions and final sign-off", "Week 7"],
            ["Phase 7", "Go-live deployment to production domain", "Week 8"],
          ].map(([phase, deliverable, target]) =>
            new TableRow({
              children: [
                new TableCell({ borders, width: { size: 1800, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: phase, size: 19, font: "Arial", bold: true, color: BRAND_RED })] })] }),
                new TableCell({ borders, width: { size: 3600, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: deliverable, size: 19, font: "Arial", color: DARK_TEXT })] })] }),
                new TableCell({ borders, width: { size: 3960, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: target, size: 19, font: "Arial", color: DARK_TEXT })] })] }),
              ]
            })
          )
        ]
      }),

      divider(),

      // 13. RISKS
      sectionTag("SECTION 13"),
      h1("Risks and Mitigations"),

      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [3600, 1800, 3960],
        rows: [
          new TableRow({
            children: ["Risk", "Likelihood", "Mitigation"].map(t =>
              new TableCell({ borders, width: { size: [3600,1800,3960][["Risk","Likelihood","Mitigation"].indexOf(t)], type: WidthType.DXA }, shading: { fill: BRAND_NAVY, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: t, bold: true, size: 19, font: "Arial", color: "FFFFFF" })] })] })
            )
          }),
          ...[
            ["Content not delivered on time by client", "High", "Begin build with approved placeholder content. Block the content slot in the timeline. Designate a single CMO point of contact."],
            ["Hero images not available or low quality", "Medium", "Use licensed stock images (Unsplash or Pexels) as approved placeholders. Swap on delivery."],
            ["Form endpoint not configured before go-live", "Medium", "Default to a mailto fallback. Set up third-party form service in Phase 3 with client credentials."],
            ["Performance below target on mobile", "Low to Medium", "Enforce WebP images from the start. Audit with Lighthouse in Phase 4 with time budgeted for fixes."],
            ["Scope creep during client review", "Medium", "Lock scope with this PRD before development begins. Any additions after Phase 5 are a change request."],
          ].map(([risk, likelihood, mitigation]) =>
            new TableRow({
              children: [
                new TableCell({ borders, width: { size: 3600, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: risk, size: 19, font: "Arial", color: DARK_TEXT })] })] }),
                new TableCell({ borders, width: { size: 1800, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: likelihood, size: 19, font: "Arial", color: BRAND_RED, bold: true })] })] }),
                new TableCell({ borders, width: { size: 3960, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: mitigation, size: 19, font: "Arial", color: DARK_TEXT })] })] }),
              ]
            })
          )
        ]
      }),

      divider(),

      // 14. APPENDIX
      sectionTag("SECTION 14"),
      h1("Appendix"),

      h2("Reference Materials"),
      bullet("Hemkant Exports reference website: hemkant.com"),
      bullet("CMO Imports and Exports build prompt document (separate file): cmo-imports-exports-build-prompt.md"),
      bullet("Stitch UI download: source video frames analysed to extract the Hemkant design system"),

      h2("Glossary"),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2400, 6960],
        rows: [
          labeledRow("PRD", "Product Requirements Document. The primary reference defining what must be built."),
          labeledRow("CTA", "Call to Action. A button or link designed to prompt a specific user action."),
          labeledRow("Hero Slider", "The full-screen image carousel at the top of the page."),
          labeledRow("Scroll-reveal", "An animation technique where elements appear as the user scrolls them into the viewport."),
          labeledRow("WAT", "West Africa Time. UTC+1. The timezone for Nigeria."),
          labeledRow("LCP", "Largest Contentful Paint. A Core Web Vital measuring load performance."),
          labeledRow("CLS", "Cumulative Layout Shift. A Core Web Vital measuring visual stability."),
          labeledRow("WCAG", "Web Content Accessibility Guidelines. The international standard for web accessibility."),
        ]
      }),

      new Paragraph({ spacing: { before: 300, after: 100 }, children: [] }),
      redRule(),

      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 160, after: 80 },
        children: [new TextRun({ text: "CMO Imports & Exports  |  Corporate Website PRD  |  Version 1.0  |  June 2026", size: 18, font: "Arial", color: MUTED })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 0 },
        children: [new TextRun({ text: "This document is confidential and intended for internal and contracted team use only.", size: 18, font: "Arial", color: MUTED, italics: true })]
      }),

    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('/mnt/user-data/outputs/CMO-Imports-Exports-PRD.docx', buffer);
  console.log('Done');
});
