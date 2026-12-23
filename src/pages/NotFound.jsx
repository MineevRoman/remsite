import { Page, Container, Button } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <Page>
      <Container className="flex min-h-[60vh] flex-col justify-center py-20">
        <p className="font-display text-[8rem] font-bold leading-none text-accent sm:text-[12rem]">404</p>
        <p className="mt-4 max-w-md text-xl text-ink/70">Такой страницы нет. Видимо, её ещё не перенесли на новый движок.</p>
        <div className="mt-10"><Button to="/">На главную</Button></div>
      </Container>
    </Page>
  )
}
