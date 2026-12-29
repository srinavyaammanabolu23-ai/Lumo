import { Registration } from "@/modules/reference/Registration";
import { accountDestination } from "@/modules/account/destination";
export default async function Register({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  return (
    <Registration returnTo={accountDestination((await searchParams).next)} />
  );
}
