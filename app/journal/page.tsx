import { Journal } from "@/components/Journal";
import { RequireAuth } from "@/components/RequireAuth";

export default function JournalPage() {
  return (
    <RequireAuth>
      <Journal />
    </RequireAuth>
  );
}
