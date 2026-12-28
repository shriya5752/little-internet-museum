import { Museum } from "./museum";
import { CuratorialStatement } from "./museum-chrome";

export default function Home() {
  return <Museum statement={<CuratorialStatement />} />;
}
