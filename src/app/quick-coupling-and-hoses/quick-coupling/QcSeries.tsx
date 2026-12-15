"use client";

// Quick couplings model list: the sections under the table.

import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CompareArrowsOutlinedIcon from "@mui/icons-material/CompareArrowsOutlined";
import { SeriesSections } from "@/src/app/fittings-tubing/_kit/TypePage";

const LIST = "/quick-coupling-and-hoses/quick-coupling";

export default function QcSeries() {
  return (
    <SeriesSections
      about={{
        kicker: "Reading the part number",
        title: "Series, body, thread and type",
        paragraphs: [
          "Each part number is built from four codes: the series (for example ISOA or ISO16028), the body code (YAA, YBA, YCA, YDA or YEA, all carbon steel), the thread (02G is 1/4\" BSPP, 04N is 1/2\" NPT, and so on up to 08 for 1\") and the type: SF for a socket, PF for a plug, SPF for a matched set.",
          "So ISOA-YAA-04G-SF is an ISO-A socket with a carbon steel body and a 1/2\" BSPP thread. Filter the list by series, connection and type, then open a part number for its page and a quote.",
        ],
        aside: { title: "Codes", rows: [["SF", "Socket"], ["PF", "Plug"], ["SPF", "Set (socket + plug)"], ["G", "BSPP"], ["N", "NPT"], ["02 – 08", "1/4\" – 1\""]] },
      }}
      which={{
        title: "Which coupling for which job",
        rows: [
          { job: "Match an existing half", pick: "Same series", href: LIST, why: "Halves from different series do not connect." },
          { job: "Single socket or plug", pick: "ISO-A, ISO 16028, screw type", href: LIST, why: "Sold as single halves." },
          { job: "Complete pair", pick: "ISO 7241A, ISO 7241B, ISO 5675", href: LIST, why: "Supplied as a matched set." },
        ],
      }}
      faq={[
        { q: "Will any socket fit any plug?", a: "No. A socket and plug connect only within the same series. Match the series of the half already on your equipment.", icon: LinkOutlinedIcon },
        { q: "Are they sold in pairs?", a: "ISO 7241A, ISO 7241B and ISO 5675 come as a matched set (SPF). ISO-A, ISO 16028 and screw type are sold as a socket (SF) or a plug (PF).", icon: Inventory2OutlinedIcon },
        { q: "Which threads are available?", a: "BSPP (G) and NPT (N) in 1/4\", 3/8\", 1/2\", 3/4\" and 1\" for every series.", icon: CompareArrowsOutlinedIcon },
      ]}
      guides={[
        { label: "Quick couplings overview", href: "/quick-coupling-and-hoses" },
        { label: "Tubings & fittings", href: "/fittings-tubing" },
        { label: "Panam Valves website", href: "https://www.panamvalve.com/" },
      ]}
      cta={{ title: "Need quick couplings quoted?", text: "Send the part numbers and quantities, or the series, thread and size, and our UK team will come back with price and lead time." }}
    />
  );
}
