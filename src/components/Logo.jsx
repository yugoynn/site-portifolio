// Ícone do site: lua crescente com estrela (public/icone.png)
export default function Logo({ size = 30 }) {
  return (
    <img
      src="/icone.png"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className="logo-mark"
    />
  )
}
