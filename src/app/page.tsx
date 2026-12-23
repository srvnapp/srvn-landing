import HomePage, { homeMetadata } from "./HomePage";

export const metadata = homeMetadata("en");

export default function Home() {
  return <HomePage locale="en" />;
}
