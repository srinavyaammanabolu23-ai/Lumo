/** Decorative learning-area illustrations, not brand marks. */
export function TrackArtwork({ kind }: { kind: number }) {
  return (
    <div className={`track-art track-art-${kind}`} aria-hidden="true">
      <svg viewBox="0 0 320 180" fill="none">
        {kind === 0 ? (
          <>
            <rect
              x="54"
              y="29"
              width="224"
              height="131"
              rx="18"
              fill="currentColor"
              opacity=".1"
            />
            <rect
              x="43"
              y="18"
              width="224"
              height="131"
              rx="18"
              fill="white"
              fillOpacity=".76"
              stroke="white"
              strokeWidth="2"
            />
            <path d="M43 51H267" stroke="currentColor" opacity=".12" />
            <circle cx="61" cy="35" r="3" fill="currentColor" opacity=".4" />
            <circle cx="73" cy="35" r="3" fill="currentColor" opacity=".25" />
            <circle cx="85" cy="35" r="3" fill="currentColor" opacity=".15" />
            <path
              d="M109 78L86 98L109 118M147 76L132 120M170 78L193 98L170 118"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="218"
              y="105"
              width="61"
              height="53"
              rx="14"
              fill="#d8e7fc"
              stroke="white"
              strokeWidth="2"
            />
            <path
              d="M236 130L245 139L262 121"
              stroke="#52769d"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M32 71V91M22 81H42M285 59V71M279 65H291"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              opacity=".4"
            />
          </>
        ) : kind === 1 ? (
          <>
            <rect
              x="63"
              y="26"
              width="202"
              height="128"
              rx="16"
              fill="currentColor"
              opacity=".1"
            />
            <rect
              x="54"
              y="17"
              width="202"
              height="128"
              rx="16"
              fill="white"
              fillOpacity=".76"
              stroke="white"
              strokeWidth="2"
            />
            <path d="M54 46H256" stroke="currentColor" opacity=".2" />
            <circle cx="72" cy="32" r="3" fill="currentColor" opacity=".4" />
            <rect
              x="101"
              y="28"
              width="85"
              height="7"
              rx="3.5"
              fill="currentColor"
              opacity=".1"
            />
            <rect x="69" y="61" width="84" height="66" rx="8" fill="#e8d9f6" />
            <rect
              x="164"
              y="61"
              width="73"
              height="10"
              rx="5"
              fill="currentColor"
              opacity=".35"
            />
            <rect
              x="164"
              y="83"
              width="57"
              height="7"
              rx="3.5"
              fill="currentColor"
              opacity=".15"
            />
            <rect
              x="164"
              y="98"
              width="66"
              height="7"
              rx="3.5"
              fill="currentColor"
              opacity=".15"
            />
            <rect
              x="164"
              y="117"
              width="38"
              height="12"
              rx="6"
              fill="#e8c3d6"
            />
            <path
              d="M237 121L265 147L248 151L241 168Z"
              fill="#a684b4"
              stroke="white"
              strokeWidth="2"
            />
          </>
        ) : kind === 2 ? (
          <>
            <path
              d="M93 58H222V127C222 158 93 158 93 127Z"
              fill="#d1e3f8"
              stroke="white"
              strokeWidth="2"
            />
            <ellipse
              cx="157.5"
              cy="58"
              rx="64.5"
              ry="24"
              fill="#edf5ff"
              stroke="white"
              strokeWidth="2"
            />
            <path
              d="M93 92C93 122 222 122 222 92M93 124C93 154 222 154 222 124"
              stroke="white"
              strokeWidth="2"
            />
            <ellipse
              cx="157.5"
              cy="58"
              rx="37"
              ry="11"
              fill="currentColor"
              opacity=".12"
            />
            <rect
              x="204"
              y="96"
              width="56"
              height="57"
              rx="14"
              fill="white"
              fillOpacity=".85"
              stroke="white"
              strokeWidth="2"
            />
            <path
              d="M218 135V120M231 135V112M244 135V105"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M60 79H81M70 69V89"
              stroke="currentColor"
              strokeWidth="2"
              opacity=".4"
            />
          </>
        ) : kind === 3 ? (
          <>
            <path
              d="M80 49H158V130H244M158 49H244M80 130H158"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="5 5"
              opacity=".45"
            />
            <rect
              x="53"
              y="23"
              width="55"
              height="53"
              rx="15"
              fill="#eedcfc"
              stroke="white"
              strokeWidth="2"
            />
            <rect
              x="217"
              y="23"
              width="55"
              height="53"
              rx="15"
              fill="#dce9fa"
              stroke="white"
              strokeWidth="2"
            />
            <rect
              x="53"
              y="105"
              width="55"
              height="53"
              rx="15"
              fill="white"
              fillOpacity=".7"
              stroke="white"
              strokeWidth="2"
            />
            <rect
              x="217"
              y="105"
              width="55"
              height="53"
              rx="15"
              fill="#f6dbe8"
              stroke="white"
              strokeWidth="2"
            />
            <circle
              cx="158"
              cy="89"
              r="25"
              fill="white"
              fillOpacity=".85"
              stroke="white"
              strokeWidth="2"
            />
            <path
              d="M147 89H168M161 82L168 89L161 96"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="81"
              cy="49"
              r="9"
              stroke="currentColor"
              strokeWidth="2"
              opacity=".7"
            />
            <path
              d="M237 49H252M244 42V56M73 130H88M237 130L243 136L253 124"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <path
              d="M83 127L157 89L235 128L161 167Z"
              fill="currentColor"
              opacity=".1"
            />
            <path
              d="M78 100L153 62L228 100L153 139Z"
              fill="#d9dcf7"
              stroke="white"
              strokeWidth="2"
            />
            <path
              d="M78 77L153 39L228 77L153 116Z"
              fill="#efd9ee"
              stroke="white"
              strokeWidth="2"
            />
            <path
              d="M78 54L153 16L228 54L153 93Z"
              fill="#e1ebfc"
              stroke="white"
              strokeWidth="2"
            />
            <path
              d="M119 53L153 36L187 53L153 71Z"
              fill="white"
              fillOpacity=".7"
            />
            <rect
              x="220"
              y="100"
              width="45"
              height="45"
              rx="12"
              fill="white"
              fillOpacity=".85"
              stroke="white"
              strokeWidth="2"
            />
            <path
              d="M233 123H253M243 113V133"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </div>
  );
}
