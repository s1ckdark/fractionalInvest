type Props = {
  href: string
  label: string
  filename: string
}

export default function DownloadButton({ href, label, filename }: Props) {
  return (
    <a
      href={href}
      download={filename}
      className="inline-flex items-center justify-center shrink-0 w-[290px] h-[60px] rounded-full border border-[#163270] bg-white text-[#163270] text-[20px] cursor-pointer transition-all hover:bg-[#163270] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163270] focus-visible:ring-offset-2"
    >
      {label}
    </a>
  )
}
