/**
 * Facts only the founders can give (SEO plan tasks 15, 16 and 21). Each is
 * null until it is confirmed, and nothing about it shows on the site while it
 * is null. Fill one in and its answer or structured data appears by itself.
 * This repository is public: put in only what may be published.
 */
export type CompanyFacts = {
  /** Registered company name, e.g. "Example Services Inc." */
  registeredName: string | null;
  /** Registered office, on one line. */
  address: string | null;
  /** Year founded, e.g. "2025". */
  foundingYear: string | null;
  /** From signed agreement to first day, e.g. "two to three weeks". */
  eorStartTime: string | null;
  /** From agreed brief to shortlist, e.g. "one to two weeks". */
  matchingTime: string | null;
};

export const companyFacts: CompanyFacts = {
  registeredName: null,
  address: null,
  foundingYear: null,
  eorStartTime: null,
  matchingTime: null,
};
