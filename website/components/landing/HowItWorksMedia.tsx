import Image from "next/image";

// Original screenshots supplied for the How It Works section only.
// Keep the full screenshots visible; the hero's PhoneMocks are unchanged.
const ASSET = "/how-it-works/";

function PhoneScreenshot({ file, width, height, alt }: {
  file: string;
  width: number;
  height: number;
  alt: string;
}) {
  return (
    <div className="flex h-[400px] w-full items-center justify-center">
      <div className="relative w-full max-w-[184px] overflow-hidden rounded-[1.45rem] border-[5px] border-[#17251e] bg-[#17251e] shadow-xl ring-1 ring-white/20">
        <Image src={ASSET + file} width={width} height={height} alt={alt} unoptimized className="block h-auto w-full rounded-[1.1rem]" />
      </div>
    </div>
  );
}

export function QRStand() {
  return (
    <div className="flex h-[400px] w-full items-center justify-center">
      <Image src={ASSET + "qr-table-stand.webp"} width={359} height={424}
        alt="Illustrative Dongy Scan to Pay QR code on a restaurant tabletop stand"
        unoptimized className="h-auto w-full max-w-[260px] rounded-xl object-contain shadow-xl" />
    </div>
  );
}

export function BillScreenshot() {
  return <PhoneScreenshot file="view-bill.webp" width={709} height={1462} alt="Dongy demo: live bill for table 5 before selecting items" />;
}

export function SelectionScreenshot() {
  return <PhoneScreenshot file="select-items.webp" width={712} height={1465} alt="Dongy demo: selected salad and one glass of wine, ready to continue to tip" />;
}

export function PaymentScreenshot() {
  return <PhoneScreenshot file="pay-directly.webp" width={687} height={1459} alt="Dongy demo: payment method selection and total to pay" />;
}
