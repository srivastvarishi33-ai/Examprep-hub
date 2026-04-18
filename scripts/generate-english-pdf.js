const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const outputPath = path.join(process.cwd(), 'public', 'notes', 'english.pdf');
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
doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(32).text('English Notes', 50, 45);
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
    if (item.label.toLowerCase().includes('poor') || item.label.toLowerCase().includes('low') || item.label.toLowerCase().includes('authoritarian') || item.label.toLowerCase().includes('incorrect')) {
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
    title: "1. Comprehension",
    description: "This involves reading a passage and answering questions to test your ability to extract information and understand the author's intent.",
    points: [
      { label: "Skimming", text: "Quickly reading for the general idea. Example: Reading only the first and last sentences of each paragraph to get the gist." },
      { label: "Scanning", text: "Looking for specific keywords or dates mentioned in the questions. Example: Scanning for the year '1947' if a question asks about Independence." },
      { label: "Inference", text: "Understanding what is implied but not explicitly stated. Example: If the passage says 'The ground was wet and people carried umbrellas,' you infer that it had been raining." }
    ]
  },
  {
    title: "2. Rearranging Sentences",
    description: "You are given 4–5 jumbled sentences (labeled P, Q, R, S) and must arrange them into a logical paragraph.",
    points: [
      { label: "Identify the Opener", text: "Look for a sentence that introduces a noun or a broad topic. Example: 'Modern technology has changed our lives.' (Broad topic) rather than 'However, it has drawbacks.'" },
      { label: "Look for Links", text: "Connect sentences using pronouns or transition words. Example: Match 'John went to the store' with 'He bought some milk.' ('He' links to 'John')." }
    ]
  },
  {
    title: "3. Selecting Suitable Words for the Blanks",
    description: "This tests your vocabulary and contextual understanding by asking you to fill a gap in a sentence.",
    points: [
      { label: "Collocations", text: "Words that naturally go together. Example: 'Commit a crime' (not 'do a crime') or 'make a mistake' (not 'do a mistake')." },
      { label: "Context Clues", text: "Use surrounding words to guess meaning. Example: 'Despite the heavy rain, they decided to _____ the match.' (Options: cancel, continue). 'Despite' suggests a contrast, so 'continue' is correct." }
    ]
  },
  {
    title: "4. Finding Errors in Sentences",
    description: "A sentence is divided into parts (A, B, C, D), and you must find the grammatically incorrect part.",
    points: [
      { label: "Subject-Verb Agreement", text: "Ensure singular subjects have singular verbs. Example: 'Neither of the boys *are* ready' (Incorrect) -> 'Neither of the boys *is* ready' (Correct)." },
      { label: "Parallelism", text: "Items in a list must have the same grammatical form. Example: 'She likes reading, swimming, and *to run*' (Incorrect) -> 'She likes reading, swimming, and *running*' (Correct)." }
    ]
  },
  {
    title: "5. Equivalent Meanings for Phrases",
    description: "This tests your knowledge of phrasal verbs and expressions.",
    points: [
      { label: "Example 1", text: "'To look after' means 'to take care of'. Example: 'She looks after her younger brother.'" },
      { label: "Strategy", text: "Substitute the options into the sentence to see which one maintains the original meaning. Example for 'Call off': The meeting was *called off* -> 'canceled'." }
    ]
  },
  {
    title: "6. Suitable Words for Incomplete Sentences",
    description: "Similar to 'filling the blanks,' but focuses on logical completion of grammatical structures.",
    points: [
      { label: "Conjunctions", text: "Example: 'He is poor ______ honest.' (Options: but, because). Correct: 'but' (shows contrast)." },
      { label: "Conditional Sentences", text: "Example: 'If I had known, I _____ gone.' Correct: 'would have' (Third Conditional rule)." }
    ]
  },
  {
    title: "7. Sequencing",
    description: "This involves ordering fragments of a single sentence into the correct grammatical structure.",
    points: [
      { label: "Formula", text: "Generally follows Subject + Verb + Object. Example: 'The dog (Subject) chased (Verb) the ball (Object).'" },
      { label: "Tip", text: "Identify the verb first. In fragments: (P) the boy (Q) broke (R) the window. Correct sequence: P-Q-R ('The boy broke the window')." }
    ]
  },
  {
    title: "8. Grammar Specifics",
    description: "The notification explicitly lists five key grammar areas:",
    points: [
      { label: "A. Synonyms", text: "Words with similar meanings. Example: 'Enormous' is synonymous with 'Huge', 'Colossal', or 'Gigantic'." },
      { label: "B. Idioms", text: "Groups of words with a fixed meaning. Example: 'Piece of cake' means 'Very easy'. 'Spill the beans' means 'Reveal a secret'." },
      { label: "C. Prepositions", text: "Example: 'The book is *on* the table.' Place: in (enclosed), on (surface), at (specific point). Time: at (clock time), on (days), in (months/years)." },
      { label: "D. Tenses", text: "Example: 'She *has been living* here for five years.' (Present Perfect Continuous - action started in past and continues)." },
      { label: "E. Articles", text: "Use of A, An, and The. Example: '*An* apple a day keeps *the* doctor away.' Use 'a/an' for general nouns, 'the' for specific ones." }
    ]
  }
];

data.forEach(sec => addSection(sec.title, sec.description, sec.points));

// Footer
doc.fillColor('#9ca3af').font('Helvetica').fontSize(9).text('Generated dynamically by ExamPrep Hub • Premium Study Material', 0, doc.page.height - 40, { align: 'center', width: doc.page.width });

doc.end();
console.log('Premium PDF generated at ' + outputPath);
