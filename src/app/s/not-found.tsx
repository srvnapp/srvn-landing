import { InvalidSharePage } from "./SharePage";
import { getShareLocale } from "./locale";

export default async function InvalidSharingLink() {
  return <InvalidSharePage locale={await getShareLocale()} />;
}
