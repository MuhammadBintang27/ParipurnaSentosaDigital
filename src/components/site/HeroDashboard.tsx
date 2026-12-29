import Image from "next/image";

/*
 * Peragaan produk di hero: laptop (PointMedic SIMRS) diapit dua ponsel (triase IGD
 * dan antrean Coreclinic). Layarnya tangkapan aplikasi asli dengan data contoh, garis
 * dan sudutnya dihaluskan. Di layar kecil cukup laptop dan satu ponsel.
 */
function Phone({ className, src }: { className: string; src: string }) {
  return (
    <div className={`absolute w-[10rem] rounded-[2rem] sm:w-[13.5rem] sm:rounded-[2.4rem] bg-slate-950 p-2 shadow-2xl shadow-primary-950/50 ${className}`}>
      <Image src={src} alt="" width={600} height={1298} sizes="200px" className="h-auto w-full rounded-[1.6rem] sm:rounded-[2rem]" />
    </div>
  );
}

export default function HeroDashboard() {
  return (
    <div aria-hidden="true" className="relative h-[17.5rem] sm:h-[19rem] md:h-[22rem] lg:h-[28rem] xl:h-[31rem]">
      <div className="absolute left-1/2 top-0 h-[32rem] w-[28rem] origin-top -translate-x-1/2 scale-[.76] sm:w-[68rem] sm:scale-[.58] md:scale-[.68] lg:scale-90 xl:scale-100">
        <div className="absolute -left-28 top-0 w-[34rem] rounded-2xl bg-slate-950 p-2 shadow-2xl shadow-primary-950/50 sm:left-[8rem] sm:w-[52rem] sm:rounded-[1.6rem] sm:p-3">
          <Image
            src="/images/produk/layar-rujukan.webp"
            alt=""
            width={1920}
            height={1190}
            sizes="(min-width: 640px) 832px, 544px"
            className="h-auto w-full rounded-xl sm:rounded-2xl"
          />
        </div>
        <Phone className="hidden sm:left-0 sm:top-[6rem] sm:block" src="/images/produk/layar-triase.webp" />
        <Phone className="-right-2 top-[5rem] sm:right-0 sm:top-[6rem]" src="/images/produk/layar-poli.webp" />
      </div>
    </div>
  );
}
