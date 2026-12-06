import {
  DESIGNER_INSTAGRAM_HANDLE,
  DESIGNER_INSTAGRAM_URL,
  ExtractedQuestion,
  FOOTER_CREDITS,
  LECTURE_DATASETS,
  LECTURE_METADATA,
  LectureDataset,
} from '../data/ctLectureData';

// A4 Landscape dimensions in PDF points (1 pt = 1/72 inch): 297mm x 210mm
const PDF_PAGE_WIDTH_PT = 841.89;
const PDF_PAGE_HEIGHT_PT = 595.28;

// High-resolution Canvas dimensions (150 DPI exact A4 Landscape)
const CANVAS_W = 1754;
const CANVAS_H = 1240;

const FONT_AR = '"IBM Plex Sans Arabic", sans-serif';
const FONT_EN = '"Plus Jakarta Sans", sans-serif';
const FONT_MONO = '"IBM Plex Mono", monospace';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawCtGantryVector(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  darkBg: boolean
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const accent = darkBg ? '#38BDF8' : '#0284C7';
  const grid = darkBg ? 'rgba(148,163,184,0.28)' : '#CBD5E1';
  const anatomy = darkBg ? 'rgba(226,232,240,0.55)' : '#475569';

  // Outer dashed circle
  ctx.beginPath();
  ctx.setLineDash([6, 6]);
  ctx.arc(0, 0, 120, 0, Math.PI * 2);
  ctx.strokeStyle = grid;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Main gantry ring
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(0, 0, 96, 0, Math.PI * 2);
  ctx.strokeStyle = accent;
  ctx.globalAlpha = 0.65;
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Inner bore ring
  ctx.beginPath();
  ctx.arc(0, 0, 74, 0, Math.PI * 2);
  ctx.strokeStyle = grid;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // X-ray fan beam cone
  ctx.beginPath();
  ctx.moveTo(0, -96);
  ctx.lineTo(-68, 58);
  ctx.arc(0, 0, 92, Math.PI * 0.78, Math.PI * 0.22, true);
  ctx.closePath();
  ctx.fillStyle = darkBg ? 'rgba(56, 189, 248, 0.14)' : 'rgba(2, 132, 199, 0.09)';
  ctx.fill();

  // Beam border lines
  ctx.beginPath();
  ctx.setLineDash([4, 4]);
  ctx.moveTo(0, -96);
  ctx.lineTo(-66, 56);
  ctx.moveTo(0, -96);
  ctx.lineTo(66, 56);
  ctx.strokeStyle = accent;
  ctx.globalAlpha = 0.7;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;

  // X-Ray Source Tube (top)
  drawRoundedRect(ctx, -20, -108, 40, 18, 5);
  ctx.fillStyle = accent;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -96, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = darkBg ? '#0F172A' : '#FFFFFF';
  ctx.fill();

  // Axial anatomical cross-section ellipse
  ctx.beginPath();
  ctx.ellipse(0, 4, 48, 36, 0, 0, Math.PI * 2);
  ctx.strokeStyle = anatomy;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Left & right lung fields schematic
  ctx.beginPath();
  ctx.ellipse(-18, 3, 13, 18, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(18, 3, 13, 18, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Vertebral body / axial center
  ctx.beginPath();
  ctx.arc(0, 20, 6.5, 0, Math.PI * 2);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Crosshair axes
  ctx.beginPath();
  ctx.moveTo(0, -52);
  ctx.lineTo(0, 56);
  ctx.moveTo(-58, 4);
  ctx.lineTo(58, 4);
  ctx.strokeStyle = grid;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Detector array arc at bottom
  ctx.beginPath();
  ctx.setLineDash([10, 6]);
  ctx.arc(0, 0, 92, Math.PI * 0.22, Math.PI * 0.78);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.restore();
}

function drawHighlightedExcerpt(
  ctx: CanvasRenderingContext2D,
  text: string,
  highlightPhrase: string,
  x: number,
  y: number,
  maxWidth: number,
  fontSize: number,
  lineHeight: number,
  maxLines: number
): number {
  ctx.save();
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.font = `400 ${fontSize}px ${FONT_EN}`;

  const lowerText = text.toLowerCase();
  const lowerPhrase = highlightPhrase.trim().toLowerCase();
  const hlStart = lowerPhrase ? lowerText.indexOf(lowerPhrase) : -1;
  const hlEnd = hlStart >= 0 ? hlStart + lowerPhrase.length : -1;

  // Build word tokens with character index range
  interface Token {
    word: string;
    highlighted: boolean;
  }
  const tokens: Token[] = [];
  let cursor = 0;
  const rawWords = text.split(/\s+/);
  for (const rawWord of rawWords) {
    const idx = text.indexOf(rawWord, cursor);
    const wordStart = idx >= 0 ? idx : cursor;
    const wordEnd = wordStart + rawWord.length;
    cursor = wordEnd;
    const isHl = hlStart >= 0 && wordEnd > hlStart && wordStart < hlEnd;
    tokens.push({ word: rawWord, highlighted: isHl });
  }

  // Group into lines
  const lines: Token[][] = [];
  let currentLine: Token[] = [];
  let currentW = 0;
  const spaceW = ctx.measureText(' ').width;

  for (const tok of tokens) {
    ctx.font = `${tok.highlighted ? 600 : 400} ${fontSize}px ${FONT_EN}`;
    const wordW = ctx.measureText(tok.word).width;
    const addedW = currentLine.length === 0 ? wordW : spaceW + wordW;
    if (currentW + addedW > maxWidth && currentLine.length > 0) {
      lines.push(currentLine);
      currentLine = [tok];
      currentW = wordW;
    } else {
      currentLine.push(tok);
      currentW += addedW;
    }
  }
  if (currentLine.length > 0) lines.push(currentLine);

  const visibleLines = lines.slice(0, maxLines);
  let curY = y;

  for (let li = 0; li < visibleLines.length; li++) {
    const lineTokens = visibleLines[li];
    let curX = x;

    for (let ti = 0; ti < lineTokens.length; ti++) {
      const tok = lineTokens[ti];
      ctx.font = `${tok.highlighted ? 600 : 400} ${fontSize}px ${FONT_EN}`;
      const wordW = ctx.measureText(tok.word).width;

      if (tok.highlighted) {
        const nextIsHl = ti + 1 < lineTokens.length && lineTokens[ti + 1].highlighted;
        const bgW = wordW + (nextIsHl ? spaceW + 4 : 6);
        drawRoundedRect(ctx, curX - 3, curY - 2, bgW, fontSize + 8, 4);
        ctx.fillStyle = '#DBEAFE';
        ctx.fill();
      }

      ctx.fillStyle = tok.highlighted ? '#0C4A6E' : '#334155';
      ctx.fillText(tok.word, curX, curY);
      curX += wordW + spaceW;
    }
    curY += lineHeight;
  }

  ctx.restore();
  return curY;
}

interface PdfLinkAnnotation {
  pageIndex: number; // 0-based
  rectPx: [number, number, number, number]; // [x, y, width, height] in canvas pixels (top-left origin)
  uri: string;
}

function renderCoverCanvas(
  questions: ExtractedQuestion[],
  filterLabelAr: string,
  lecture: LectureDataset
): { canvas: HTMLCanvasElement; links: PdfLinkAnnotation[] } {
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext('2d')!;
  const links: PdfLinkAnnotation[] = [];

  // Clean Alabaster Base
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Left Deep Radiological Slate Panel (40% width)
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, 700, CANVAS_H);

  // Subtle Teal Vertical Hairline Divider
  ctx.fillStyle = '#0284C7';
  ctx.fillRect(700, 0, 6, CANVAS_H);

  // CT Gantry Geometric Schematic on Left Panel
  drawCtGantryVector(ctx, 350, 350, 1.78, true);

  // Left Panel Caption (English Academic Details & Credits)
  ctx.save();
  ctx.direction = 'ltr';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  ctx.font = `600 19px ${FONT_MONO}`;
  ctx.fillStyle = '#38BDF8';
  ctx.fillText(lecture.pdfCoverCodeEn, 350, 610);

  ctx.font = `600 28px ${FONT_EN}`;
  ctx.fillStyle = '#F8FAFC';
  ctx.fillText(LECTURE_METADATA.universityEn, 350, 650);

  ctx.font = `400 17px ${FONT_EN}`;
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('College of Health & Medical Technologies', 350, 694);
  ctx.fillText('Radiological Technics Department · 2nd Year', 350, 722);

  // Thin divider above credits
  ctx.fillStyle = 'rgba(148,163,184,0.28)';
  ctx.fillRect(200, 768, 300, 1.5);

  // Exact Academic Credit Names
  ctx.font = `600 22px ${FONT_EN}`;
  ctx.fillStyle = '#F1F5F9';
  FOOTER_CREDITS.forEach((name, idx) => {
    ctx.fillText(name, 350, 796 + idx * 38);
  });

  // Thin divider above designer credit
  ctx.fillStyle = 'rgba(148,163,184,0.25)';
  ctx.fillRect(200, 932, 300, 1.5);

  // Designer Credit + Instagram Link on Cover
  ctx.direction = 'rtl';
  ctx.font = `500 19px ${FONT_AR}`;
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('تم تصميم هذا الموقع من قبل', 350, 960);

  ctx.direction = 'ltr';
  ctx.font = `600 21px ${FONT_MONO}`;
  ctx.fillStyle = '#38BDF8';
  const igLabel = `Instagram: ${DESIGNER_INSTAGRAM_HANDLE}`;
  ctx.fillText(igLabel, 350, 998);
  const igMetrics = ctx.measureText(igLabel);
  const igW = igMetrics.width + 24;
  ctx.fillStyle = 'rgba(56,189,248,0.45)';
  ctx.fillRect(350 - igMetrics.width / 2, 1026, igMetrics.width, 1.5);

  links.push({
    pageIndex: 0,
    rectPx: [350 - igW / 2, 990, igW, 44],
    uri: DESIGNER_INSTAGRAM_URL,
  });

  ctx.font = `400 16px ${FONT_MONO}`;
  ctx.fillStyle = '#64748B';
  ctx.fillText('A4 LANDSCAPE EDITION · 297 × 210 mm', 350, 1148);
  ctx.restore();

  // Right Panel: Arabic Title & Summary
  ctx.save();
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';

  const rx = CANVAS_W - 88;
  const rightContentW = CANVAS_W - 878;

  ctx.font = `600 22px ${FONT_AR}`;
  ctx.fillStyle = '#0284C7';
  ctx.fillText(`${LECTURE_METADATA.universityAr}  ·  ${LECTURE_METADATA.collegeAr}`, rx, 98);

  // Updated Exact Main Heading (wrapped cleanly across 2–3 lines)
  ctx.font = `700 42px ${FONT_AR}`;
  ctx.fillStyle = '#0F172A';
  const headingLines = wrapLines(ctx, lecture.headingAr, rightContentW);
  const headingLineH = 62;
  headingLines.forEach((line, idx) => {
    ctx.fillText(line, rx, 158 + idx * headingLineH);
  });

  const subtitleY = Math.max(320, 158 + headingLines.length * headingLineH + 22);
  ctx.font = `500 24px ${FONT_AR}`;
  ctx.fillStyle = '#475569';
  ctx.fillText('تجميع شامل لأسئلة الامتحانات الثلاثة مع الاختيارات وتوضيح الإجابة الصحيحة', rx, subtitleY);
  ctx.fillText(
    `والنص الحرفي المرجعي لكل سؤال من داخل ${lecture.titleAr} (${lecture.codeEn})`,
    rx,
    subtitleY + 42
  );

  // Clean horizontal divider
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(790, 488, rightContentW, 2);

  // 3 Clean Metric Columns
  const directCount = questions.filter((q) => q.matchType === 'direct').length;
  const relatedCount = questions.filter((q) => q.matchType === 'related').length;
  const metrics = [
    { label: 'إجمالي الأسئلة المستخرجة', value: `${questions.length}`, sub: filterLabelAr },
    { label: 'مطابقة نصية مباشرة', value: `${directCount}`, sub: 'نص حرفي من المحاضرة' },
    { label: 'أسئلة مرتبطة بالموضوع', value: `${relatedCount}`, sub: 'مفاهيم أساسية ضمن المحاضرة' },
  ];

  const cardW = 270;
  const cardGap = 28;
  const startRight = rx;

  metrics.forEach((m, i) => {
    const cxRight = startRight - i * (cardW + cardGap);
    const cardX = cxRight - cardW;
    drawRoundedRect(ctx, cardX, 530, cardW, 182, 16);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.font = `600 18px ${FONT_AR}`;
    ctx.fillStyle = '#64748B';
    ctx.fillText(m.label, cxRight - 24, 556);

    ctx.direction = 'ltr';
    ctx.textAlign = 'right';
    ctx.font = `700 52px ${FONT_MONO}`;
    ctx.fillStyle = i === 0 ? '#0284C7' : i === 1 ? '#059669' : '#0F172A';
    ctx.fillText(m.value, cxRight - 24, 600);

    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.font = `400 16px ${FONT_AR}`;
    ctx.fillStyle = '#64748B';
    ctx.fillText(m.sub, cxRight - 24, 672);
  });

  // Contents Box: What every page includes
  drawRoundedRect(ctx, 790, 756, rightContentW, 246, 16);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.font = `700 22px ${FONT_AR}`;
  ctx.fillStyle = '#0F172A';
  ctx.fillText('تتضمن كل صفحة من هذا الملف أربعة عناصر منظّمة:', rx - 28, 784);

  const items = [
    '01.  السؤال الأصلي كاملاً مع الإشارة لملف الامتحان ورقم السؤال.',
    '02.  جميع الاختيارات (A – E) مع تمييز وتظليل الإجابة الصحيحة ضمن الاختيارات.',
    '03.  صندوق الإجابة الصحيحة متبوعاً بتوضيح علمي موجز يربط الإجابة بموضوع المحاضرة.',
    `04.  النص الحرفي الكامل من داخل ${lecture.titleAr} مع رقم الشريحة وتظليل العبارة المرجعية.`,
  ];
  ctx.font = `500 20px ${FONT_AR}`;
  ctx.fillStyle = '#334155';
  items.forEach((line, idx) => {
    ctx.fillText(line, rx - 28, 834 + idx * 39);
  });

  // Source Exam Files Footer on Right Panel
  ctx.font = `500 17px ${FONT_AR}`;
  ctx.fillStyle = '#64748B';
  ctx.fillText(
    `المصادر المفحوصة: امتحان 23–24 الدور الأول  ·  امتحان 23–24 الدور الثاني  ·  امتحان 24–25 الدور الأول  ·  ملف ${lecture.codeEn}`,
    rx,
    1056
  );

  // Clean bottom designer strip on Right Panel
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(790, 1106, rightContentW, 1.5);

  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.font = `600 18px ${FONT_AR}`;
  ctx.fillStyle = '#475569';
  ctx.fillText(`تم تصميم هذا الموقع من قبل  ${DESIGNER_INSTAGRAM_HANDLE}`, rx, 1134);

  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.font = `500 16px ${FONT_MONO}`;
  ctx.fillStyle = '#0284C7';
  const shortUrl = 'instagram.com/mojtabakr1.sc';
  ctx.fillText(shortUrl, 790, 1136);
  const shortUrlW = ctx.measureText(shortUrl).width + 16;

  links.push({
    pageIndex: 0,
    rectPx: [786, 1126, shortUrlW, 34],
    uri: DESIGNER_INSTAGRAM_URL,
  });

  ctx.restore();

  return { canvas, links };
}

function renderQuestionCanvas(
  q: ExtractedQuestion,
  index: number,
  total: number,
  lecture: LectureDataset
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext('2d')!;

  // Background Canvas
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Top Header Band (Deep Radiological Slate)
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, CANVAS_W, 102);

  // Thin Diagnostic Teal Rule under Header
  ctx.fillStyle = '#0284C7';
  ctx.fillRect(0, 102, CANVAS_W, 4);

  // Header Left (English Course & Exam Source)
  ctx.save();
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `600 19px ${FONT_MONO}`;
  ctx.fillStyle = '#38BDF8';
  ctx.fillText(`${lecture.shortCodeEn}  ·  ${q.examLabelEn.toUpperCase()}  ·  ${q.originalQNum}`, 56, 38);

  ctx.font = `500 20px ${FONT_EN}`;
  ctx.fillStyle = '#E2E8F0';
  ctx.fillText(q.topicEn, 56, 72);
  ctx.restore();

  // Header Right (Arabic Topic & Page Counter)
  ctx.save();
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.font = `700 24px ${FONT_AR}`;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(q.topicAr, CANVAS_W - 190, 42);

  ctx.font = `400 18px ${FONT_AR}`;
  ctx.fillStyle = '#94A3B8';
  const matchLabel = q.matchType === 'direct' ? 'مطابقة نصية مباشرة من المحاضرة' : 'سؤال مرتبط بموضوع المحاضرة';
  ctx.fillText(`${q.examLabelAr}  ·  ${matchLabel}`, CANVAS_W - 190, 74);

  // Slide Number Box on Far Right
  drawRoundedRect(ctx, CANVAS_W - 156, 22, 104, 58, 10);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.direction = 'ltr';
  ctx.textAlign = 'center';
  ctx.font = `600 22px ${FONT_MONO}`;
  ctx.fillStyle = '#38BDF8';
  ctx.fillText(`${String(index + 1).padStart(2, '0')}/${String(total).padStart(2, '0')}`, CANVAS_W - 104, 52);
  ctx.restore();

  // =========================================================================
  // LEFT COLUMN: QUESTION + CHOICES (x: 56..1030, width: 974)
  // =========================================================================
  const leftX = 56;
  const leftW = 974;
  let cursorY = 136;

  // Question Card Container
  ctx.save();
  ctx.direction = 'ltr';
  ctx.font = `700 27px ${FONT_EN}`;
  const qLines = wrapLines(ctx, `${q.originalQNum}. ${q.question}`, leftW - 60);
  const qFontSize = qLines.length > 3 ? 23 : 27;
  const qLineH = qLines.length > 3 ? 33 : 38;
  ctx.font = `700 ${qFontSize}px ${FONT_EN}`;
  const finalQLines = wrapLines(ctx, `${q.originalQNum}. ${q.question}`, leftW - 60);
  const qBoxH = Math.max(122, 58 + finalQLines.length * qLineH + 22);

  drawRoundedRect(ctx, leftX, cursorY, leftW, qBoxH, 16);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Question Label Row
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.font = `600 15px ${FONT_MONO}`;
  ctx.fillStyle = '#0284C7';
  ctx.fillText('QUESTION', leftX + 28, cursorY + 20);

  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.font = `700 18px ${FONT_AR}`;
  ctx.fillStyle = '#0284C7';
  ctx.fillText('السؤال', leftX + leftW - 28, cursorY + 17);

  // Question Text (English LTR)
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.font = `700 ${qFontSize}px ${FONT_EN}`;
  ctx.fillStyle = '#0F172A';
  finalQLines.forEach((line, li) => {
    ctx.fillText(line, leftX + 28, cursorY + 54 + li * qLineH);
  });
  ctx.restore();

  cursorY += qBoxH + 24;

  // Choices Header Label
  ctx.save();
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.font = `600 15px ${FONT_MONO}`;
  ctx.fillStyle = '#475569';
  ctx.fillText('OPTIONS (CORRECT ANSWER HIGHLIGHTED)', leftX + 4, cursorY);

  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.font = `700 18px ${FONT_AR}`;
  ctx.fillStyle = '#334155';
  ctx.fillText('الاختيارات — الإجابة الصحيحة مميّزة بوضوح', leftX + leftW - 4, cursorY - 3);
  ctx.restore();

  cursorY += 32;

  // Calculate available height for 5 choices up to y = 1158
  const maxChoicesBottom = 1158;
  const availChoicesH = maxChoicesBottom - cursorY;
  const gapBetweenChoices = 14;
  const choiceCount = q.choices.length;
  const targetChoiceH = Math.min(
    118,
    Math.floor((availChoicesH - gapBetweenChoices * (choiceCount - 1)) / choiceCount)
  );

  for (const choice of q.choices) {
    const isCorrect = choice.letter === q.correctLetter;

    drawRoundedRect(ctx, leftX, cursorY, leftW, targetChoiceH, 14);
    ctx.fillStyle = isCorrect ? '#ECFDF5' : '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = isCorrect ? '#059669' : '#E2E8F0';
    ctx.lineWidth = isCorrect ? 2.8 : 1.6;
    ctx.stroke();

    // Letter Badge Circle on Left
    const badgeSize = 46;
    const badgeX = leftX + 22;
    const badgeY = cursorY + (targetChoiceH - badgeSize) / 2;
    drawRoundedRect(ctx, badgeX, badgeY, badgeSize, badgeSize, 12);
    ctx.fillStyle = isCorrect ? '#059669' : '#F1F5F9';
    ctx.fill();

    ctx.save();
    ctx.direction = 'ltr';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 22px ${FONT_MONO}`;
    ctx.fillStyle = isCorrect ? '#FFFFFF' : '#334155';
    ctx.fillText(choice.letter, badgeX + badgeSize / 2, badgeY + badgeSize / 2 + 1);

    // Choice Text
    const rightReserve = isCorrect ? 235 : 30;
    const textMaxW = leftW - 92 - rightReserve;
    ctx.textAlign = 'left';
    ctx.font = `${isCorrect ? 700 : 500} 21px ${FONT_EN}`;
    let cLines = wrapLines(ctx, choice.text, textMaxW);
    let cFontSize = 21;
    let cLineH = 28;
    if (cLines.length > 2) {
      cFontSize = 18;
      cLineH = 24;
      ctx.font = `${isCorrect ? 700 : 500} ${cFontSize}px ${FONT_EN}`;
      cLines = wrapLines(ctx, choice.text, textMaxW);
    }

    const totalTextH = cLines.length * cLineH;
    const textStartY = cursorY + (targetChoiceH - totalTextH) / 2 + cLineH / 2 - 2;
    ctx.fillStyle = isCorrect ? '#064E3B' : '#1E293B';
    cLines.slice(0, 3).forEach((line, li) => {
      ctx.fillText(line, leftX + 86, textStartY + li * cLineH);
    });

    // Explicit Correct Answer Indicator on the Right side of the winning choice
    if (isCorrect) {
      const tagW = 196;
      const tagH = 40;
      const tagX = leftX + leftW - tagW - 20;
      const tagY = cursorY + (targetChoiceH - tagH) / 2;
      drawRoundedRect(ctx, tagX, tagY, tagW, tagH, 10);
      ctx.fillStyle = '#059669';
      ctx.fill();

      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 17px ${FONT_AR}`;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('✓  الإجابة الصحيحة', tagX + tagW / 2, tagY + tagH / 2 + 1);
    }
    ctx.restore();

    cursorY += targetChoiceH + gapBetweenChoices;
  }

  // =========================================================================
  // RIGHT COLUMN: CORRECT ANSWER SUMMARY + LECTURE VERBATIM EXCERPT
  // (x: 1066..1698, width: 632)
  // =========================================================================
  const rightX = 1066;
  const rightW = 632;
  const correctChoice = q.choices.find((c) => c.letter === q.correctLetter)!;

  // --- PANEL 1: CORRECT ANSWER & EXPLANATION (y: 136..540) ---
  const ansY = 136;
  const ansH = 402;
  drawRoundedRect(ctx, rightX, ansY, rightW, ansH, 16);
  ctx.fillStyle = '#F0FDF4';
  ctx.fill();
  ctx.strokeStyle = '#86EFAC';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.save();
  // Panel 1 Header
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.font = `600 15px ${FONT_MONO}`;
  ctx.fillStyle = '#047857';
  ctx.fillText('CORRECT ANSWER', rightX + 26, ansY + 22);

  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.font = `700 20px ${FONT_AR}`;
  ctx.fillStyle = '#065F46';
  ctx.fillText('الإجابة الصحيحة والتوضيح', rightX + rightW - 26, ansY + 18);

  // Winning Answer Strip inside Panel 1
  ctx.direction = 'ltr';
  ctx.font = `700 21px ${FONT_EN}`;
  const ansLines = wrapLines(ctx, `${correctChoice.letter}. ${correctChoice.text}`, rightW - 76);
  const ansStripH = Math.max(66, 26 + ansLines.length * 29);

  drawRoundedRect(ctx, rightX + 24, ansY + 60, rightW - 48, ansStripH, 12);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#6EE7B7';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#064E3B';
  ansLines.slice(0, 3).forEach((line, li) => {
    ctx.fillText(line, rightX + 40, ansY + 74 + li * 29);
  });

  // Arabic Explanation Text
  const expStartY = ansY + 60 + ansStripH + 22;
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.font = `500 20px ${FONT_AR}`;
  const expLines = wrapLines(ctx, q.explanationAr, rightW - 56);
  ctx.fillStyle = '#1E293B';
  expLines.slice(0, 5).forEach((line, li) => {
    ctx.fillText(line, rightX + rightW - 28, expStartY + li * 34);
  });
  ctx.restore();

  // --- PANEL 2: VERBATIM LECTURE EXCERPT (y: 562..1158) ---
  const lecY = 562;
  const lecH = 596;
  drawRoundedRect(ctx, rightX, lecY, rightW, lecH, 16);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Subtle top bar inside lecture card
  drawRoundedRect(ctx, rightX + 1, lecY + 1, rightW - 2, 92, 15);
  ctx.fillStyle = '#F1F5F9';
  ctx.fill();
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(rightX, lecY + 93, rightW, 1.5);

  ctx.save();
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.font = `700 20px ${FONT_AR}`;
  ctx.fillStyle = '#0F172A';
  ctx.fillText('النص المرجعي من داخل المحاضرة', rightX + rightW - 26, lecY + 18);

  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.font = `600 15px ${FONT_MONO}`;
  ctx.fillStyle = '#0284C7';
  ctx.fillText(q.lectureSlideRef.toUpperCase(), rightX + 26, lecY + 23);

  ctx.font = `600 18px ${FONT_EN}`;
  ctx.fillStyle = '#334155';
  ctx.fillText(q.lectureSectionTitle, rightX + 26, lecY + 54);

  // Subtle decorative CT Gantry watermark in bottom-right corner of lecture card (very subtle schematic)
  drawCtGantryVector(ctx, rightX + rightW - 76, lecY + lecH - 72, 0.45, false);

  // Verbatim Lecture Excerpt with Highlighted Key Phrase
  const excerptLen = q.lectureExcerpt.length;
  const exFont = excerptLen > 340 ? 19 : excerptLen > 240 ? 21 : 23;
  const exLineH = excerptLen > 340 ? 31 : excerptLen > 240 ? 34 : 37;

  drawHighlightedExcerpt(
    ctx,
    `"${q.lectureExcerpt}"`,
    q.highlightPhrase,
    rightX + 28,
    lecY + 118,
    rightW - 56,
    exFont,
    exLineH,
    13
  );

  // Source File Citation at Bottom of Lecture Card
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.font = `500 14px ${FONT_MONO}`;
  ctx.fillStyle = '#64748B';
  ctx.fillText(`Source: ${lecture.codeEn} · ${q.lectureSlideRef}`, rightX + 28, lecY + lecH - 36);
  ctx.restore();

  // =========================================================================
  // BOTTOM FOOTER BAR (y: 1182..1240)
  // =========================================================================
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(56, 1180, CANVAS_W - 112, 1.5);

  ctx.save();
  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `600 15px ${FONT_EN}`;
  ctx.fillStyle = '#475569';
  ctx.fillText(FOOTER_CREDITS.join('  ·  '), 56, 1210);

  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.font = `500 15px ${FONT_AR}`;
  ctx.fillStyle = '#64748B';
  ctx.fillText(
    `صفحة ${index + 2} من ${total + 1}  ·  ${lecture.titleAr}  ·  تم تصميم هذا الموقع من قبل ${DESIGNER_INSTAGRAM_HANDLE}`,
    CANVAS_W - 56,
    1210
  );
  ctx.restore();

  return canvas;
}

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Pure TypeScript PDF-1.4 Binary Assembler for A4 Landscape Image Pages.
 * Embeds each high-DPI JPEG slide and optional clickable URI link annotations.
 */
