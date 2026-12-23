import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="wrap block narrow">
      <h1>This page does not exist</h1>
      <p>The link may be old or mistyped. The tracks and the masterclass are both on the home page.</p>
      <Link to="/" className="btn red">Go to the home page</Link>
    </div>
  )
}
