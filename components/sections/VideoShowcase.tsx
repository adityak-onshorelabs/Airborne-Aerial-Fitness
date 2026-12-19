import Image from "next/image";
import { Shell, Eyebrow } from "@/components/ui/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { videoShowcase } from "@/lib/content";

/**
 * "See it in motion" — what Airborne does, on video. Slots without a `src` yet
 * (client is sending the files) show the poster photo with a "coming soon" tag;
 * set `src` in lib/content.ts → videoShowcase to publish a video.
 */
export function VideoShowcase() {
  return (
    <section id="videos" className="bg-[#061615] py-section text-white">
      <Shell>
        <Reveal className="max-w-3xl">
          <Eyebrow tone="light">{videoShowcase.eyebrow}</Eyebrow>
          <h2 className="headline mt-6 text-display-lg">{videoShowcase.title}</h2>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-white/75">
            {videoShowcase.body}
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {videoShowcase.videos.map((v) => (
            <RevealItem key={v.title}>
              <figure>
                <div className="relative aspect-[9/16] overflow-hidden rounded-media bg-black ring-1 ring-inset ring-white/10">
                  {v.src ? (
                    <video
                      src={v.src}
                      poster={v.poster}
                      controls
                      playsInline
                      preload="none"
                      aria-label={v.title}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      <Image
                        src={v.poster}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-cover opacity-70"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[linear-gradient(180deg,rgba(4,18,18,0.15),rgba(4,18,18,0.6))]">
                        <span
                          aria-hidden
                          className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-white/10 backdrop-blur-sm"
                        >
                          <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-white">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </span>
                        <span className="rounded-full bg-black/40 px-3.5 py-1 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/85">
                          Video coming soon
                        </span>
                      </div>
                    </>
                  )}
                </div>
                <figcaption className="mt-3 font-display text-lg text-white sm:text-xl">
                  {v.title}
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </Shell>
    </section>
  );
}
