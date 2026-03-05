const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, BorderStyle, WidthType, ShadingType,
  LevelFormat
} = require('docx');
const fs = require('fs');

const CONTENT_WIDTH = 9360;
const LIGHT_GRAY = "F2F2F2";
const COPY_BLOCK_FILL = "F2F2F2";

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const noBorder = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    children: [new TextRun({ text, font: "Arial", size: 32, bold: true, color: "000000" })],
    spacing: { before: 320, after: 160 }
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [new TextRun({ text, font: "Arial", size: 28, bold: true, color: "000000" })],
    spacing: { before: 280, after: 120 }
  });
}

function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    children: [new TextRun({ text, font: "Arial", size: 24, bold: true, color: "000000" })],
    spacing: { before: 240, after: 100 }
  });
}

function body(text, opts = {}) {
  return new Paragraph({
    children: [new TextRun({
      text,
      font: "Arial",
      size: 22,
      italics: opts.italic || false,
      bold: opts.bold || false,
      color: opts.color || "000000"
    })],
    spacing: { before: 60, after: 60 }
  });
}

function italic(text) {
  return body(text, { italic: true });
}

function spacer() {
  return new Paragraph({ children: [new TextRun("")], spacing: { before: 60, after: 60 } });
}

// Single-cell bordered table matching the doc's copy block style
function copyBlock(rows) {
  const cellChildren = [];
  for (const row of rows) {
    if (row.type === 'label') {
      cellChildren.push(new Paragraph({
        children: [new TextRun({ text: row.text, font: "Arial", size: 22, bold: true })],
        spacing: { before: 80, after: 40 }
      }));
    } else if (row.type === 'text') {
      cellChildren.push(new Paragraph({
        children: [new TextRun({ text: row.text, font: "Arial", size: 22, italics: row.italic || false })],
        spacing: { before: 40, after: 40 }
      }));
    } else if (row.type === 'spacer') {
      cellChildren.push(new Paragraph({ children: [new TextRun("")], spacing: { before: 40, after: 40 } }));
    }
  }

  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [CONTENT_WIDTH],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders,
            width: { size: CONTENT_WIDTH, type: WidthType.DXA },
            shading: { fill: COPY_BLOCK_FILL, type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 120, left: 160, right: 160 },
            children: cellChildren
          })
        ]
      })
    ]
  });
}

// Needs callout — inline italic bracketed text
function needs(text) {
  return new Paragraph({
    children: [new TextRun({ text: `[NEEDS: ${text}]`, font: "Arial", size: 22, italics: true, color: "666666" })],
    spacing: { before: 60, after: 60 }
  });
}

// Scorecard table with header row
function scorecardTable(headers, rows) {
  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map((h, i) => new TableCell({
      borders,
      width: { size: [2800, 3280, 3280][i], type: WidthType.DXA },
      shading: { fill: LIGHT_GRAY, type: ShadingType.CLEAR },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      children: [new Paragraph({
        children: [new TextRun({ text: h, font: "Arial", size: 22, bold: true })]
      })]
    }))
  });

  const dataRows = rows.map(row => new TableRow({
    children: row.map((cell, i) => new TableCell({
      borders,
      width: { size: [2800, 3280, 3280][i], type: WidthType.DXA },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      children: [new Paragraph({
        children: [new TextRun({ text: cell, font: "Arial", size: 22 })]
      })]
    }))
  }));

  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [2800, 3280, 3280],
    rows: [headerRow, ...dataRows]
  });
}

function needsTable(rows) {
  const headerRow = new TableRow({
    tableHeader: true,
    children: ["#", "Item", "Section"].map((h, i) => new TableCell({
      borders,
      width: { size: [640, 5840, 2880][i], type: WidthType.DXA },
      shading: { fill: LIGHT_GRAY, type: ShadingType.CLEAR },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      children: [new Paragraph({
        children: [new TextRun({ text: h, font: "Arial", size: 22, bold: true })]
      })]
    }))
  });

  const dataRows = rows.map(row => new TableRow({
    children: row.map((cell, i) => new TableCell({
      borders,
      width: { size: [640, 5840, 2880][i], type: WidthType.DXA },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      children: [new Paragraph({
        children: [new TextRun({ text: cell, font: "Arial", size: 22 })]
      })]
    }))
  }));

  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [640, 5840, 2880],
    rows: [headerRow, ...dataRows]
  });
}

