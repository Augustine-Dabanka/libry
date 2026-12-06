import BrandMark from "@/components/BrandMark";
import { Skeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <main className="lybry-route-loading" aria-busy="true" aria-label="Loading LYBRY">
      <div className="lybry-route-loading__brand"><BrandMark size={42} /></div>
      <div className="lybry-route-loading__hero" aria-hidden="true">
        <div className="lybry-route-loading__copy">
          <Skeleton w="112px" h={9} r={8} />
          <Skeleton w="min(92%, 470px)" h={52} r={8} />
          <Skeleton w="min(76%, 390px)" h={52} r={8} />
          <Skeleton w="min(88%, 430px)" h={13} r={8} />
          <Skeleton w="min(70%, 340px)" h={13} r={8} />
          <Skeleton w="150px" h={48} r={4} style={{ marginTop: 12 }} />
        </div>
        <div className="lybry-route-loading__art"><Skeleton w="100%" h="100%" r={4} /></div>
      </div>
      <div className="lybry-route-loading__shelves" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <div className="lybry-route-loading__card" key={index}>
            <Skeleton w="100%" h={0} r={8} style={{ aspectRatio: "2 / 3", height: "auto" }} />
            <Skeleton w="86%" h={11} r={6} />
            <Skeleton w="58%" h={9} r={6} />
          </div>
        ))}
      </div>
    </main>
  );
}
