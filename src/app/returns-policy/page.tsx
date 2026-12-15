"use client";

// Redesigned 15 Dec 2026 on the shared policy template (Common/PolicyPage):
// same text as before, with a table of contents.

import EventBusyIcon from "@mui/icons-material/EventBusy";
import BlockIcon from "@mui/icons-material/Block";
import BuildCircleIcon from "@mui/icons-material/BuildCircle";
import AssignmentReturnIcon from "@mui/icons-material/AssignmentReturn";
import PolicyPage from "@/src/app/Common/PolicyPage/PolicyPage";
import SEOButtons from "../about/SEOButtons";

const returnPoints = [
  {
    icon: EventBusyIcon,
    title: "30-Day Return Window",
    content: "Items may be returned within 30 days of delivery for a refund or exchange, provided they're unused and in original packaging.",
  },
  {
    icon: BlockIcon,
    title: "Non-Returnable Items",
    content: "Perishable, personalised, or made-to-order items are excluded from returns unless faulty or damaged.",
  },
  {
    icon: BuildCircleIcon,
    title: "Faulty or Damaged Goods",
    content: "Report faulty or damaged items within 48 hours of delivery. We'll arrange a replacement or full refund at no cost to you.",
  },
  {
    icon: AssignmentReturnIcon,
    title: "How to Start a Return",
    content: "Email us with your order number and reason for return. We'll issue return instructions within 1 working day.",
  },
];

const ReturnsPolicyPage = () => {
  return (
    <>
      <PolicyPage
        kicker="Customer Service"
        title="Returns Policy"
        intro="We want you to be happy with your order. If something isn't right, here's how returns work."
        current="/returns-policy"
        sections={returnPoints}
        cta={{ title: "Need To Start A Return?", text: "Email us with your order number and reason for return.", href: "mailto:sales@valvenok.com", label: "Email us" }}
      />
      <SEOButtons />
    </>
  );
};

export default ReturnsPolicyPage;
