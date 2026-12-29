import { EmailSignIn } from "@/modules/account/EmailSignIn";
import { accountDestination } from "@/modules/account/destination";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  return (
    <EmailSignIn returnTo={accountDestination((await searchParams).next)} />
  );
}