function buildLandscapePdfBinary(
  jpegPages: { bytes: Uint8Array; width: number; height: number }[],
  annotations: PdfLinkAnnotation[] = []
): Blob {
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0]; // Object 0 is always free
  let byteLength = 0;

  const pushStr = (str: string) => {
    const encoded = encoder.encode(str);
    chunks.push(encoded);
    byteLength += encoded.length;
  };

  const pushBytes = (bytes: Uint8Array) => {
    chunks.push(bytes);
    byteLength += bytes.length;
  };

  const beginObj = (objNum: number) => {
    offsets[objNum] = byteLength;
    pushStr(`${objNum} 0 obj\n`);
  };

  const endObj = () => {
    pushStr('\nendobj\n');
  };

  const escapePdfStr = (value: string) =>
    value.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

  // PDF Header + binary marker comment
  pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  const pageCount = jpegPages.length;
  // Object numbering:
  // 1 = Catalog
  // 2 = Pages
  // For each page i (0..pageCount-1):
  //   pageObj = 3 + i * 3
  //   imgObj  = 4 + i * 3
  //   cntObj  = 5 + i * 3
  // Annotations start at: 3 + pageCount * 3

  const annotStartObj = 3 + pageCount * 3;
  const pageAnnotMap = new Map<number, number[]>();
  annotations.forEach((annot, idx) => {
    const objNum = annotStartObj + idx;
    const list = pageAnnotMap.get(annot.pageIndex) ?? [];
    list.push(objNum);
    pageAnnotMap.set(annot.pageIndex, list);
  });

  const pageRefs: string[] = [];
  for (let i = 0; i < pageCount; i++) {
    pageRefs.push(`${3 + i * 3} 0 R`);
  }

  // 1: Catalog
  beginObj(1);
  pushStr('<< /Type /Catalog /Pages 2 0 R >>');
  endObj();

  // 2: Pages Tree
  beginObj(2);
  pushStr(`<< /Type /Pages /Kids [${pageRefs.join(' ')}] /Count ${pageCount} >>`);
  endObj();

  // Page Objects
  for (let i = 0; i < pageCount; i++) {
    const { bytes, width, height } = jpegPages[i];
    const pageObj = 3 + i * 3;
    const imgObj = 4 + i * 3;
    const cntObj = 5 + i * 3;
    const imgName = `Im${i + 1}`;
    const pageAnnots = pageAnnotMap.get(i) ?? [];
    const annotsEntry =
      pageAnnots.length > 0 ? ` /Annots [${pageAnnots.map((n) => `${n} 0 R`).join(' ')}]` : '';

    // Page Dictionary (A4 Landscape: 841.89 x 595.28 pt)
    beginObj(pageObj);
    pushStr(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PDF_PAGE_WIDTH_PT} ${PDF_PAGE_HEIGHT_PT}] /Resources << /XObject << /${imgName} ${imgObj} 0 R >> >> /Contents ${cntObj} 0 R${annotsEntry} >>`
    );
    endObj();

    // JPEG Image XObject
    beginObj(imgObj);
    pushStr(
      `<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bytes.length} >>\nstream\n`
    );
    pushBytes(bytes);
    pushStr('\nendstream');
    endObj();

    // Content Stream (draw image scaled exactly to A4 Landscape page)
    const contentStream = `q\n${PDF_PAGE_WIDTH_PT} 0 0 ${PDF_PAGE_HEIGHT_PT} 0 0 cm\n/${imgName} Do\nQ\n`;
    const contentBytes = encoder.encode(contentStream);
    beginObj(cntObj);
    pushStr(`<< /Length ${contentBytes.length} >>\nstream\n`);
    pushBytes(contentBytes);
    pushStr('\nendstream');
    endObj();
  }

  // Clickable Link Annotation Objects
  annotations.forEach((annot, idx) => {
    const objNum = annotStartObj + idx;
    const [x, y, w, h] = annot.rectPx;
    const x1 = ((x / CANVAS_W) * PDF_PAGE_WIDTH_PT).toFixed(2);
    const x2 = (((x + w) / CANVAS_W) * PDF_PAGE_WIDTH_PT).toFixed(2);
    const y2 = (((CANVAS_H - y) / CANVAS_H) * PDF_PAGE_HEIGHT_PT).toFixed(2);
    const y1 = (((CANVAS_H - (y + h)) / CANVAS_H) * PDF_PAGE_HEIGHT_PT).toFixed(2);

    beginObj(objNum);
    pushStr(
      `<< /Type /Annot /Subtype /Link /Rect [${x1} ${y1} ${x2} ${y2}] /Border [0 0 0] /A << /S /URI /URI (${escapePdfStr(
        annot.uri
      )}) >> >>`
    );
    endObj();
  });

  // Cross-Reference Table
  const xrefOffset = byteLength;
  const totalObjects = 2 + pageCount * 3 + annotations.length;
  pushStr(`xref\n0 ${totalObjects + 1}\n`);
  pushStr('0000000000 65535 f \n');
  for (let objNum = 1; objNum <= totalObjects; objNum++) {
    const off = String(offsets[objNum]).padStart(10, '0');
    pushStr(`${off} 00000 n \n`);
  }

  // Trailer
  pushStr(`trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  const merged = new Uint8Array(byteLength);
  let pos = 0;
  for (const chunk of chunks) {
    merged.set(chunk, pos);
    pos += chunk.length;
  }

  return new Blob([merged], { type: 'application/pdf' });
}

