"use client";

import { useEffect, useState, type PointerEvent } from "react";
import { ChevronsLeftRight, ImagePlus } from "lucide-react";

const maxBytes = 25 * 1024 * 1024;
type Side = "Before" | "After";
type Screenshot = { file: File; url: string; width: number; height: number };

function ImageSlot({
  side,
  setScreenshot,
}: {
  side: Side;
  setScreenshot: (image: Screenshot | null) => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const image = new Image();
    let active = true;
    image.src = url;
    image.decode().then(() => {
      if (!active) return;
      setScreenshot({ file, url, width: image.naturalWidth, height: image.naturalHeight });
      setMessage("");
    }).catch(() => {
      if (!active) return;
      setScreenshot(null);
      setMessage("This image could not be opened. Try PNG, JPEG, or WebP.");
    });
    return () => {
      active = false;
      URL.revokeObjectURL(url);
    };
  }, [file, setScreenshot]);

  return (
    <div className="image-slot">
      <label htmlFor={side}><ImagePlus size={20} aria-hidden="true" /> {side} screenshot</label>
      <input id={side} type="file" accept="image/*" aria-describedby={`${side}-message`}
        onChange={(event) => {
          const next = event.target.files?.[0];
          if (!next) return;
          setScreenshot(null);
          if (next.size > maxBytes) {
            setFile(null);
            setMessage("Choose an image under 25 MB.");
          } else {
            setMessage("Opening image…");
            setFile(next);
          }
        }}
      />
      <p id={`${side}-message`} role="status">{message}</p>
    </div>
  );
}

export function Comparer() {
  const [before, setBefore] = useState<Screenshot | null>(null);
  const [after, setAfter] = useState<Screenshot | null>(null);
  const [position, setPosition] = useState(50);
  const ready = before && after;

  function moveDivider(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const percent = Math.round((event.clientX - bounds.left) / bounds.width * 100);
    setPosition(Math.max(0, Math.min(100, percent)));
  }

  return (
    <section className="comparer" aria-label="Screenshot comparison">
      <div className="image-slots">
        <ImageSlot side="Before" setScreenshot={setBefore} />
        <ImageSlot side="After" setScreenshot={setAfter} />
      </div>
      {ready ? (
        <>
          {before.width * after.height !== after.width * before.height && (
            <p className="compare-note">These images have different aspect ratios. Use matching screenshot dimensions for an aligned comparison.</p>
          )}
          <div
            className="compare-stage"
            style={{ aspectRatio: `${before.width} / ${before.height}` }}
            onPointerDown={(event) => {
              if (!event.isPrimary || event.button !== 0) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              moveDivider(event);
            }}
            onPointerMove={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId)) moveDivider(event);
            }}
          >
            {/* Local blob URLs stay in the browser and bypass Next image optimization. */}
            {/* eslint-disable @next/next/no-img-element */}
            <img src={after.url} alt={`After: ${after.file.name}`} draggable={false} />
            <div className="before-layer" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
              <img src={before.url} alt={`Before: ${before.file.name}`} draggable={false} />
            </div>
            <span className="image-label before-label" aria-hidden="true">Before</span>
            <span className="image-label after-label" aria-hidden="true">After</span>
            <div className="compare-divider" style={{ left: `${position}%` }} aria-hidden="true">
              <span><ChevronsLeftRight size={22} /></span>
            </div>
          </div>
          <div className="slider-control">
            <label htmlFor="comparison-position">Compare images</label>
            <output htmlFor="comparison-position">{position}% before</output>
            <input type="range" id="comparison-position" min="0" max="100" value={position}
              aria-valuetext={`${position}% before, ${100 - position}% after`}
              aria-describedby="slider-instructions"
              onChange={(event) => setPosition(event.target.valueAsNumber)}
            />
            <p id="slider-instructions">Drag the slider or use the arrow keys. Home and End show one image at a time.</p>
          </div>
        </>
      ) : (
        <div className="compare-empty" role="status"><ChevronsLeftRight size={30} aria-hidden="true" /><p>Choose both screenshots to compare them here.</p></div>
      )}
    </section>
  );
}
