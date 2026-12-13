export function HeroVideo() {
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div className="absolute -inset-4 rounded-[28px] bg-[radial-gradient(closest-side,rgba(212,175,106,0.30),transparent)] blur-2xl" />
      <div className="relative overflow-hidden rounded-[24px] border border-[#d4af6a]/40 shadow-[0_0_60px_rgba(212,175,106,0.25)] bg-black aspect-[4/3]">
        <video
          src="/hero-promo.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}

export default HeroVideo;
