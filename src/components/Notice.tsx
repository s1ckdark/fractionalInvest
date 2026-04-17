type Props = {
  primary: string[]
  secondary: string
}

export default function Notice({ primary, secondary }: Props) {
  return (
    <div className="flex flex-col items-center gap-8">
      <div>
        {primary.map((line, i) => (
          <p key={i} className="text-[22px] leading-[40px] font-normal text-black">
            {line}
          </p>
        ))}
      </div>
      <p className="text-[22px] leading-[40px] font-normal text-black">{secondary}</p>
    </div>
  )
}
