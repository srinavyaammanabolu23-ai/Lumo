import { Onboarding } from "@/modules/marketing/Onboarding";
import { AccountGate } from "@/modules/account/AccountGate";
import { accountDestination } from "@/modules/account/destination";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const destination = accountDestination((await searchParams).next);
  return (
    <AccountGate setup returnTo={destination}>
      <Onboarding returnTo={destination} />
    </AccountGate>
  );
}
