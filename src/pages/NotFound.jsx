import { Page, Container, Button } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <Page>
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <p className="text-[7rem] font-bold leading-none tracking-tight text-accent sm:text-[10rem]">404</p>
        <p className="mt-4 max-w-md text-xl text-muted">Такой страницы нет. Видимо, её ещё не перенесли на новый движок.</p>
        <div className="mt-8"><Button to="/">На главную</Button></div>
      </Container>
    </Page>
  )
}
