import SupportPage, { supportMetadata } from "./SupportPage";

export const metadata = supportMetadata("en");

// This is the page App Store Connect's Support URL points at — keep the
// /support path stable.
export default function Support() {
  return <SupportPage locale="en" />;
}
