import { Wifi } from 'lucide-react';

export default function VerificationLoading() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#090B0A] px-4 text-ivory">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span className="nfc-ripple absolute inset-0 rounded-full border-2 border-bronze/75" />
        <span className="nfc-ripple-delay-1 absolute inset-0 rounded-full border-2 border-sage/60" />
        <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-bronze/20 text-bronze ring-1 ring-bronze/50">
          <Wifi className="h-6 w-6 rotate-90" />
        </div>
      </div>
      <p className="font-editorial mt-6 text-lg font-bold tracking-tight text-white">
        Verifying NFC record…
      </p>
      <p className="mt-1 font-mono text-xs text-ivory/55">
        Checking product database
      </p>
    </main>
  );
}
