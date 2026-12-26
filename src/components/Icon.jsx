const paths = {
  deck: <><path d="M3 10h18M3 14h18M5 14v6M19 14v6M12 14v6" /><path d="M6 10V4M18 10V4M6 5h12" /></>,
  window: <><rect x="4" y="3" width="16" height="17" rx="1" /><path d="M12 3v17M4 11.5h16M2.5 20h19" /></>,
  cabinet: <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M12 4v16M3 9h18M9.5 13v2M14.5 13v2" /></>,
  house: <><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v10h13V10M10 20v-6h4v6" /></>,
  roof: <><path d="M2 14 12 5l10 9" /><path d="M6 14.5 12 9l6 5.5M16 8.5V4h2.5v6.5M5 18h14" /></>,
  floor: <><path d="M3 5h18v14H3zM3 9.7h18M3 14.3h18M9 5v4.7M15 9.7v4.6M8 14.3V19" /></>,
  phone: <path d="M6.5 3.5 9.5 4l1 4-2 1.7a12 12 0 0 0 5.8 5.8l1.7-2 4 1 .5 3a2.5 2.5 0 0 1-2.5 3A14.5 14.5 0 0 1 3.5 6a2.5 2.5 0 0 1 3-2.5Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m3.5 6.5 8.5 7 8.5-7" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  pin: <><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  check: <path d="m4.5 12.5 5 5L20 7" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  alert: <><path d="M12 3.5 22 20.5H2z" /><path d="M12 10v4.5M12 17.3v.2" /></>,
}

export default function Icon({ name, size = 22 }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
