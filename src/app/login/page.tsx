import { Registration } from "@/modules/reference/Registration";
import { accountDestination } from "@/modules/account/destination";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  return (
    <Registration
      mode="login"
      returnTo={accountDestination((await searchParams).next)}
    />
  );
}
