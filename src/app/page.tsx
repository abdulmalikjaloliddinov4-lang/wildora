import { RootRedirect } from "./RootRedirect";

/** "/" picks the visitor's language (saved choice → browser language → English). */
export default function Page() {
  return <RootRedirect />;
}
