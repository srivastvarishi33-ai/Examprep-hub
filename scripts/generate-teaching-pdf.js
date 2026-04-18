const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const outputPath = path.join(process.cwd(), 'public', 'notes', 'teaching-aptitude.pdf');
const doc = new PDFDocument({ margin: 0, size: 'A4' });

doc.pipe(fs.createWriteStream(outputPath));

const brandColor = '#4f46e5'; // indigo-600
const accentColor = '#f59e0b'; // amber-500
const textColor = '#1f2937'; // gray-800
const lightBg = '#f3f4f6'; // gray-100
const greenText = '#059669'; // emerald-600
const redText = '#dc2626'; // red-600

// Helper to draw a colored rectangle
function drawRect(x, y, w, h, color) {
  doc.rect(x, y, w, h).fill(color);
}

// Background for header
drawRect(0, 0, doc.page.width, 140, brandColor);
doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(32).text('Teaching Aptitude Notes', 50, 45);
doc.fillColor('#e0e7ff').font('Helvetica').fontSize(14).text('Comprehensive B.Ed Study Material', 50, 85);

let y = 170;
const leftMargin = 50;
const rightMargin = doc.page.width - 50;
const usableWidth = rightMargin - leftMargin;

function checkPage(height) {
  if (y + height > doc.page.height - 50) {
    doc.addPage();
    y = 50;
  }
}

function addSection(title, description, items) {
  checkPage(80);
  
  // Section Header Box
  drawRect(leftMargin, y, usableWidth, 35, lightBg);
  drawRect(leftMargin, y, 6, 35, accentColor);
  
  doc.fillColor(brandColor).font('Helvetica-Bold').fontSize(14).text(title, leftMargin + 18, y + 11);
  y += 45;
  
  if (description) {
    doc.fillColor(textColor).font('Helvetica-Oblique').fontSize(11).text(description, leftMargin, y, { width: usableWidth });
    y += doc.heightOfString(description, { width: usableWidth }) + 15;
  }
  
  items.forEach(item => {
    checkPage(60);
    // Determine color based on label content
    let lColor = brandColor;
    let tColor = textColor;
    if (item.label.toLowerCase().includes('best') || item.label.toLowerCase().includes('high') || item.label.toLowerCase().includes('good') || item.label.toLowerCase().includes('ideal')) {
      lColor = greenText;
      tColor = '#065f46'; // darker green
    }
    if (item.label.toLowerCase().includes('poor') || item.label.toLowerCase().includes('low') || item.label.toLowerCase().includes('authoritarian')) {
      lColor = redText;
      tColor = '#991b1b'; // darker red
    }
    
    // Label
    doc.fillColor(lColor).font('Helvetica-Bold').fontSize(11).text('• ' + item.label + ':', leftMargin, y);
    
    const labelWidth = doc.widthOfString('• ' + item.label + ': ');
    
    // Body text next to label or below if it wraps too early
    doc.fillColor(tColor).font('Helvetica').fontSize(11).text(item.text, leftMargin + labelWidth, y, { width: usableWidth - labelWidth, lineGap: 3 });
    
    const textHeight = doc.heightOfString(item.text, { width: usableWidth - labelWidth, lineGap: 3 });
    y += textHeight + 12;
  });
  
  y += 20; // Extra spacing before next section
}

const data = [
  {
    title: "1. Attitude Towards Education, Children & Profession",
    description: "This measures your 'philosophical' fit for the job.",
    points: [
      { label: "Concept", text: "Viewing teaching as a 'vocation' (a calling) rather than just a 'job.'" },
      { label: "Ideal Example", text: "If a student asks a question outside the syllabus, an ideal teacher encourages it because education is about curiosity, not just finishing the book." },
      { label: "Child Focus", text: "If a child consistently fails, a teacher with the right attitude doesn't blame the child's 'low IQ.' Instead, they think, 'I haven't found the right way to teach this child yet.'" }
    ]
  },
  {
    title: "2. Interest in Teaching",
    description: "This tests your motivation and passion.",
    points: [
      { label: "Concept", text: "A teacher must be a 'lifelong learner.'" },
      { label: "Scenario", text: "Imagine a new digital tool (like a smartboard) is introduced in school." },
      { label: "Low Interest", text: "The teacher complains about the extra work and sticks to the blackboard." },
      { label: "High Interest", text: "The teacher attends a workshop over the weekend to learn how to use the tool to make lessons more exciting." }
    ]
  },
  {
    title: "3. Leadership Qualities & Group Management",
    description: "A teacher is the leader of a 'micro-society' (the classroom).",
    points: [
      { label: "Democratic (Best)", text: "Involves students: 'Students, should we do the lab experiment today or finish the theory first?'" },
      { label: "Authoritarian", text: "Suppresses growth: 'Open page 50 and be quiet. No questions.'" },
      { label: "Group Management", text: "If two groups in class are fighting over a project topic, a leader-teacher doesn't just punish them. They facilitate a negotiation where both groups find a middle ground, teaching them conflict resolution." }
    ]
  },
  {
    title: "4. Emotional & Social Adjustment",
    description: "How you handle stress and interact with the school community.",
    points: [
      { label: "Concept", text: "Maintaining a 'Stable Personality' despite external pressure." },
      { label: "Poor Adjustment", text: "The teacher screams and insults the student (displaced aggression) when having a bad personal day." },
      { label: "Good Adjustment", text: "The teacher recognizes their own stress, takes a breath, and corrects the student calmly." },
      { label: "Social", text: "Participating in the school’s 'Annual Day' planning with fellow teachers even if it's outside your teaching hours shows high social adjustment." }
    ]
  },
  {
    title: "5. Intrapersonal & Interpersonal Skills",
    description: "Understanding your own strengths and interacting with others.",
    points: [
      { label: "Intrapersonal (Self)", text: "A teacher realizes they are not good at drawing, so they use high-quality printed diagrams or videos to ensure students get the best visuals." },
      { label: "Interpersonal", text: "During a Parent-Teacher Meeting, instead of saying 'Your son is lazy,' the teacher says, 'I’ve noticed your son has great potential but seems distracted; how can we support him together?'" }
    ]
  },
  {
    title: "6. General Awareness of Contemporary Issues",
    description: "You must know the 'Laws and Trends' of 2024–2026.",
    points: [
      { label: "NEP 2020", text: "Focus on the 5+3+3+4 structure and 'Multilingualism' (teaching in mother tongue)." },
      { label: "Inclusive Education", text: "A student with a hearing disability joins your regular class. You don't send them to a 'special school'; you move them to the front row and use more visual aids so they can learn with everyone else." },
      { label: "RTE Act 2009", text: "Every child (6–14 years) has a right to free education." }
    ]
  }
];

data.forEach(sec => addSection(sec.title, sec.description, sec.points));

// Footer
doc.fillColor('#9ca3af').font('Helvetica').fontSize(9).text('Generated dynamically by ExamPrep Hub • Premium Study Material', 0, doc.page.height - 40, { align: 'center', width: doc.page.width });

doc.end();
console.log('Premium PDF generated at ' + outputPath);
