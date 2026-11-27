import { agents } from "./agents";

const workflowExamples = {
  "customer-support": {
    tab: "Customer support",
    headline: "Give customers a clear next step.",
    description: "Sort incoming questions, draft replies from approved information, and send unusual cases to the right teammate.",
    trigger: "A customer asks about a return",
    action: "Check the approved return policy",
    result: "Draft a reply for the support team",
  },
  "sales-assistant": {
    tab: "Sales",
    headline: "Follow up while the context is fresh.",
    description: "Turn call notes and prospect details into follow-up drafts your sales team can review and send.",
    trigger: "A discovery call ends",
    action: "Summarize priorities and next steps",
    result: "Prepare a follow-up for review",
  },
  "research-agent": {
    tab: "Research",
    headline: "Turn source material into a brief.",
    description: "Pull useful information from a set of documents, organize the findings, and flag questions that need a closer look.",
    trigger: "A new research brief comes in",
    action: "Review the supplied sources",
    result: "Prepare a findings summary",
  },
  "workflow-agent": {
    tab: "Operations",
    headline: "Keep handoffs moving.",
    description: "Gather the details for a repeatable business process, then route the work to the person who needs to approve it.",
    trigger: "A new request arrives",
    action: "Validate the required details",
    result: "Send the request to its approver",
  },
} as const;

export const workflowAgents = agents.flatMap((agent) => {
  const workflow = workflowExamples[agent.slug as keyof typeof workflowExamples];
  return workflow ? [{ ...agent, ...workflow }] : [];
});

export type WorkflowAgent = (typeof workflowAgents)[number];
