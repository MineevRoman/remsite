import { Page, ShimmerButton } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <Page>
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <p className="text-8xl font-extrabold text-gradient">404</p>
        <p className="mt-4 text-zinc-400">Такой страницы нет. Видимо, её ещё не перенесли :)</p>
        <div className="mt-8"><ShimmerButton to="/">На главную</ShimmerButton></div>
      </div>
    </Page>
  )
}
