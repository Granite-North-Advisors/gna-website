// Guide FAQ: "How to answer a security questionnaire when you don't have a SOC 2 report yet".
// The visible FAQ and the FAQPage structured data both read this list, so they stay identical.
// Wording follows the Dec 18, 2026 refreshed brief (Brief #1), FAQ section.
export const guideQuestionnaireFaqs = [
  {
    q: "Can we answer a security questionnaire if we don't have a SOC 2 report?",
    a: 'Yes. A questionnaire is a set of questions about what you do today. A SOC 2 report is an audit by an independent CPA firm. You can complete the form without that report if every answer is honest, gaps are stated plainly, and you can show evidence for what you claim.',
  },
  {
    q: "What should we send if we don't have a SOC 2 report?",
    a: "Send the completed questionnaire in the buyer's format, plus a short packet: an overview of your security approach, a simple picture of how data moves, a list of outside services that handle the data, dated proof of the controls that are in place, and an attestation letter signed by your own officer. Share only what you can stand behind. This packet is not a SOC 2 report.",
  },
  {
    q: 'Will enterprise buyers accept a questionnaire and packet instead of a SOC 2 report?',
    a: 'It depends on the buyer and the deal. Some will move an early pilot forward when you show a clear, documented, honest posture with evidence. Some will still require a SOC 2 report. Ask their security reviewer what they will accept, and for which stage of the deal.',
  },
  {
    q: "What if a question asks for something we don't do?",
    a: 'Say so. Write "no," "not yet," or "partial," describe the gap in plain words, and if you include a fix, give a date you can actually meet. Don\'t invent a yes, and don\'t describe a planned control as already in place. You review every answer before anything goes to the buyer.',
  },
  {
    q: 'Is a signed attestation letter the same as a SOC 2 report?',
    a: 'No. An attestation letter in this packet is a statement your own officer signs about your systems and practices as of a date. A SOC 2 report is written by an independent CPA firm after an examination. One is not a substitute for the other. Granite North Advisors does not attest to your controls.',
  },
  {
    q: 'Should we buy a full compliance platform before we answer this questionnaire?',
    a: "Not necessarily. Those platforms are built around earning an audit, which is the right goal once you are ready for one. If one deal is waiting on a questionnaire this week and you don't have a report yet, you can still answer honestly and send a packet. A platform does not create a SOC 2 report by itself, and this guide is not a recommendation to buy or skip one.",
  },
];
