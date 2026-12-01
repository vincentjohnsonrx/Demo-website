import { useState } from "react";
import { ShieldCheck } from "lucide-react";

export default function TrustBar() {
  const [imgFailed, setImgFailed] = useState(true);

  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {imgFailed ? (
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
            PCN
          </span>
        ) : (
          <img
            src="/pcn-logo.png"
            alt="Pharmacy Council of Nigeria"
            onError={() => setImgFailed(true)}
            className="h-10 w-auto object-contain"
          />
        )}
        <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
        <p className="text-center text-xs font-medium text-slate-600 sm:text-sm">
          Licensed by Pharmacy Council of Nigeria (PCN)
        </p>
      </div>
    </div>
  );
}