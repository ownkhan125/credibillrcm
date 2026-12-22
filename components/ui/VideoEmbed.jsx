"use client";
import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import Icon from "@/components/ui/Icon";

/*
  YouTube video that loads only when clicked (styles/media.css).
  Shows the video's thumbnail and a play button first, so the page stays fast.
  The privacy-enhanced youtube-nocookie.com player is allowed in next.config.mjs.

  Usage: <VideoEmbed videoId="I84-XYzKank" title="Dr. Huzzaifa Mohammad, Founder and CEO" />
*/
export default function VideoEmbed({ videoId, title, className, ...props }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={cn("video-frame neu-raised", className)} {...props}>
      <div className="video-screen neu-inset-sm">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="video-media"
          />
        ) : (
          <button type="button" className="video-poster" onClick={() => setPlaying(true)}>
            <Image
              src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="video-media"
            />
            <span className="video-play">
              <Icon name="play" size={26} />
            </span>
            <span className="sr-only">Play video: {title}</span>
          </button>
        )}
      </div>
    </div>
  );
}
