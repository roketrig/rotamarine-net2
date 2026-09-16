// Google Maps'teki düşük çözünürlüklü logodan yola çıkarak yeniden çizilmiş
// vektör (SVG) marka işareti: siyah daire, turuncu kavisli "omuzlar",
// ortada yukarı bakan beyaz direk/yelken formu ve pusula ibresi.
function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="RotaMarine logosu">
      <circle cx="50" cy="50" r="49" fill="#0d0d0d" />
      <path
        d="M20 46 C20 28, 32 16, 50 16 C68 16, 80 28, 80 46"
        fill="none"
        stroke="#F26522"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <polygon points="50,22 58,58 50,50 42,58" fill="#ffffff" />
      <polygon points="50,84 41,66 50,71 59,66" fill="#ffffff" opacity="0.9" />
      <circle cx="50" cy="50" r="4.5" fill="#F26522" />
    </svg>
  );
}

function Logo({ size = 40, stacked = false, light = false }) {
  const textColor = light ? '#ffffff' : '#0d0d0d';
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        lineHeight: 1,
        flexDirection: stacked ? 'column' : 'row',
        textAlign: stacked ? 'center' : 'left',
      }}
    >
      <LogoMark size={size} />
      <span style={{ fontWeight: 800, fontSize: size * 0.5, letterSpacing: -0.5 }}>
        <span style={{ color: '#F26522' }}>ROTA</span>
        <span style={{ color: textColor }}>MARİNE</span>
      </span>
    </span>
  );
}

export default Logo;
export { LogoMark };