const doc = new Document({
  styles: {
    default: {
      document: { run: { font: "Arial", size: 22 } }
    },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Arial", color: "000000" },
        paragraph: { spacing: { before: 320, after: 160 }, outlineLevel: 0 }
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: "000000" },
        paragraph: { spacing: { before: 280, after: 120 }, outlineLevel: 1 }
      },
      {
        id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "Arial", color: "000000" },
        paragraph: { spacing: { before: 240, after: 100 }, outlineLevel: 2 }
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    children: [

      // ── TITLE ──────────────────────────────────────────────────────────
      h1("[CLIENT NAME] — [PAGE NAME] — Web Copy"),
      body("[Project name] · [Date]", { italic: true }),
      spacer(),

      // ── PAGE BRIEF ─────────────────────────────────────────────────────
      h2("Page Brief"),
      italic("Confirm this brief with the client before proceeding to copy."),
      spacer(),
      body("Page: [Page name and URL]"),
      body("Page role: [Where this sits in the user journey]"),
      body("Primary audience: [Who this page speaks to and their psychological profile]"),
      body("Primary goal: [What this page must accomplish]"),
      body("Primary CTA: [Button label] → [URL]"),
      body("Secondary CTA: [Button label] → [URL]"),
      body("Method/positioning to surface: [Key differentiator that must be visible]"),
      body("Tone: [Voice guidance]"),
      body("Don\'ts: [Explicit things to avoid]"),
      spacer(),

      // ── FINALIZED COPY ─────────────────────────────────────────────────
      h2("New Copy"),
      italic("Section-by-section copy in scroll order, ready for handoff to design/dev."),
      spacer(),

      // Section 1
      h3("[Section Name]"),
      italic("[One sentence of rationale — what this section needs to do and why it exists here in the scroll order.]"),
      spacer(),
      body("Proposed Copy", { bold: true }),
      copyBlock([
        { type: 'label', text: 'EYEBROW' },
        { type: 'text', text: '[Eyebrow text, if applicable]' },
        { type: 'spacer' },
        { type: 'label', text: 'HEADING' },
        { type: 'text', text: '[Main heading]' },
        { type: 'spacer' },
        { type: 'label', text: 'SUBHEADING' },
        { type: 'text', text: '[Subheading or intro body, if applicable]' },
        { type: 'spacer' },
        { type: 'label', text: 'BODY' },
        { type: 'text', text: '[Body copy]' },
        { type: 'spacer' },
        { type: 'label', text: 'CTA BUTTON' },
        { type: 'text', text: '"[Button label]" → [URL]' },
        { type: 'spacer' },
        { type: 'label', text: 'SECONDARY LINK' },
        { type: 'text', text: '"[Link label]" → [URL]' },
      ]),
      spacer(),
      needs("Any missing asset or content noted here"),
      spacer(),

      // Section 2 (testimonial/quote style)
      h3("[Section Name — Testimonial]"),
      italic("[Rationale for this section's placement in the scroll order.]"),
      spacer(),
      body("Recommended Copy", { bold: true }),
      copyBlock([
        { type: 'text', text: '"[Quote text]"', italic: true },
        { type: 'spacer' },
        { type: 'text', text: '— [Name], [Title], [Company]' },
      ]),
      spacer(),

      // Section 3 (columns style)
      h3("[Section Name — Columns]"),
      italic("[Rationale for this section.]"),
      spacer(),
      body("Proposed Section Header", { bold: true }),
      copyBlock([
        { type: 'label', text: 'EYEBROW' },
        { type: 'text', text: '[Eyebrow text]' },
        { type: 'spacer' },
        { type: 'label', text: 'HEADING' },
        { type: 'text', text: '[Heading]' },
        { type: 'spacer' },
        { type: 'label', text: 'SUBHEADING' },
        { type: 'text', text: '[Subheading]' },
      ]),
      spacer(),
      body("Proposed Column Copy", { bold: true }),
      copyBlock([
        { type: 'label', text: 'COLUMN 1' },
        { type: 'text', text: '[Column 1 heading and body]' },
        { type: 'spacer' },
        { type: 'label', text: 'COLUMN 2' },
        { type: 'text', text: '[Column 2 heading and body]' },
        { type: 'spacer' },
        { type: 'label', text: 'COLUMN 3' },
        { type: 'text', text: '[Column 3 heading and body]' },
      ]),
      spacer(),
      body("(Repeat section blocks for each additional section in scroll order)", { italic: true, color: "888888" }),
      spacer(),

      // ── SCORECARD & RATIONALE ──────────────────────────────────────────
      h2("Scorecard & Rationale"),
      spacer(),

      h3("Page Summary"),
      body("Page: [Page name and URL]"),
      body("Role: [User journey position]"),
      body("Primary goal: [What this page must accomplish]"),
      body("Primary CTA: [Button label] → [URL]"),
      spacer(),

      h3("What Changed and Why"),
      scorecardTable(
        ["Section", "What Changed", "Why"],
        [
          ["[Section name]", "[Description of the change made]", "[Priority or principle it serves]"],
          ["[Section name]", "[Description of the change made]", "[Priority or principle it serves]"],
          ["[Section name]", "[Description of the change made]", "[Priority or principle it serves]"],
        ]
      ),
      spacer(),

      h3("Flagged Decisions"),
      italic("Judgment calls the client should consciously approve before copy goes live."),
      spacer(),
      body("1. [Description of decision and why the client should review it]"),
      body("2. [Description of decision and why the client should review it]"),
      spacer(),

      h3("Still Needed"),
      needsTable([
        ["1", "[Missing asset or content]", "[Section name]"],
        ["2", "[Missing asset or content]", "[Section name]"],
      ]),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('/home/claude/web-copy-template.docx', buffer);
  console.log('Done');
});
