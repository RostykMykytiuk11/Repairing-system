import Link from "next/link";



export default function Home() {
  return (
   <div className="bg-amber-700 bg-cover bg-center">
    <main className="flex flex-col justify-center text-center max-w-5xl mx-auto h-dvh">
      <div className="flex flex-col gap-6 p-12 rounded-xl bg-black/90 w-4/5 sm:max-w-96 mx-auto
       text-white sm:text-2xl">
        <h1 className="text-4xl font-bold">Rosses computer <br /> Repaair Shop</h1>
        <address>
          555 Gateaway Lane <br />
          Kansas City Mo 64111

        </address>
        <p>Open Daily from 9:00 AM to 6:00 PM</p>
        <Link href="tel:555-555-5555" className="hover:underline">555-555-5555</Link>
      </div>
    </main>
   </div>
  );
}
