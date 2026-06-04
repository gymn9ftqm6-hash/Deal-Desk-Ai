export const AI_DISCLAIMER =
  "This output is a draft for administrative assistance only. It is not legal advice and must be reviewed by the Realtor, managing broker, and/or lawyer before use.";

export function buildExtractPrompt(documentText: string) {
  return `
Extract BC real estate transaction information from the document text below and return structured JSON only.

Required fields:
- buyer names
- seller names
- property address
- purchase price
- deposit
- included items
- excluded items
- subject clauses
- dates/deadlines
- tenancy details
- GST notes
- strata notes
- financing/inspection/insurance/title review subjects
- lawyer/conveyancer details if present

Document text:
${documentText}
`.trim();
}

export function buildReviewPrompt(dealData: string, documentText: string) {
  return `
Review the following BC real estate transaction materials and produce a list of potential issues.
Do not state the contract is approved or legally correct. Use cautious language like potential issue, review recommended, missing information, and confirm before use.

Deal data:
${dealData}

Document text:
${documentText}
`.trim();
}
