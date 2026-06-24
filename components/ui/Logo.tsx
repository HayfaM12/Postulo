/* eslint-disable @next/next/no-img-element */
/** Logo officiel Educa — Higher Education Group. Sur fond foncé, pastille blanche. */
export function Logo({ height=40, variant="brand" }:{ height?:number; variant?:"brand"|"sidebar" }) {
  const img = <img src="/educa-logo.png" alt="EDUCA — Higher Education Group" style={{ height, width:"auto", display:"block" }} />;
  if (variant === "sidebar") return <span className="inline-flex items-center bg-white rounded-xl px-2.5 py-1.5 shadow-sm">{img}</span>;
  return img;
}
