import Image from "next/image";
import Faq from "@/components/Faq";
import WhosComing from "@/components/WhosComing";
import LivePhotos from "@/components/LivePhotos";
import PixelSkyline from "@/components/PixelSkyline";
import Terminal from "@/components/Terminal";

export default function Home() {
  return (
    <main className=" flex min-h-screen flex-col items-center gap-y-6 py-24 px-12 bg-black text-white relative">
      <PixelSkyline />
      <a href="https://github.com/T31K/hackapura" target="_blank">
        <Image
          src="/github.svg"
          width={40}
          height={40}
          alt="github_logo"
          className="absolute top-6 right-6 z-20"
        />
      </a>
      <header className="relative z-10 flex w-full max-w-6xl flex-col items-center">
        <h1 className="mt-24 mb-4 text-center font-pressStart text-5xl uppercase text-red-600 sm:text-6xl">
          Hackapura
        </h1>
        <div className="text-center mb-8 font-sourceCodePro">
          <p>EST. 2023</p>
          <p>Singapore, Singapore</p>
        </div>
      </header>
      <section className="relative z-10 w-full max-w-6xl mb-8 pt-8">
        <Terminal title="About">
          <div className="font-sourceCodePro leading-relaxed">
            <h2 className="text-xl font-bold text-red-500">
              <span className="text-gray-600">#</span> hackapura
            </h2>
            <p className="mt-2 text-stone-300">
              Weekly co-working community for indie hackers in Singapore — every
              Thursday, 10am to 5pm.
            </p>

            <h3 className="mt-8 text-lg font-bold text-red-500">
              <span className="text-gray-600">##</span> who we are
            </h3>
            <p className="mt-2 text-stone-300">
              A community-run group of coders, designers and makers who build
              their own independent apps and startups full-time. We are part of
              the{" "}
              <a
                className="underline text-blue-400"
                href="https://hacka.network"
              >
                Hacka network
              </a>
              , with sister groups meeting worldwide.
            </p>
            <p className="mt-2 text-stone-300">
              Building your own project? Come co-work with us in the city.
            </p>

            <h3 className="mt-8 text-lg font-bold text-red-500">
              <span className="text-gray-600">##</span> schedule
            </h3>
            <ul className="mt-2 text-stone-300">
              <li>
                <span className="text-gray-600">-</span> 10:00 — intros{" "}
                <span className="text-gray-500">
                  {`(self intro + what you're working on)`}
                </span>
              </li>
              <li>
                <span className="text-gray-600">-</span> 12:30 — lunch together{" "}
                <span className="text-gray-500">(optional)</span>
              </li>
              <li>
                <span className="text-gray-600">-</span> 16:00 — demos{" "}
                <span className="text-gray-500">
                  (share what you made today, or just watch)
                </span>
              </li>
              <li>
                <span className="text-gray-600">-</span> 17:00 — drinks
                somewhere nearby
              </li>
            </ul>

            <h3 className="mt-8 text-lg font-bold text-red-500">
              <span className="text-gray-600">##</span> links
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <a
                href="https://luma.com/hackapura"
                target="_blank"
                className="border border-red-600 bg-red-600 px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-red-500 hover:bg-red-500"
              >
                Follow on Luma
              </a>
              <a
                href="https://t.me/+skyuk9q2DSU5OWFl"
                target="_blank"
                className="border border-blue-500 bg-blue-500 px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-blue-400 hover:bg-blue-400"
              >
                Join Telegram
              </a>
              <WhosComing />
            </div>
          </div>
        </Terminal>
      </section>
      <section className="relative z-10 w-full max-w-6xl">
        <Terminal title="Past Meetups">
          <LivePhotos />
          <div className="flex flex-wrap -m-1 md:-m-2">
            <div className="flex flex-wrap w-full md:w-1/2">
              <div className="w-full sm:w-full p-1 md:p-2">
                <img
                  alt="gallery"
                  className="block object-cover object-center w-full h-full"
                  src="/meetups/meetup_15.webp"
                />
              </div>
              <div className="w-full sm:w-1/2 p-1 md:p-2">
                <img
                  alt="gallery"
                  className="block object-cover object-center w-full h-full"
                  src="/meetups/meetup_1.webp"
                />
              </div>
              <div className="w-full sm:w-1/2 p-1 md:p-2">
                <img
                  alt="gallery"
                  className="block object-cover object-center w-full h-full"
                  src="/meetups/meetup_2.webp"
                />
              </div>
              <div className="w-full p-1 md:p-2">
                <img
                  alt="gallery"
                  className="block object-cover object-center w-full h-full"
                  src="/meetups/meetup_3.webp"
                />
              </div>
            </div>
            <div className="flex flex-wrap w-full md:w-1/2">
              <div className="w-full p-1 md:p-2">
                <img
                  alt="gallery"
                  className="block object-cover object-center w-full h-full"
                  src="/meetups/meetup_4.webp"
                />
              </div>
              <div className="w-full sm:w-1/2 p-1 md:p-2">
                <img
                  alt="gallery"
                  className="block object-cover object-center w-full h-full"
                  src="/meetups/meetup_5.webp"
                />
              </div>
              <div className="w-full sm:w-1/2 p-1 md:p-2">
                <img
                  alt="gallery"
                  className="block object-cover object-center w-full h-full"
                  src="/meetups/meetup_6.webp"
                />
              </div>
            </div>
            <div className="flex flex-wrap w-full">
              <div className="w-full sm:w-1/3 p-1 md:p-2">
                <img
                  alt="gallery"
                  className="block object-cover object-center w-full h-full"
                  src="/meetups/meetup_7.webp"
                />
              </div>
              <div className="w-full sm:w-1/3 p-1 md:p-2">
                <img
                  alt="gallery"
                  className="block object-cover object-center w-full h-full"
                  src="/meetups/meetup_9.webp"
                />
              </div>{" "}
              <div className="w-full sm:w-1/3 p-1 md:p-2">
                <img
                  alt="gallery"
                  className="block object-cover object-center w-full h-full"
                  src="/meetups/meetup_11.webp"
                />
              </div>
              <div className="w-full sm:w-2/3 p-1 md:p-2">
                <img
                  alt="gallery"
                  className="block object-cover object-center w-full h-full"
                  src="/meetups/meetup_12.webp"
                />
              </div>
              <div className="w-full sm:w-1/3 p-1 md:p-2">
                <img
                  alt="gallery"
                  className="block object-cover object-center w-full h-full"
                  src="/meetups/meetup_13.webp"
                />
              </div>
            </div>
          </div>
        </Terminal>
        <Faq />
      </section>
    </main>
  );
}
