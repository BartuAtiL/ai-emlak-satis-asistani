import { ListingForm } from "@/components/ListingForm";

export default function NewListingPage() {
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold">Yeni ilan</h1>
      <p className="mt-2 text-slate-600">
        İlan linkini ve temel bilgileri girin. Ardından AI asistanınızı eğiteceğiz.
      </p>
      <div className="mt-8">
        <ListingForm />
      </div>
    </div>
  );
}
