import { gradient, initials } from "@/lib/utils";
import { PHOTOS } from "@/lib/photos";

export function Avatar({ name, size=38 }: { name: string; size?: number }) {
  const photo = PHOTOS[name];
  const radius = size*0.29;
  if (photo) return <img src={photo} alt={name} className="object-cover shrink-0" style={{ width:size, height:size, borderRadius:radius }}/>;
  return (
    <div className="flex items-center justify-center font-display font-bold text-white shrink-0"
         style={{ width:size, height:size, borderRadius:radius, fontSize:size*0.37, background:gradient(name) }}>
      {initials(name)}
    </div>
  );
}
export function UniLogo({ name, short, size=60 }: { name: string; short: string; size?: number }) {
  return (
    <div className="rounded-[14px] flex items-center justify-center font-display font-extrabold text-white shrink-0"
         style={{ width:size, height:size, fontSize:size*0.33, background:gradient(name) }}>
      {short}
    </div>
  );
}
