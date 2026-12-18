export default function FleetRouteGraphic() {
  const route =
    'M103 302h73q19 0 19-19v-44q0-15 15-15h109q18 0 18-18v-57q0-18 18-18h88q19 0 19-19V82h40'
  const streets =
    'M-15 69h205l31-37h85M-12 131h586M-6 224h519M-15 302h402l54 46h199M-15 366h377l26 40M70-12v425M142-12v175l-39 42v213M195 69v235M252 38v369M337-15v421M402-12v299l39 61M462 35v201l-38 42v128M516-12v415M578-12v95l-26 47v267M-30 311C69 262 131 212 198 181S355 164 435 109 515 29 667 4M-10 24h201l33 18h231l46-22h150M-20 188h166m104 0h123m89 0h79M-20 268h214m58 0h139m48 0h99'

  return (
    <svg
      role="img"
      aria-labelledby="fleet-route-title fleet-route-description"
      viewBox="0 0 600 400"
      className="block h-auto w-full rounded-[18px]"
    >
      <title id="fleet-route-title">Illustrated last-mile delivery route</title>
      <desc id="fleet-route-description">
        A sample route on a stylized street map connects a fleet depot, a battery swap
        stop, and a delivery destination. It is not live tracking.
      </desc>
      <defs>
        <linearGradient
          id="fleet-map-ground"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#112a45" />
          <stop offset="1" stopColor="#081b29" />
        </linearGradient>
        <linearGradient
          id="fleet-route-color"
          x1="103"
          y1="302"
          x2="502"
          y2="82"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#84b4ff" />
          <stop offset=".5" stopColor="#73d6e4" />
          <stop offset="1" stopColor="#a2f2c8" />
        </linearGradient>
        <pattern
          id="fleet-block-pattern"
          width="76"
          height="65"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-8)"
        >
          <path
            d="M4 6h25v17H4zM34 6h33v33H34zM4 28h25v29H4zM34 44h33v13H34z"
            fill="#29465c"
            fillOpacity=".38"
          />
        </pattern>
      </defs>
      <rect width="600" height="400" fill="url(#fleet-map-ground)" />
      <rect width="600" height="400" fill="url(#fleet-block-pattern)" />
      <path
        d="M608-5c-85 63-132 133-104 189 30 66 84 85 65 140-7 23-28 49-52 80h95c38-72 55-128 16-187-36-55-55-100-6-163l25-38Z"
        fill="#113849"
      />
      <path
        d="M608-5c-85 63-132 133-104 189 30 66 84 85 65 140-7 23-28 49-52 80"
        fill="none"
        stroke="#3b7180"
        strokeOpacity=".45"
        strokeWidth="2"
      />
      <path
        d="M-5 94h63v52H-5zM258 75h66v42h-66zM271 239h54v49h-54zM353 317h73l32 29H353z"
        fill="#214b50"
      />
      <path d={streets} fill="none" stroke="#0c2032" strokeWidth="9" strokeLinejoin="round" />
      <path d={streets} fill="none" stroke="#38586f" strokeWidth="2" strokeLinejoin="round" />
      <path
        d="M-20 358c162-108 234-46 356-62s166-100 284-86M-18 112C105 69 221 100 302 57s117-56 195-61"
        fill="none"
        stroke="#587387"
        strokeOpacity=".68"
        strokeWidth="3"
      />
      <path
        d={route}
        fill="none"
        stroke="#69ccdc"
        strokeOpacity=".19"
        strokeWidth="20"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={route}
        fill="none"
        stroke="url(#fleet-route-color)"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={route}
        pathLength="1"
        fill="none"
        stroke="#e4fff6"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray=".14 1"
        strokeDashoffset=".15"
        className="motion-safe:group-data-[entered=true]:animate-[route-sweep_2.5s_.2s_ease-in-out_both]"
      />
      <g transform="translate(103 302)">
        <circle r="24" fill="#142f4f" stroke="#84b4ff" strokeWidth="2" />
        <path
          d="M-10-2 0-9l10 7v11h-20Zm7 11V2h6v7"
          fill="none"
          stroke="#e1eeff"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>
      <g transform="translate(337 180)">
        <circle r="19" fill="#153c49" stroke="#73d6e4" strokeWidth="2" />
        <path d="m1-10-7 11h5l-1 9 8-12H1Z" fill="#c6f6f5" />
      </g>
      <g transform="translate(502 82)">
        <circle r="30" fill="#8aebc2" fillOpacity=".13" />
        <path
          d="M0 11c-5-8-17-20-17-30a17 17 0 0 1 34 0c0 10-12 22-17 30Z"
          fill="#a2f2c8"
        />
        <circle cy="-19" r="6" fill="#183d40" />
      </g>
    </svg>
  )
}
