import { jsPDF } from 'jspdf';
import { SalesAnalysisResult } from '../types';

export function generateAnalysisPDF(call: SalesAnalysisResult) {
  // Create a portrait A4 document: 210mm x 297mm
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 20;
  const safeWidth = pageWidth - (margin * 2); // 170mm

  let currentPage = 1;

  // Helper: Draw footer with pagination
  const drawFooter = () => {
    doc.saveGraphicsState();
    doc.setDrawColor(226, 232, 240); // slate-200
    doc.setLineWidth(0.2);
    doc.line(margin, pageHeight - 15, pageWidth - margin, pageHeight - 15);
    
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184); // slate-400
    doc.text(`EchoScale AI — Comprehensive Coaching Intelligence Report`, margin, pageHeight - 10);
    doc.text(`Page ${currentPage}`, pageWidth - margin, pageHeight - 10, { align: 'right' });
    doc.restoreGraphicsState();
  };

  // Helper: Add page with automatic page incrementing
  const addNewPage = () => {
    drawFooter();
    doc.addPage();
    currentPage++;
    doc.setFont('Helvetica', 'normal');
  };

  // ========================== PAGE 1: COVER & OVERVIEW & SIGNAL CHARTS ==========================
  
  // Indigo Header Block
  doc.saveGraphicsState();
  doc.setFillColor(30, 27, 75); // Deep indigo (slate-950/indigo-950 mood)
  doc.rect(margin, 15, safeWidth, 22, 'F');
  
  // Header Text
  doc.setTextColor(255, 255, 255);
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('ECHOSCALE AI  x  HORIZON GLOBAL CLIENT PORTAL', margin + 6, 23);
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(199, 210, 254); // indigo-200
  doc.text('AUTOMATED DIARIZED AUDIO TRANSLATION & PERFORMANCE AUDITING', margin + 6, 29);
  doc.restoreGraphicsState();

  // Document Title
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(30, 41, 59); // slate-800
  doc.text('Sales Coaching & Performance Report', margin, 50);

  // Subtitle
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139); // slate-500
  doc.text(`Vocal timeline audit and structured coaching scorecard compiled by Gemini on-demand.`, margin, 56);

  // Divider Line
  doc.setDrawColor(226, 232, 240); // slate-200
  doc.setLineWidth(0.4);
  doc.line(margin, 62, pageWidth - margin, 62);

  // Metadata Grid Box Matrix
  doc.saveGraphicsState();
  doc.setFillColor(248, 250, 252); // slate-50
  doc.setDrawColor(226, 232, 240); // slate-200
  doc.setLineWidth(0.3);
  doc.rect(margin, 68, safeWidth, 42, 'FD');

  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(99, 102, 241); // indigo-500
  doc.text('METADATA SUMMARY LAYER', margin + 6, 74);

  // Metadata Columns
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105); // slate-600
  const colLine1 = 82;
  const colLine2 = 91;
  const colLine3 = 100;
  
  // Column Left
  doc.setFont('Helvetica', 'bold');
  doc.text('Current Deal Topic:', margin + 6, colLine1);
  doc.setFont('Helvetica', 'normal');
  doc.text(call.topic, margin + 40, colLine1);

  doc.setFont('Helvetica', 'bold');
  doc.text('Audio Source URL/File:', margin + 6, colLine2);
  doc.setFont('Helvetica', 'normal');
  doc.text(call.filename, margin + 40, colLine2);

  doc.setFont('Helvetica', 'bold');
  doc.text('Overall Score Grade:', margin + 6, colLine3);
  doc.setFont('Helvetica', 'bold');
  doc.setTextColor(79, 70, 229); // indigo-600
  doc.text(`${call.coachingCard.coachingScore} / 100`, margin + 40, colLine3);

  // Column Right
  doc.setTextColor(71, 85, 105);
  doc.setFont('Helvetica', 'bold');
  doc.text('Duration:', margin + 100, colLine1);
  doc.setFont('Helvetica', 'normal');
  doc.text(call.duration, margin + 130, colLine1);

  doc.setFont('Helvetica', 'bold');
  doc.text('Analysis Stamp:', margin + 100, colLine2);
  doc.setFont('Helvetica', 'normal');
  doc.text(call.analyzedAt, margin + 130, colLine2);

  doc.setFont('Helvetica', 'bold');
  doc.text('Vocal Talk Ratios:', margin + 100, colLine3);
  doc.setFont('Helvetica', 'normal');
  doc.text(`Rep ${call.coachingCard.talkRatioSales}%  /  Prosp ${call.coachingCard.talkRatioProspect}%`, margin + 130, colLine3);
  doc.restoreGraphicsState();

  // Graph Header Section
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59); // slate-800
  doc.text('Conversational Engagement & Sentiment Timeline', margin, 122);
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139); // slate-500
  doc.text('High-definition vector reconstruction of sales talk power and prospect listening triggers over duration.', margin, 127);

  // DRAW VECTOR SENTIMENT GRAPH
  // Box coordinates: x = margin (20), y = 133 to 183 (height 50mm)
  const graphX = margin;
  const graphY = 134;
  const graphW = safeWidth;
  const graphH = 46;

  doc.saveGraphicsState();
  // Draw Graph Container
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240); // slate-200
  doc.setLineWidth(0.3);
  doc.rect(graphX, graphY, graphW, graphH, 'FD');

  // Draw Horizontal Gridlines (10, 8, 6, 4, 2)
  doc.setDrawColor(241, 245, 249); // slate-100 gridlines
  doc.setLineWidth(0.15);
  for (let i = 1; i <= 4; i++) {
    const gridY = graphY + (graphH * (i / 5));
    doc.line(graphX, gridY, graphX + graphW, gridY);
  }

  // Map out sentiment points vectors
  const points = call.sentimentTimeline;
  const ptCount = points.length;

  if (ptCount > 1) {
    // Calculate point spacing
    const stepX = graphW / (ptCount - 1);

    // Coordinate conversion helper (Y range is 1 to 10)
    const getPointY = (val: number) => {
      // 10 is at top, 1 is at bottom of graph box
      // Map 1-10 to graphH down to 0
      const ratio = (val - 1) / 9; // Range 0 to 1
      return (graphY + graphH) - (ratio * (graphH - 6)) - 3; // Keep padding
    };

    // Draw Sales Energy Line Path
    doc.setLineWidth(0.6);
    doc.setDrawColor(37, 99, 235); // Blue-600 Salesperson Energy
    for (let i = 0; i < ptCount - 1; i++) {
      const x1 = graphX + (i * stepX);
      const y1 = getPointY(points[i].salespersonEngagement);
      const x2 = graphX + ((i + 1) * stepX);
      const y2 = getPointY(points[i + 1].salespersonEngagement);
      doc.line(x1, y1, x2, y2);
    }

    // Draw Prospect Interest Line Path
    doc.setLineWidth(0.6);
    doc.setDrawColor(16, 185, 129); // Emerald-500 Prospect Interest
    for (let i = 0; i < ptCount - 1; i++) {
      const x1 = graphX + (i * stepX);
      const y1 = getPointY(points[i].prospectEngagement);
      const x2 = graphX + ((i + 1) * stepX);
      const y2 = getPointY(points[i + 1].prospectEngagement);
      doc.line(x1, y1, x2, y2);
    }

    // Draw Points markers and ticks at indices
    doc.setFontSize(6.5);
    doc.setTextColor(148, 163, 184); // slate-400
    for (let i = 0; i < ptCount; i++) {
      const px = graphX + (i * stepX);
      // X Axis timestamps
      if (i % Math.ceil(ptCount / 6) === 0 || i === ptCount - 1) {
        doc.line(px, graphY + graphH, px, graphY + graphH + 2);
        doc.text(points[i].timestamp, px, graphY + graphH + 5, { align: 'center' });
      }

      // If note is present, draw a little indicator dot & flag
      if (points[i].note) {
        const noteY = getPointY(points[i].prospectEngagement);
        doc.setFillColor(245, 158, 11); // amber-500 point anchor
        doc.circle(px, noteY, 1.2, 'F');
        
        // Short text description banner
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(6);
        doc.setTextColor(180, 83, 9); // amber-800
        doc.text('★ Objection Alert', px, noteY - 3, { align: 'center' });
        doc.setFont('Helvetica', 'normal');
      }
    }
  }

  doc.restoreGraphicsState();

  // Graph Legends Area below
  doc.saveGraphicsState();
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);

  // Salesperson Energy Label (Blue)
  doc.setFillColor(37, 99, 235);
  doc.rect(margin, 192, 3, 3, 'F');
  doc.text('Salesperson Conversational Energy Level (1-10)', margin + 5, 194.5);

  // Prospect Interest Label (Green)
  doc.setFillColor(16, 185, 129);
  doc.rect(margin + 90, 192, 3, 3, 'F');
  doc.text('Prospect Vocal Level & Interactive Buying Interest (1-10)', margin + 95, 194.5);
  doc.restoreGraphicsState();

  // Objection scorecard summary at the bottom of page 1 if applicable
  if (call.coachingCard.keyObjection) {
    doc.saveGraphicsState();
    doc.setFillColor(254, 243, 199); // amber-50
    doc.setDrawColor(252, 211, 77); // amber-200
    doc.setLineWidth(0.2);
    doc.rect(margin, 203, safeWidth, 23, 'FD');

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(146, 64, 14); // amber-800
    doc.text('IDENTIFIED PROSPECT OBJECTION OF HIGH COGNITIVE INTEREST', margin + 4, 208);
    
    doc.setFont('Helvetica', 'italic');
    doc.setFontSize(8.5);
    doc.setTextColor(75, 85, 99); // slate-600
    const wrappedObjection = doc.splitTextToSize(`"${call.coachingCard.keyObjection}"`, safeWidth - 8);
    doc.text(wrappedObjection, margin + 4, 214);

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(180, 83, 9); // amber-700
    doc.text(`Coaching Note Grade: ${call.coachingCard.objectionHandlingScore ? `${call.coachingCard.objectionHandlingScore}/10` : 'Not Rated'} on Active Resolution Flow`, margin + 4, 222);
    doc.restoreGraphicsState();
  }

  // ========================== PAGE 2: COACHING DETAILS PROFILE ==========================
  addNewPage();

  // Title band
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(30, 41, 59); // slate-800
  doc.text('AI Executive Performance coaching scorecard', margin, 24);

  doc.setDrawColor(226, 232, 240); // slate-200
  doc.setLineWidth(0.3);
  doc.line(margin, 28, pageWidth - margin, 28);

  // Executive AI Coaching Summary block
  doc.saveGraphicsState();
  doc.setFillColor(30, 27, 75); // Indigo-950 background layout
  doc.rect(margin, 34, safeWidth, 31, 'F');

  doc.setTextColor(165, 180, 252); // Indigo-300 header
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('★ GENERAL EXECUTIVE COACHING AUDIT', margin + 6, 40);

  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(238, 242, 255); // indigo-50
  
  // Wrap and print the coaching summary paragraph
  const wrappedSummary = doc.splitTextToSize(call.coachingCard.summary, safeWidth - 12);
  doc.text(wrappedSummary, margin + 6, 46, { baseline: 'top' });
  doc.restoreGraphicsState();

  // STRENGTHS (Key Wins) COLUMN MATRIX or GRID
  const startListY = 72;
  const listHeight = 90;
  const listColW = (safeWidth - 6) / 2;

  // KEY ADVANTAGES (Strengths) Card
  doc.saveGraphicsState();
  doc.setFillColor(240, 253, 244); // emerald-50
  doc.setDrawColor(187, 247, 208); // emerald-200
  doc.setLineWidth(0.2);
  doc.rect(margin, startListY, listColW, listHeight, 'FD');

  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(21, 128, 61); // emerald-700
  doc.text('✔ Key Wins & Achievements', margin + 6, startListY + 7);

  // Print 3 strengths
  let strY = startListY + 16;
  doc.setFontSize(8.5);
  call.coachingCard.strengths.forEach((strength, i) => {
    // Parse formatting: **Highlight**: Detail
    const cleanStr = strength.replace(/^\*\*(.*?)\*\*:/g, '$1 —');
    doc.setFont('Helvetica', 'bold');
    doc.setTextColor(22, 101, 52); // emerald-900
    doc.text(`0${i + 1}`, margin + 6, strY);

    doc.setFont('Helvetica', 'normal');
    doc.setTextColor(55, 65, 81); // slate-700
    const wrappedStr = doc.splitTextToSize(cleanStr, listColW - 14);
    doc.text(wrappedStr, margin + 12, strY);
    
    // Increment Y space offset
    strY += Math.max(wrappedStr.length * 4.5 + 4, 18);
  });
  doc.restoreGraphicsState();

  // DEVELOPMENT OPPORTUNITIES Card
  doc.saveGraphicsState();
  doc.setFillColor(254, 243, 199); // amber-50
  doc.setDrawColor(252, 211, 77); // amber-200
  doc.setLineWidth(0.2);
  doc.rect(margin + listColW + 6, startListY, listColW, listHeight, 'FD');

  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(180, 83, 9); // amber-700
  doc.text('⚠ Performance Improvement Areas', margin + listColW + 12, startListY + 7);

  // Print 3 opportunities
  let oppY = startListY + 16;
  doc.setFontSize(8.5);
  call.coachingCard.opportunities.forEach((opportunity, i) => {
    const cleanOpp = opportunity.replace(/^\*\*(.*?)\*\*:/g, '$1 —');
    doc.setFont('Helvetica', 'bold');
    doc.setTextColor(146, 64, 14); // amber-800
    doc.text(`0${i + 1}`, margin + listColW + 12, oppY);

    doc.setFont('Helvetica', 'normal');
    doc.setTextColor(55, 65, 81); // slate-700
    const wrappedOpp = doc.splitTextToSize(cleanOpp, listColW - 14);
    doc.text(wrappedOpp, margin + listColW + 18, oppY);
    
    oppY += Math.max(wrappedOpp.length * 4.5 + 4, 18);
  });
  doc.restoreGraphicsState();

  // Add recommendations and notes below
  const postListY = startListY + listHeight + 10;
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  doc.text('Conversational Pace & Behavioral Guidance', margin, postListY);
  
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  const infoParagraph = `The listen-to-talk ratio represents the verbal dynamic. Generally, an ideal balance is around 45% (sales rep) to 55% (prospect) allowing the client space to express underlying business priorities. Let this matrix guide your subsequent sequence follow-ups.`;
  const wrappedInfo = doc.splitTextToSize(infoParagraph, safeWidth);
  doc.text(wrappedInfo, margin, postListY + 5);

  // ========================== PAGE 3: FULL DIARIZED CALL TRANSCRIPT ==========================
  addNewPage();

  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(30, 41, 59); // slate-800
  doc.text('Diarized Conversation Segment Transcripts', margin, 24);

  doc.setDrawColor(226, 232, 240); // slate-200
  doc.setLineWidth(0.3);
  doc.line(margin, 28, pageWidth - margin, 28);

  let currentY = 36;
  const transcriptBottomLimit = pageHeight - 25;

  doc.setFontSize(9);

  // Render each diarized block, handling page overflows cleanly
  call.transcript.forEach((segment) => {
    const isSales = segment.speaker.includes('Salesperson') || segment.speaker.includes('Rep');
    const speakerLabel = isSales ? 'Rep (SR)' : 'Prospect (PR)';
    
    // Measure expected block height
    const wrappedText = doc.splitTextToSize(segment.text, safeWidth - 30);
    const blockEstHeight = 5 + wrappedText.length * 4.2 + 6; // text lines plus margins
    
    // Trigger page overflow if we exceed limits
    if (currentY + blockEstHeight > transcriptBottomLimit) {
      addNewPage();
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(30, 41, 59);
      doc.text('Diarized Conversation Segment Transcripts (Cont.)', margin, 24);
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.3);
      doc.line(margin, 28, pageWidth - margin, 28);
      currentY = 36;
    }

    doc.saveGraphicsState();
    
    // Styling speaker card background band
    if (isSales) {
      doc.setFillColor(240, 246, 255); // faint blue-50 for Rep
      doc.setDrawColor(219, 234, 254); // blue-100 border
    } else {
      doc.setFillColor(240, 253, 244); // faint emerald-50 for prospect
      doc.setDrawColor(187, 247, 208); // emerald-100 border
    }
    
    // Draw bubble
    doc.setLineWidth(0.15);
    doc.rect(margin, currentY, safeWidth, blockEstHeight, 'FD');

    // Avatar Box Label
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(8.5);
    if (isSales) {
      doc.setFillColor(59, 130, 246); // blue avatar back
      doc.setTextColor(255, 255, 255);
    } else {
      doc.setFillColor(16, 185, 129); // emerald avatar back
      doc.setTextColor(255, 255, 255);
    }
    doc.rect(margin + 4, currentY + 4, 18, 5, 'F');
    doc.text(speakerLabel, margin + 13, currentY + 7.7, { align: 'center' });

    // Format Timestamp
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184); // slate-400
    doc.text(segment.timestamp, margin + safeWidth - 14, currentY + 7.7);

    // Dialogue Content text
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85); // slate-700
    doc.text(wrappedText, margin + 26, currentY + 8, { baseline: 'top' });

    doc.restoreGraphicsState();

    currentY += blockEstHeight + 4; // increment for next loop
  });

  // Finalize document footer on last active page
  drawFooter();

  // Save/Download output file
  const safeTitle = call.topic.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  doc.save(`EchoScale-Analysis-${safeTitle}-${call.id}.pdf`);
}
