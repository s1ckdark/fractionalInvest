type Props = { email: string }

export default function ContactInfo({ email }: Props) {
  return (
    <p className="text-[20px] leading-[30px] font-medium text-black">
      문의:{' '}
      <a href={`mailto:${email}`} className="hover:underline">
        {email}
      </a>
    </p>
  )
}
