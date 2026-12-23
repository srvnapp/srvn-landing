import HomePage, { homeMetadata } from "../HomePage";

export const metadata = homeMetadata("fr");

export default function HomeFr() {
  return <HomePage locale="fr" />;
}
