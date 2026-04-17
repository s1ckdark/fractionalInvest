type Props = {
  primary: string[]
  secondary: string
}

export default function Notice({ primary, secondary }: Props) {
  return (
    <div className="space-y-4">
      <div className="space-y-1 text-gray-800">
        {primary.map((line, i) => (
          <p key={i} className="text-base sm:text-lg leading-relaxed">
            {line}
          </p>
        ))}
      </div>
      <p className="text-sm text-gray-600">{secondary}</p>
    </div>
  )
}
