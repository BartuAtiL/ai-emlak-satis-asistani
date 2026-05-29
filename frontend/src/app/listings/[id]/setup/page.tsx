import { SetupWizard } from "@/components/SetupWizard";

export default async function SetupPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold">AI asistan kurulumu</h1>
      <div className="mt-8">
        <SetupWizard listingId={id} />
      </div>
    </div>
  );
}
