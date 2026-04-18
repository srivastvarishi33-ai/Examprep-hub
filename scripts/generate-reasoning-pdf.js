const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const outputPath = path.join(process.cwd(), 'public', 'notes', 'logical-reasoning.pdf');
const doc = new PDFDocument({ margin: 0, size: 'A4' });

doc.pipe(fs.createWriteStream(outputPath));

const brandColor = '#4f46e5'; // indigo-600
const accentColor = '#f59e0b'; // amber-500
const textColor = '#1f2937'; // gray-800
const lightBg = '#f3f4f6'; // gray-100
const greenText = '#059669'; // emerald-600

// Helper to draw a colored rectangle
function drawRect(x, y, w, h, color) {
  doc.rect(x, y, w, h).fill(color);
}

// Background for header
drawRect(0, 0, doc.page.width, 140, brandColor);
doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(32).text('Logical Reasoning Notes', 50, 45);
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
    if (item.label.toLowerCase().includes('good') || item.label.toLowerCase().includes('high')) {
      lColor = greenText;
      tColor = '#065f46';
    }
    
    // Label
    doc.fillColor(lColor).font('Helvetica-Bold').fontSize(11).text('• ' + item.label + ':', leftMargin, y);
    
    const labelWidth = doc.widthOfString('• ' + item.label + ': ');
    
    // Body text next to label
    doc.fillColor(tColor).font('Helvetica').fontSize(11).text(item.text, leftMargin + labelWidth, y, { width: usableWidth - labelWidth, lineGap: 3 });
    
    const textHeight = doc.heightOfString(item.text, { width: usableWidth - labelWidth, lineGap: 3 });
    y += textHeight + 12;
  });
  
  y += 20; // Extra spacing before next section
}

const data = [
  {
    title: "1. Verbal & Non-Verbal Reasoning",
    description: "This is the broad umbrella of logical problem solving.",
    points: [
      { label: "Verbal", text: "Problems using words and numbers (e.g., Coding-Decoding)." },
      { label: "Non-Verbal", text: "Problems using figures and patterns. Rule: Look for Rotation (90°, 45°), Reflection (Mirror/Water), or Addition/Deletion of parts in a figure." },
      { label: "Example (Mirror Image)", text: "If the word is 'B.Ed', the mirror image flips horizontally. The 'd' becomes 'b', and 'B' flips its curves to the left." }
    ]
  },
  {
    title: "2. Number, Letter, and Missing Series",
    description: "The goal is to find the mathematical 'bridge' between terms.",
    points: [
      { label: "Difference Series", text: "The gap between numbers is constant or follows a pattern. Example: 2, 5, 10, 17, 26, ? Logic: +3, +5, +7, +9... The next gap is +11. Answer: 37." },
      { label: "Square/Cube Series", text: "Example: 1, 8, 27, 64, ? Logic: 1³, 2³, 3³, 4³... The next is 5³. Answer: 125." },
      { label: "Letter Series (Pro-Tip)", text: "Memorize the alphabetical positions (A=1, J=10, T=20, Z=26). Example: B, D, G, K, ? Logic: B(2) -> +2 -> D(4) -> +3 -> G(7) -> +4 -> K(11) -> +5 -> P(16). Answer: P." }
    ]
  },
  {
    title: "3. Analogy & Odd One Out",
    description: "These test your 'General Knowledge' logic.",
    points: [
      { label: "Analogy Types", text: "Worker & Tool: Carpenter : Saw :: Tailor : Needle. Country & Capital: India : Delhi :: France : Paris. Quantity & Unit: Current : Ampere :: Force : Newton." },
      { label: "Odd One Out (Classification)", text: "You must find the one that doesn't fit the logical group. Example: (a) Aluminum, (b) Iron, (c) Copper, (d) Mercury." },
      { label: "Logic", text: "All are metals, but Mercury is the only one that is liquid at room temperature. Answer: (d)." }
    ]
  },
  {
    title: "4. Syllogism & Logical Problems",
    description: "This is the most technical part. Use Venn Diagrams to avoid mistakes.",
    points: [
      { label: "Rule", text: "'Some' means an overlap; 'All' means one circle inside another." },
      { label: "Example Statements", text: "1. All Mangoes are Fruits. 2. Some Fruits are Sweet." },
      { label: "Conclusions Logic", text: "Draw a circle for 'Mangoes' inside 'Fruits'. Draw 'Sweet' overlapping 'Fruits'. The 'Sweet' circle might or might not touch 'Mangoes'." },
      { label: "Answer", text: "Neither conclusion follows ('All Mangoes are Sweet' or 'Some Mangoes are Sweet') because there is no definite link between Mangoes and Sweet." }
    ]
  },
  {
    title: "5. Establishing Relationships (Blood Relations)",
    description: "Use a Family Tree diagram with specific symbols.",
    points: [
      { label: "Strategy", text: "Symbols: (+) for Male, (-) for Female, (=) for Marriage, and (|) for Generations." },
      { label: "Good Example", text: "'A is the brother of B. B is the daughter of C. D is the father of C.' How is A related to D?" },
      { label: "Step-by-step", text: "B is daughter (-) of C. A is brother (+) of B -> A and B are siblings. Since C is their parent and D is the father (+) of C, D is the Grandfather. Answer: A is the Grandson of D." }
    ]
  },
  {
    title: "6. Numerical Ability & Direction Sense",
    description: "This involves basic math and spatial awareness.",
    points: [
      { label: "Direction Sense Rule", text: "Always assume North is 'Up'. Use Pythagoras Theorem (a² + b² = c²) for shortest distance." },
      { label: "Good Example", text: "A man walks 3km East, then turns right and walks 4km. How far is he from the start? Logic: Right-angled triangle. 3² + 4² = 9 + 16 = 25. √25 = 5km." },
      { label: "Average Formula", text: "x̄ = (∑x) / n. Example: Average age of 3 students is 15. If a teacher (age 35) joins, new average? Total age = 3 * 15 = 45. New total = 45 + 35 = 80. New average = 80 / 4 = 20." }
    ]
  },
  {
    title: "7. Arranging Statements & Jumbling",
    description: "Sequential Ordering: Arrange by theoretical process or size.",
    points: [
      { label: "Example Sequence", text: "Arrange: (1) Poverty, (2) Population, (3) Death, (4) Unemployment, (5) Disease." },
      { label: "High Logic", text: "High Population leads to Unemployment, which causes Poverty, which results in Disease, leading to Death." },
      { label: "Correct Order", text: "2, 4, 1, 5, 3." }
    ]
  }
];

data.forEach(sec => addSection(sec.title, sec.description, sec.points));

// Footer
doc.fillColor('#9ca3af').font('Helvetica').fontSize(9).text('Generated dynamically by ExamPrep Hub • Premium Study Material', 0, doc.page.height - 40, { align: 'center', width: doc.page.width });

doc.end();
console.log('Premium PDF generated at ' + outputPath);
