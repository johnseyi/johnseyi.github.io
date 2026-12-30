import type { DiagramId } from "./types";

export type Decision = {
  title: string;
  project: string;
  body: string;
  tradeOff: string;
  diagram: DiagramId;
};

export const decisions: Decision[] = [
  {
    title: "A retry is never a second sale",
    project: "Okelcor Partner",
    body: "The phone gives each sale an ID before it is sent. If the connection drops and the app tries again, the server sees the same ID and keeps one record.",
    tradeOff: "Head office sees the sale only when the phone reconnects.",
    diagram: "sync",
  },
  {
    title: "Business rules live in one place",
    project: "Okelcor GmbH",
    body: "Prices, VAT and export documents are worked out by one API. Each application asks it for the answer, so no two of them can disagree.",
    tradeOff: "The API has to be tested and changed with more care than any single app.",
    diagram: "shared-api",
  },
  {
    title: "Slow services don't hold up the counter",
    project: "Cinema platform in development",
    body: "The sale is saved first. Tax invoices and Mobile Money confirmations follow through a queue that retries when the other side is slow or down.",
    tradeOff: "An invoice can arrive after the ticket, so staff need to see what is still pending.",
    diagram: "queue",
  },
];

export const practices = [
  {
    title: "Failing gracefully",
    body: "WellaPath starts from its last saved configuration when it can't reach a server. An error screen is the last resort.",
  },
  {
    title: "Protecting sensitive data",
    body: "Permissions are enforced by the server. On shared phones, stored data is kept separate for each person.",
  },
  {
    title: "Catching regressions",
    body: "Tests run on every change. The most attention goes to payments, permissions and sync, where a mistake costs the most.",
  },
];
