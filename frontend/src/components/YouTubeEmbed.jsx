import { useState } from 'react'
import { Play } from 'lucide-react'

export default function YouTubeEmbed({
  videoId,
  title,
  thumbnail,
  className = '',
  eager = false,
  accent = 'var(--hu-perform)',
}) {
  const [playing, setPlaying] = useState(false)
  const showPlayer = eager || playing

  return (
    <div className={`relative aspect-video overflow-hidden bg-black ${className}`}>
      {showPlayer ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?${playing ? 'autoplay=1&' : ''}rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full text-left"
          aria-label={`Play ${title}`}
        >
          <img
            src={thumbnail}
            alt=""
            className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-[1.025] group-hover:opacity-95"
            loading="lazy"
          />
          <span className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,8,13,0.62),rgba(8,8,13,0.05)_55%,rgba(8,8,13,0.2))]" aria-hidden="true" />
          <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <span
              className="flex h-16 w-16 items-center justify-center rounded-full border text-white shadow-2xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110"
              style={{ borderColor: accent, backgroundColor: 'rgba(8,8,13,0.62)' }}
            >
              <Play size={24} fill="currentColor" className="ml-1" />
            </span>
          </span>
          <span className="hu-label absolute bottom-4 left-4 text-white/85">play in site</span>
        </button>
      )}
    </div>
  )
}
