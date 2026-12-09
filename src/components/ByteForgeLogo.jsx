// src/components/ByteForgeLogo.jsx
// Designer's logo in brand blue + amber. Files in /public:
//   byteforge-logo-light.svg / byteforge-logo-dark.svg  → horizontal lockup
//   byteforge-icon-light.svg / byteforge-icon-dark.svg  → monogram only
// variant="light" for white backgrounds, "dark" for dark backgrounds.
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
