// src/components/ByteForgeLogo.jsx
// Uses the designer's logo, recoloured to the green theme. Files live in /public:
//   byteforge-logo-light.svg / byteforge-logo-dark.svg  → horizontal lockup (icon + wordmark)
//   byteforge-icon-light.svg / byteforge-icon-dark.svg  → monogram only
// variant="light" is for white/light backgrounds, variant="dark" for dark backgrounds (footer, splash).
const ASPECT = { logo: 3.829, icon: 1.0767 };

export default function ByteForgeLogo({ size = 40, showText = true, variant = "light", style }) {
  const kind = showText ? "logo" : "icon";
  const width = Math.round(size * ASPECT[kind]);
  return (
    <img
      src={`/byteforge-${kind}-${variant}.svg`}
      alt="Byte Forge Technology"
      width={width}
      height={size}
      style={{ display: "block", width, height: size, ...style }}
    />
  );
}
