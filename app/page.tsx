import Link from "next/link";



export default function Home() {
  return (
   <div className="bg-black bg-cover bg-center">
    <main className="flex flex-col justify-center text-center max-w-5xl mx-auto h-dvh">
      <div>
        <h1>Rosses computer <br /> Repaair Shop</h1>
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
