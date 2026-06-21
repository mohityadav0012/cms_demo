import { useState } from "react";

interface Props {
  embedId: string;
  caption?: string;
}

export default function VideoOverlay({
  embedId,
  caption,
}: Props) {

  const [open, setOpen] =
    useState(false);

  return (
    <>
      <button
        onClick={() =>
          setOpen(true)
        }
        className="
          rounded-lg
          text-white
          bg-red-600
          px-5
          py-3
          text-sm
          font-semibold
          shadow-lg
          shadow-red-600/20
          transition
          hover:bg-red-700
        "
      >
        Watch Trailer
      </button>

      {
        open && (
          <div
            className="
              fixed
              inset-0
              bg-black/70
              flex
              items-center
              justify-center
              z-50
            "
          >
            <div
              className="
              bg-[#121212]
              p-4
              rounded-xl
              border
              border-white/10
              max-w-3xl
              w-full
              mx-4
            "
          >
            <button
                aria-label="Close Trailer"
                onClick={() =>
                  setOpen(false)
                }
                className="
                  mb-4
                  rounded-lg
                  border
                  border-white/15
                  px-3
                  py-2
                  text-white
            "
              >
                Close
              </button>

              <iframe
                width="100%"
                height="500"
                loading="lazy"
                src={`https://www.youtube.com/embed/${embedId}`}
                title="Trailer"
                allowFullScreen
              />

              <p className="mt-3 text-sm text-gray-300">
                {caption}
              </p>

            </div>
          </div>
        )
      }
    </>
  );
}
