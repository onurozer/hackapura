"use client";
import { useEffect, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { getNodeData, photoUrl } from "@/lib/hackaApi";

function LivePhotos() {
  const [photos, setPhotos] = useState(null);
  const [index, setIndex] = useState(-1);

  useEffect(() => {
    getNodeData()
      .then((data) => {
        const sorted = [...(data?.photos ?? [])].sort(
          (a, b) => new Date(b.created) - new Date(a.created)
        );
        setPhotos(sorted);
      })
      .catch(() => setPhotos([]));
  }, []);

  if (photos && photos.length === 0) return null;

  return (
    <div className="mb-6">
      <p className="mb-3 font-sourceCodePro text-sm text-gray-500">
        <span className="text-red-500">$</span> ls ./meetups --sort=newest{" "}
        <span className="text-red-500 animate-pulse">▊</span>
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        {(photos ?? Array.from({ length: 6 })).map((photo, i) =>
          photo ? (
            <button
              key={photo.id}
              type="button"
              onClick={() => setIndex(i)}
              className="pixel-corners group relative block w-full bg-white/20 p-[3px] transition-all duration-300 hover:-translate-y-1 hover:bg-red-500"
            >
              <div className="pixel-corners relative overflow-hidden bg-black">
                <img
                  alt="meetup photo"
                  src={photoUrl(photo.id)}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="text-left font-sourceCodePro text-xs text-red-500">
                    {photo.created.slice(0, 10)} {photo.node_emoji}
                  </p>
                </div>
              </div>
            </button>
          ) : (
            <div
              key={i}
              className="pixel-corners aspect-[4/3] animate-pulse border border-white/10 bg-white/5"
            />
          )
        )}
      </div>
      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={(photos ?? []).map((photo) => ({ src: photoUrl(photo.id) }))}
      />
    </div>
  );
}

export default LivePhotos;
