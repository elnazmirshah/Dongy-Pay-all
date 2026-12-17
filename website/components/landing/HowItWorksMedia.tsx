import Image from "next/image";

const ASSET = "/how-it-works/";

// Show the original screenshots in their entirety, without cropping or edits.
export function PhoneScreenshot({ file, width, height, alt, hero = false }: {
  file: string; width: number; height: number; alt: string; hero?: boolean;
}) {
  return (
    <div className={hero ? "mx-auto w-full max-w-[190px] sm:max-w-[225px] lg:max-w-[252px]" : "mx-auto w-full max-w-[208px] sm:max-w-[218px] xl:max-w-[220px]"}>
      <div className="relative overflow-hidden rounded-[1.55rem] border-[5px] border-[#192c25] bg-[#192c25] shadow-lg ring-1 ring-black/10">
        <Image src={ASSET + file} width={width} height={height} alt={alt} unoptimized priority={hero} className="block h-auto w-full rounded-[1.15rem]" />
      </div>
    </div>
  );
}
export function QRStand() {
  return <div className="flex w-full items-center justify-center"><Image src={ASSET+"qr-table-stand.webp"} width={359} height={424} alt="Illustrative Dongy Scan to Pay QR code on a restaurant tabletop stand" unoptimized className="h-auto w-full max-w-[260px] rounded-xl object-contain shadow-md"/></div>;
}
export function BillScreenshot() { return <PhoneScreenshot file="view-bill.webp" width={709} height={1462} alt="Dongy demo: live bill for table 5 before selecting items"/>; }
export function SelectionScreenshot() { return <PhoneScreenshot file="select-items.webp" width={712} height={1465} alt="Dongy demo: selected salad and one glass of wine, ready to continue to tip"/>; }
export function PaymentScreenshot() { return <PhoneScreenshot file="pay-directly.webp" width={687} height={1459} alt="Dongy demo: payment method selection and total to pay"/>; }
