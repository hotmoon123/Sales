import { SalesAnalysisResult } from '../types';

export const demoCalls: SalesAnalysisResult[] = [
  {
    id: "demo-crm-pitch",
    filename: "enterprise_crm_pitch_q2.mp3",
    analyzedAt: "May 22, 2026",
    duration: "4:15",
    topic: "Enterprise Multi-Channel CRM Upgrade",
    transcript: [
      {
        speaker: "Speaker A (Salesperson)",
        text: "Hi David, really appreciate you hopping on the call today. I wanted to follow up on our email thread about upgrading your team's CRM to our multi-channel Suite. How are things on your end?",
        timestamp: "0:00"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Hi Sarah. Things are pretty busy as you can imagine. We are preparing for the Q3 retail sprint, and my team is currently struggling with managing customer tickets across email, WhatsApp, and chat in three different tools.",
        timestamp: "0:15"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "That sounds incredibly chaotic, David. Having ticketing fragmented across three separate tools not only drains productivity but also leads to missed customer replies. Our CRM binds email, WhatsApp, and live chat into a single agent inbox. What would it mean for your response times if your agents didn't have to switch tabs?",
        timestamp: "0:35"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Honestly, it would probably cut our ticket resolution times in half. Right now, it takes about four minutes just to verify user data across platforms before we can even answer. Can we sync this with our database?",
        timestamp: "0:56"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "Absolutely. We offer native read-and-write integrations with PostgreSQL, BigQuery, and Shopify. Agents see customer history, current purchase orders, and ticket history right alongside the chat window, instantly.",
        timestamp: "1:12"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "That sounds exactly like what we need. However, our main hesitation is the onboarding time. If we deploy a new tool right before the Q3 sprint, and it takes a month to train the reps, we'll lose more than we gain.",
        timestamp: "1:30"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "That is a completely valid concern, David. The timing of a rollout is critical, especially before a major sprint. To prevent any downtime, we provide a dedicated onboarding specialist who handles migration and runs 30-minute training sessions for your agents. Most teams are fully active in under four days. Let's look at a quick demo of how easy the agent view is.",
        timestamp: "1:55"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Okay, that's reassuring. The UI looks remarkably clean. What about the pricing structure? We currently pay about $45 per seat on our legacy system.",
        timestamp: "2:25"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "Our enterprise plan is standardly $75 per seat which includes the omnichannel inbox, dedicated database sync, and 24/7 uptime SLAs. But considering the scale of your team—35 agents—I can discuss a volume discount with our finance team to bring that closer to your legacy budget if we can agree on an annual partnership.",
        timestamp: "2:44"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "I see. $75 is quite a jump, even with a volume discount. But the time saved on switching tabs might pay for itself. Let's see what you can do on the discount. Can you put together a formal proposal?",
        timestamp: "3:10"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "I will draft that proposal and send it over by 5:00 PM today, David. I'll include the custom volume tier and a structured 4-day deployment timeline. Does next Tuesday at 10:00 AM work to review it with your director of operations?",
        timestamp: "3:35"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Yes, that works. Send me the invite and let's review the final numbers next week. Thanks, Sarah.",
        timestamp: "3:58"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "Fantastic. Looking forward to talking then. Have a great day, David!",
        timestamp: "4:08"
      }
    ],
    sentimentTimeline: [
      { timestamp: "0:00", salespersonEngagement: 8, prospectEngagement: 6, note: "Warm introduction and setup" },
      { timestamp: "0:30", salespersonEngagement: 9, prospectEngagement: 5, note: "Identifying pain point: fragmented tools" },
      { timestamp: "1:00", salespersonEngagement: 8, prospectEngagement: 8, note: "Prospect showing strong interest in database sync" },
      { timestamp: "1:30", salespersonEngagement: 7, prospectEngagement: 4, note: "Objection raised: Onboarding/training downtime" },
      { timestamp: "2:00", salespersonEngagement: 9, prospectEngagement: 7, note: "Excellent objection handling by salesperson" },
      { timestamp: "2:30", salespersonEngagement: 8, prospectEngagement: 3, note: "Objection raised: Pricing objection ($75 vs $45)" },
      { timestamp: "3:00", salespersonEngagement: 9, prospectEngagement: 6, note: "Salesperson offers volume discount frame" },
      { timestamp: "3:30", salespersonEngagement: 9, prospectEngagement: 8, note: "Securing next step and scheduling operational review" },
      { timestamp: "4:00", salespersonEngagement: 8, prospectEngagement: 8, note: "Call wrapped up with high commitment level" }
    ],
    coachingCard: {
      strengths: [
        "**Empathy-first Discovery**: Validated the prospect's pain point immediately ('fragmented ticketing is chaotic') and connected product advantages directly back to their ticket resolution times.",
        "**Structured Objection Handling**: Used the 'Acknowledge, Isolate, Solve' framework flawlessly when David raised the onboarding downtime concern, keeping reassurance high.",
        "**Firm Close & Next Steps**: Secured a definitive next meeting time (Tuesday 10:00 AM) and aligned on attendees (Director of Ops) rather than letting the follow-up float."
      ],
      opportunities: [
        "**Preemptive Value Stacking**: Let the prospect name their legacy CRM price ($45) before establishing the total value justification. In future calls, frame CRM efficiency ROI *before* entering pricing talks cost-per-seat.",
        "**Bargaining Posture**: Sarah offered a volume discount too quickly ('I can discuss a discount with finance') without checking if David was fully bought-in on the premium value. Always ask 'If pricing fits, are you ready to move forward?' first.",
        "**Competitive Battlecards**: Missed the chance to ask who their legacy ticketing provider is, which would help highlight specific features where the old tool falls short."
      ],
      summary: "Sarah ran an excellent enterprise discovery and demonstration. She established high pain levels regarding ticket switching and handled the implementation timeline objection with confidence. To elevate her game, she should stand firm on pricing anchor points first and avoid offering discounts preemptively without securing a verbal commitment.",
      coachingScore: 88,
      talkRatioSales: 54,
      talkRatioProspect: 46,
      keyObjection: "Onboarding and Rep Training Downtime before key retail peak",
      objectionHandlingScore: 9
    }
  },
  {
    id: "demo-cybersec-demo",
    filename: "firewall_subscription_compliance.mp3",
    analyzedAt: "May 20, 2026",
    duration: "5:30",
    topic: "NextGen Firewall Subscription & Compliance",
    transcript: [
      {
        speaker: "Speaker A (Salesperson)",
        text: "Thanks for meeting on short notice, Karen. I know security operations are 24/7. Let's dive right into how our NextGen Firewall can help HealthGroup secure compliance.",
        timestamp: "0:00"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Yes, hi Alex. We've got a tight compliance audit in exactly six weeks. I need to know if your intrusion detection meets HIPAA section 4 regulations out-of-the-box.",
        timestamp: "0:18"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "Of course. Let me throw open the dashboard. Our intrusion detection is fully modular. It has custom deep-packet inspection, SSL decryption, zero-day threat analysis, sandbox sandboxing, API endpoint monitoring, and automated threat logs. We handle TLS 1.3 natively and match with over five thousand global compliance rules.",
        timestamp: "0:36"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Okay... that is a lot of tech. But I asked specifically about HIPAA section 4 database logging. Does your platform produce the reports my auditor requires?",
        timestamp: "1:05"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "Oh, yes. The reporting suite is state-of-the-art. We have standard PDF downloads, real-time Slack webhooks, email summaries, and active event logs that stream directly to your SIEM. It takes about 10 minutes to write a custom filter. Let me show you how to code a HIPAA section 4 script.",
        timestamp: "1:22"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Wait, we don't code. My security analysts don't have time to write scripts. They need click-to-generate HIPAA templates. Is there a pre-built toggle or do we have to engineer it ourselves?",
        timestamp: "1:48"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "Ah, yes, sorry, yes. We actually have pre-built templates! You don't have to code. There is a standard 'HIPAA Report' checkbox in our template library that outputs everything with one tap.",
        timestamp: "2:08"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Understood. That's better. Now, what does deployment look like? We have 14 hospitals. Installing routers or local agents at every branch inside six weeks is impossible.",
        timestamp: "2:25"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "Yes, our firmware updates can be pushed cloud-wide via centralized SD-WAN. It is remote-managed, so zero on-site staff are required at the branches. You can spin up all 14 locations in twelve minutes, as long as your DNS is pointing to our cloud endpoints.",
        timestamp: "2:42"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Okay, twelve minutes is impressive, but redirecting healthcare DNS has its own latency risks. What happens behavior-wise if the cloud gateway goes offline?",
        timestamp: "3:05"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "Our cloud nodes have a 99.999% SLA. And in the rare event of a gateway outage, the local firewall fails open or fails closed depending on your safety profile, continuing to route internal medical telemetry without dropping packet speed.",
        timestamp: "3:22"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "That fail-open capacity is critical. What is the licensing fee for 14 hospital endpoints?",
        timestamp: "3:44"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "It is $1,200 per hospital per month, billed annually. So that would be $16,800 monthly, totaling around $201,600 per year.",
        timestamp: "3:58"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Wow. That is significantly out of our budget for this quarter. We allocated $120,000 max. I don't think we can close this by the audit deadline at that price.",
        timestamp: "4:15"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "Well... security is an investment, Karen, and HIPAA penalties can easily exceed five hundred thousand. Our product guarantees you pass. But look, if budget is the issue, I can send you some whitepapers on cybersecurity cost-containment.",
        timestamp: "4:32"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Whitepapers won't help my budget matching. I'll need to discuss with our CFO, but honestly, we might have to look at alternative compliance solutions. Thanks for the presentation.",
        timestamp: "4:55"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "Okay. I'll email you the whitepapers anyway, and let me know if things change on your budget. Talk to you soon.",
        timestamp: "5:15"
      }
    ],
    sentimentTimeline: [
      { timestamp: "0:00", salespersonEngagement: 7, prospectEngagement: 5, note: "Alex over-enthusiastically starts talking firewall specs" },
      { timestamp: "0:45", salespersonEngagement: 9, prospectEngagement: 3, note: "Prospect gets lost in technical jargon" },
      { timestamp: "1:20", salespersonEngagement: 8, prospectEngagement: 4, note: "Alex tries to show HIPAA coding; prospect gets frustrated" },
      { timestamp: "2:00", salespersonEngagement: 7, prospectEngagement: 6, note: "Alex clarifies there are pre-built templates, easing friction" },
      { timestamp: "2:40", salespersonEngagement: 9, prospectEngagement: 7, note: "Excellent SD-WAN deployment description wins trust" },
      { timestamp: "3:20", salespersonEngagement: 8, prospectEngagement: 8, note: "Strong fail-open explanation addresses peak worry" },
      { timestamp: "4:00", salespersonEngagement: 6, prospectEngagement: 2, note: "Pricing objection hits: High hurdle of $201K vs $120K" },
      { timestamp: "4:40", salespersonEngagement: 5, prospectEngagement: 2, note: "Alex offers 'whitepapers' instead of validation or soft terms" },
      { timestamp: "5:20", salespersonEngagement: 4, prospectEngagement: 3, note: "Deflated finish; next step left uncommitted" }
    ],
    coachingCard: {
      strengths: [
        "**Technical Competence**: Demonstrated deep knowledge of SD-WAN, DNS handovers, HIPAA sections, and packet behavior under load.",
        "**Clear Fail-safe Explanations**: Handled the complex 'fail-open vs fail-closed' security concern perfectly, restoring peace of mind regarding hospital up-time.",
        "**Corrective Agility**: Pivoted quickly and admitted fault when the customer pushed back on custom coding, moving straight to template examples."
      ],
      opportunities: [
        "**Avoid Jargon-Dumping**: Alex bombarded Karen with a feature-dump ('DPI, zero-day threat analysis, TLS 1.3 SSL decryption') rather than answering her specific HIPAA logging question directly, causing early friction.",
        "**Active Listening / Tone Match**: Karen sounded rushed and stressed about a tight six-week audit. Alex should have adjusted his high-energy, cheerful tone to matched empathy and urgency.",
        "**Objection Defense & Value Anchoring**: When Karen named her $120k budget cap, Alex's response ('HIPAA fines are worse') sounded dismissive. He should have negotiated scope (e.g., protecting 8 critical targets first) or installment plans."
      ],
      summary: "Alex is highly knowledgeable, but he relies too much on lists of features and technical specs. When under budget pressure, he retreated into offering 'whitepapers' rather than solving the financial gap creatively. He needs to transition from a technical demonstrator to a strategic advisor.",
      coachingScore: 64,
      talkRatioSales: 68,
      talkRatioProspect: 32,
      keyObjection: "Budget limitation ($201K proposal vs $120K budget boundary)",
      objectionHandlingScore: 4
    }
  },
  {
    id: "demo-fintech-discovery",
    filename: "ap_automation_discovery.mp3",
    analyzedAt: "May 18, 2026",
    duration: "3:30",
    topic: "AP Automation & Invoice Discovery",
    transcript: [
      {
        speaker: "Speaker A (Salesperson)",
        text: "Hi Marcus, thank you for making time today. I know auditing and accounts payable can consume a lot of hours. I'd love to hear how your current workflow is set up.",
        timestamp: "0:00"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Thanks, Jordan. Yes, accounts payable is our biggest bottleneck. We process nearly one thousand invoices a month, and my team of two spends almost eighty percent of their week manually matching purchase orders to invoices.",
        timestamp: "0:15"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "Manual matching for one thousand invoices is highly tedious and leads to human error. If I may ask, how much time do you spend tracking down missing or misaligned purchase orders?",
        timestamp: "0:38"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Oh, hours. We get calls from hardware vendors complaining about late interest fees, and when we check, the invoice was sitting on someone's physical desk waiting for a signature. It's a logistical headache.",
        timestamp: "0:52"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "It sounds like physical approvals are creating bottlenecks, which lead to costly supplier penalties. Our AP Automation software has a 'three-way automated match' engine. It scans incoming digital invoices, matches them with purchase orders and receipts, and flags issues. If it matches, it pays it automatically. What would that do to your team's workload?",
        timestamp: "1:15"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "It would free up both of my accountants to do actual financial analysis and cost planning. That would be massive. How reliable is your OCR scanning, though? Some handwriting on invoices is terrible.",
        timestamp: "1:42"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "Our intelligent OCR utilizes deep learning and achieves 99.4% accuracy even on hand-written receipts or low-resolution PDFs. In the rare 0.6% case where an address or cost is fuzzy, it prompts a high-priority approval badge inside their dashboard rather than stopping production. Your team spends ten seconds verifying rather than ten minutes re-typing.",
        timestamp: "2:05"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "That sounds very logical. And what does integration with QuickBooks look like? We can't afford to run duplicate records.",
        timestamp: "2:30"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "We are a certified QuickBooks Premier Partner. Every paid invoice, expense ledger entry, and verified purchase order syncs automatically every hour. We do a dual-write sync so your records are always in absolute parity.",
        timestamp: "2:46"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Excellent. Let's do a follow-up session. Can we do a live demo with some of our actual supplier invoices next Thursday?",
        timestamp: "3:02"
      },
      {
        speaker: "Speaker A (Salesperson)",
        text: "I would love that, Marcus. I will send you a secure link where you can upload three test invoices. Next Thursday at 2:00 PM works perfectly. I'll send the details over immediately.",
        timestamp: "3:15"
      },
      {
        speaker: "Speaker B (Prospect)",
        text: "Perfect. Looking forward to it, Jordan. Have a great weekend.",
        timestamp: "3:25"
      }
    ],
    sentimentTimeline: [
      { timestamp: "0:00", salespersonEngagement: 8, prospectEngagement: 7, note: "Jordan opens with discovery state and sets a friendly, professional tone" },
      { timestamp: "0:30", salespersonEngagement: 8, prospectEngagement: 8, note: "Marcus shares detailed stats about invoice bottlenecks" },
      { timestamp: "1:10", salespersonEngagement: 9, prospectEngagement: 9, note: "Jordan maps automation software directly to the signature delays" },
      { timestamp: "1:50", salespersonEngagement: 9, prospectEngagement: 8, note: "Marcus expresses worry over bad handwriting; Jordan handles with precise stats" },
      { timestamp: "2:30", salespersonEngagement: 8, prospectEngagement: 9, note: "Marcus asks about QuickBooks; Jordan provides strong partner validation" },
      { timestamp: "3:10", salespersonEngagement: 9, prospectEngagement: 9, note: "Marcus initiates request for demonstration; Jordan secures next steps smoothly" }
    ],
    coachingCard: {
      strengths: [
        "**Masterful Active Listening**: Let the prospect speak extensively early in the call, uncovering deep details about physical layouts, vendors, and late fee consequences.",
        "**Precise Metric Handling**: Addresses OCR worries with objective, specific performance numbers (99.4% accuracy, 0.6% fallbacks) which build high technical authority.",
        "**Customer-Led Closing**: Conducted discovery so effectively that the customer asked for the follow-up demo themselves, which indicates a highly qualified opportunity."
      ],
      opportunities: [
        "**Explore Internal Teams**: Jordan didn't ask who else plays a role in invoice approvals, such as department heads or purchasing managers who might oppose automatic matching.",
        "**Pricing Discussion Positioning**: Missed the chance to establish general pricing brackets during discovery, which is useful to screen budget limits before demo prep.",
        "**Competitor Discovery**: Could have asked if Marcus is looking at any other matching automation software to preemptively position unique selling points."
      ],
      summary: "An exceptional discovery call. Jordan kept quiet, asked open-ended questions, and let Marcus outline his problems. By matching these problems with exact SaaS features, Jordan guided the prospect to request the demo themselves. To improve, Jordan should introduce standard pricing bands and map key buyers earlier.",
      coachingScore: 94,
      talkRatioSales: 42,
      talkRatioProspect: 58,
      keyObjection: "Unreliable supplier invoice OCR accuracy and handwriting reading",
      objectionHandlingScore: 10
    }
  }
];
