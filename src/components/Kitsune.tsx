export type KitsuneMood = 'happy' | 'love' | 'starry' | 'blissful'

type KitsuneProps = {
  size?: 'sm' | 'lg'
  squishing?: boolean
  mood?: KitsuneMood
  className?: string
}

export function Kitsune({
  size = 'lg',
  squishing = false,
  mood = 'happy',
  className = '',
}: KitsuneProps) {
  return (
    <div
      className={`kitsune kitsune--${size}${squishing ? ' is-squishing' : ''} ${className}`.trim()}
    >
      <svg viewBox="0 0 280 250" role="img" aria-label="A round white kitsune with red paws">
        <ellipse className="kitsune-shadow" cx="124" cy="232" rx="72" ry="10" />

        <g className="kitsune-squish">
          <g className="kitsune-tail">
            <ellipse
              cx="208"
              cy="148"
              rx="78"
              ry="58"
              fill="#f4ebe2"
              transform="rotate(20 208 148)"
            />
            <ellipse
              cx="222"
              cy="150"
              rx="58"
              ry="44"
              fill="#fffaf4"
              transform="rotate(24 222 150)"
            />
            <ellipse cx="196" cy="128" rx="18" ry="14" fill="#fff" opacity="0.8" />
            <ellipse
              cx="254"
              cy="160"
              rx="30"
              ry="22"
              fill="#c23b3b"
              transform="rotate(28 254 160)"
            />
            <ellipse
              cx="248"
              cy="154"
              rx="12"
              ry="9"
              fill="#e56b7d"
              transform="rotate(28 248 154)"
            />
          </g>

          <ellipse
            cx="118"
            cy="148"
            rx="92"
            ry="84"
            fill="#fffaf4"
            stroke="#ead9cc"
            strokeWidth="3"
          />
          <ellipse cx="118" cy="168" rx="58" ry="46" fill="#fff" opacity="0.72" />

          <g className="kitsune-ears">
            <path d="M68 96 L48 18 L112 80 Z" fill="#fffaf4" />
            <path d="M70 88 L56 32 L102 78 Z" fill="#c23b3b" />
            <path d="M154 78 L188 14 L176 96 Z" fill="#fffaf4" />
            <path d="M158 80 L180 30 L170 92 Z" fill="#c23b3b" />
          </g>

          <ellipse cx="118" cy="132" rx="70" ry="58" fill="#fffdf9" />

          <ellipse
            className="kitsune-blush"
            cx="78"
            cy="148"
            rx={mood === 'happy' ? 16 : 19}
            ry={mood === 'happy' ? 10 : 12}
          />
          <ellipse
            className="kitsune-blush"
            cx="158"
            cy="146"
            rx={mood === 'happy' ? 16 : 19}
            ry={mood === 'happy' ? 10 : 12}
          />

          <Eyes mood={mood} />

          <ellipse cx="118" cy="150" rx="7" ry="5" fill="#2b1a1d" />
          <Mouth mood={mood} />

          <ellipse cx="88" cy="208" rx="26" ry="16" fill="#c23b3b" />
          <ellipse cx="150" cy="210" rx="26" ry="16" fill="#c23b3b" />
          <ellipse cx="88" cy="204" rx="8" ry="5" fill="#e56b7d" opacity="0.7" />
          <ellipse cx="150" cy="206" rx="8" ry="5" fill="#e56b7d" opacity="0.7" />
        </g>
      </svg>
    </div>
  )
}

function Eyes({ mood }: { mood: KitsuneMood }) {
  if (mood === 'love') {
    return (
      <g fill="#e56b7d">
        <path d="M96 120c-6-7-15-2-13 5 1 6 9 11 13 15 4-4 12-9 13-15 2-7-7-12-13-5z" />
        <path d="M140 118c-6-7-15-2-13 5 1 6 9 11 13 15 4-4 12-9 13-15 2-7-7-12-13-5z" />
      </g>
    )
  }

  if (mood === 'starry') {
    return (
      <g fill="#e8c56b">
        <path d="M96 114l3.4 8.2 8.6.7-6.6 5.7 2 8.6-7.4-4.6-7.4 4.6 2-8.6-6.6-5.7 8.6-.7z" />
        <path d="M140 112l3.4 8.2 8.6.7-6.6 5.7 2 8.6-7.4-4.6-7.4 4.6 2-8.6-6.6-5.7 8.6-.7z" />
      </g>
    )
  }

  if (mood === 'blissful') {
    return (
      <g fill="none" stroke="#2b1a1d" strokeWidth="3.4" strokeLinecap="round">
        <path d="M87 130c4-9 14-9 18 0" />
        <path d="M131 128c4-9 14-9 18 0" />
      </g>
    )
  }

  return (
    <g>
      <ellipse cx="96" cy="128" rx="9" ry="12" fill="#2b1a1d" />
      <ellipse cx="140" cy="126" rx="9" ry="12" fill="#2b1a1d" />
      <circle cx="99" cy="124" r="3.2" fill="#fff" />
      <circle cx="143" cy="122" r="3.2" fill="#fff" />
    </g>
  )
}

function Mouth({ mood }: { mood: KitsuneMood }) {
  if (mood === 'blissful' || mood === 'starry') {
    return (
      <path
        d="M104 156c6 12 24 12 30 0"
        fill="#c23b3b"
        stroke="#2b1a1d"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    )
  }

  return (
    <g fill="none" stroke="#2b1a1d" strokeWidth="2.4" strokeLinecap="round">
      <path d="M118 154c-8 10-16 8-20 4" />
      <path d="M118 154c8 10 16 8 20 4" />
    </g>
  )
}
