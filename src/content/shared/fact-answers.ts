import type { CompanyFacts } from "@/config/company";
import { pricing } from "@/config/pricing";

type Faq = { question: string; answer: string };
type EorFee = { amount: number; verified: boolean };

const COST =
  "The cost depends on the country, the salary and local requirements. We send a written breakdown for your situation.";

/** The fee stays off the site until `verified` is true in config/pricing.ts. */
export function eorCostAnswer(fee: EorFee = pricing.eorFee): string {
  if (!fee.verified) return COST;
  return `Our fee is US$${fee.amount} for each employee, each month. Salary and local employment costs come on top. ${COST}`;
}

/** "How soon can someone start?", once the founders confirm a usual time. */
export function eorStartFaq({ eorStartTime }: Pick<CompanyFacts, "eorStartTime">): Faq[] {
  if (!eorStartTime) return [];
  return [
    {
      question: "How soon can someone start?",
      answer: `Usually ${eorStartTime} from the signed agreement to the first day. It depends on the country and on how quickly the documents arrive.`,
    },
  ];
}

const MATCHING =
  "It depends on the role and how specialised it is. We give you an expected timeline when we agree the brief, and keep you updated as candidates come through.";

/** The approved answer, led by a usual time once there is one. */
export function matchingAnswer({ matchingTime }: Pick<CompanyFacts, "matchingTime">): string {
  return matchingTime
    ? `Usually ${matchingTime} from an agreed brief to a shortlist. ${MATCHING}`
    : MATCHING;
}
