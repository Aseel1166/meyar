export const analysis = {
  fileName: "commercial-agreement.pdf",
  clausesReviewed: 39,
  score: 84,
  counts: { compliant: 27, medium: 8, high: 4 },
  distribution: [
    { key: "Compliant", level: "good", count: 27, pct: 69 },
    { key: "Medium Risk", level: "warn", count: 8, pct: 21 },
    { key: "High Risk", level: "bad", count: 4, pct: 10 },
  ],
  topRisks: [
    {
      level: "bad",
      label: "High Risk",
      title: "Unilateral Termination Clause (§12.3)",
      ref: "Saudi Commercial Court Law, Art. 27",
      desc: "Allows the counterparty to terminate without notice or cause, conflicting with the duty of good faith required under Saudi commercial practice.",
    },
    {
      level: "bad",
      label: "High Risk",
      title: "Unlimited Liability Exposure (§9.1)",
      ref: "Companies Law, Art. 211",
      desc: "Caps are absent for indirect damages, exposing the company to disproportionate financial risk beyond the contract value.",
    },
    {
      level: "warn",
      label: "Medium Risk",
      title: "Foreign Jurisdiction Dispute Resolution (§18)",
      ref: "Saudi Arbitration Law (Royal Decree M/34)",
      desc: "Disputes are routed to a foreign court; enforceability of judgments in KSA is uncertain without an arbitration fallback.",
    },
    {
      level: "warn",
      label: "Medium Risk",
      title: "Data Transfer Outside KSA (§7.4)",
      ref: "PDPL, Art. 29",
      desc: "Cross-border personal data transfer lacks adequacy assessment and data subject safeguards.",
    },
  ],
  impact: [
    {
      kind: "legal",
      icon: "scales",
      title: "Legal",
      points: [
        "Potential unenforceability of §12.3 in Saudi courts",
        "Regulatory exposure under PDPL for unsafeguarded data export",
        "Risk of arbitration award refusal of recognition",
      ],
    },
    {
      kind: "financial",
      icon: "money",
      title: "Financial",
      points: [
        "Uncapped liability could exceed contract value by 6–10×",
        "PDPL fines up to SAR 5,000,000 per violation",
        "Estimated cure cost if disputed: SAR 320K–1.2M",
      ],
    },
    {
      kind: "operational",
      icon: "gear",
      title: "Operational",
      points: [
        "Sudden termination risk disrupts delivery timelines",
        "Data localization rework required (~6 weeks)",
        "Vendor onboarding pause until clauses renegotiated",
      ],
    },
  ],

clauses: [
  {
    title: "Definitions & Interpretation",
    ref: "Companies Law 1442",
    level: "compliant",
  },
  {
    title: "Scope of Services",
    ref: "Commercial Transactions",
    level: "compliant",
  },
  {
    title: "Payment Terms & Late Fees",
    ref: "Commercial Courts 1442",
    level: "medium",
    recommendation: {
      clause: "§5.2",
      original:
        "Late payments shall incur penalties at any rate determined by the Supplier.",
      recommended:
        "Late payment penalties shall be clearly defined, reasonable, and consistent with applicable Saudi commercial practice.",
      why:
        "Makes the penalty predictable and reduces dispute risk.",
    },
  },
  {
    title: "Data Processing & Transfer",
    ref: "PDPL Art. 29",
    level: "high",
    recommendation: {
      clause: "§7.4",
      original:
        "Personal data may be transferred outside Saudi Arabia without additional safeguards.",
      recommended:
        "Personal data shall not be transferred outside Saudi Arabia unless permitted under PDPL and supported by required safeguards.",
      why:
        "Adds PDPL protection and reduces regulatory exposure.",
    },
  },
  {
    title: "Confidentiality",
    ref: "Trade Secrets",
    level: "compliant",
  },
  {
    title: "Limitation of Liability",
    ref: "Civil Transactions Law",
    level: "medium",
    recommendation: {
      clause: "§9.1",
      original:
        "Either party may claim unlimited direct and indirect damages.",
      recommended:
        "Liability shall be capped at fees paid in the previous twelve months, except for fraud, willful misconduct, and confidentiality breaches.",
      why:
        "Balances risk and prevents disproportionate financial exposure.",
    },
  },
  {
    title: "Governing Law & Jurisdiction",
    ref: "Commercial Courts 1442",
    level: "high",
    recommendation: {
      clause: "§18",
      original:
        "Any dispute shall be resolved exclusively before foreign courts.",
      recommended:
        "Disputes shall be resolved by arbitration seated in Riyadh under SCCA Rules, with Saudi law governing the agreement.",
      why:
        "Improves enforceability in Saudi Arabia and reduces jurisdiction uncertainty.",
    },
  },
  {
    title: "Termination",
    ref: "Companies Law",
    level: "compliant",
  },
  {
    title: "Force Majeure",
    ref: "Civil Transactions",
    level: "compliant",
  },
  {
    title: "Penalty Clause",
    ref: "Commercial Courts",
    level: "high",
    recommendation: {
      clause: "§12.3",
      original:
        "Either Party may terminate this Agreement at any time and for any reason, without prior notice.",
      recommended:
        "Either Party may terminate this Agreement upon thirty (30) days' prior written notice, provided termination is made in good faith.",
      why:
        "Adds notice and good-faith language to reduce enforceability risk.",
    },
  },
  {
    title: "Notices",
    ref: "E-Commerce Law",
    level: "compliant",
  },
],


  negotiation: `Dear [Counterparty],

Thank you for sharing the draft agreement. Following a compliance review against applicable Saudi regulations, we would like to propose the following adjustments before execution:

1. §12.3 (Termination): We propose a mutual 30-day written notice period with preservation of accrued rights, consistent with Saudi commercial practice.
2. §9.1 (Liability): We request an aggregate liability cap equal to fees paid in the preceding 12 months, with standard carve-outs.
3. §18 (Dispute Resolution): We propose arbitration seated in Riyadh under the Saudi Center for Commercial Arbitration (SCCA) Rules.
4. §7.4 (Data Transfer): Personal data processing to remain within KSA, or subject to a PDPL-compliant transfer mechanism.

These adjustments are intended to ensure enforceability under Saudi law and a balanced allocation of risk for both parties. We are happy to schedule a call this week to align on final language.

Kind regards,
[Your Name]`,
};