export async function generateLandscapeStudyPdf(
  questions: ExtractedQuestion[],
  filterLabelAr: string,
  lecture: LectureDataset = LECTURE_DATASETS['lec-7'],
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await document.fonts.ready;
  }

  const totalPages = questions.length + 1; // Cover + 1 page per question
  const jpegPages: { bytes: Uint8Array; width: number; height: number }[] = [];
  const allLinks: PdfLinkAnnotation[] = [];

  // Render Cover Slide
  onProgress?.(1, totalPages);
  await new Promise((r) => setTimeout(r, 15));
  const { canvas: coverCanvas, links: coverLinks } = renderCoverCanvas(
    questions,
    filterLabelAr,
    lecture
  );
  allLinks.push(...coverLinks);
  const coverDataUrl = coverCanvas.toDataURL('image/jpeg', 0.94);
  jpegPages.push({
    bytes: base64ToUint8Array(coverDataUrl.split(',')[1]),
    width: coverCanvas.width,
    height: coverCanvas.height,
  });

  // Render 1 Landscape Slide per Question
  for (let i = 0; i < questions.length; i++) {
    onProgress?.(i + 2, totalPages);
    await new Promise((r) => setTimeout(r, 12));
    const qCanvas = renderQuestionCanvas(questions[i], i, questions.length, lecture);
    const dataUrl = qCanvas.toDataURL('image/jpeg', 0.94);
    jpegPages.push({
      bytes: base64ToUint8Array(dataUrl.split(',')[1]),
      width: qCanvas.width,
      height: qCanvas.height,
    });
    // Add clickable Instagram link on the bottom-right footer of each slide
    allLinks.push({
      pageIndex: i + 1,
      rectPx: [1220, 1188, 480, 44],
      uri: DESIGNER_INSTAGRAM_URL,
    });
  }

  const pdfBlob = buildLandscapePdfBinary(jpegPages, allLinks);
  const url = URL.createObjectURL(pdfBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${lecture.downloadFilePrefix}_${questions.length}Q.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
