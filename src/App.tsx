import Logo from './components/Logo'
import Notice from './components/Notice'
import DownloadButton from './components/DownloadButton'
import ContactInfo from './components/ContactInfo'

const PRIMARY_LINES = [
  '보다 나은 서비스 제공을 위해 사이트 오픈 준비중입니다.',
  '빠른 시일내에 준비하여 찾아 뵙겠습니다.',
]
const SECONDARY_LINE =
  '조각투자협회 소개 및 회원가입 안내는 아래 자료를 통해 확인 가능합니다.'
const CONTACT_EMAIL = 'fiakorea2023@gmail.com'

export default function App() {
  return (
    <main className="min-h-full flex items-center justify-center bg-[url('/assets/bg.png')] bg-cover bg-center bg-no-repeat px-6 py-12">
      <div className="w-full max-w-2xl flex flex-col items-center text-center gap-8">
        <Logo />
        <Notice primary={PRIMARY_LINES} secondary={SECONDARY_LINE} />
        <div className="w-full flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
          <DownloadButton
            href="/assets/intro.pdf"
            label="조각투자협회 소개"
            filename="조각투자협회_소개자료_2023_최종"
          />
          <DownloadButton
            href="/assets/membership.pdf"
            label="회원가입 안내"
            filename="조각투자협회 회원가입 신청서_2024"
          />
        </div>
        <ContactInfo email={CONTACT_EMAIL} />
      </div>
    </main>
  )
}
