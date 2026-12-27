import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/add-deck/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/add-deck/"!</div>
}
