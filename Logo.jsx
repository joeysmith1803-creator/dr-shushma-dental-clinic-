export default function LogoMark({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#0F4C5C" />
      <path
        d="M24 15.2c-2.2-2-5.6-2.4-7.6-.6-2.3 2-2.3 5.2-1.4 8 .8 2.5 1.5 6.2 2.2 9.3.3 1.4 2.3 1.5 2.7.1.6-2.2 1.2-4.9 4.1-4.9s3.5 2.7 4.1 4.9c.4 1.4 2.4 1.3 2.7-.1.7-3.1 1.4-6.8 2.2-9.3.9-2.8.9-6-1.4-8-2-1.8-5.4-1.4-7.6.6z"
        fill="#FAF9F6"
      />
      <path
        d="M33 6.5l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z"
        fill="#C8A96E"
      />
    </svg>
  );
}
