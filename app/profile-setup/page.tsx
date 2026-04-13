import { ProfileSetupForm } from "@/components/ProfileSetupForm";
import { RequireAuth } from "@/components/RequireAuth";

export default function ProfileSetupPage() {
  return (
    <RequireAuth>
      <ProfileSetupForm />
    </RequireAuth>
  );
}
