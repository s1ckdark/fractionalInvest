type Props = { email: string }

export default function ContactInfo({ email }: Props) {
  return (
    <p className="text-sm text-gray-600">
      문의:{' '}
      <a
        href={`mailto:${email}`}
        className="underline hover:text-gray-900"
      >
        {email}
      </a>
    </p>
  )
}
