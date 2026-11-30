import { Link } from 'react-router'
import './index.css'

export default function Selo(props) {
  return (
    <Link to={props.link} className="selo">
      {props.children}
    </Link>
  )
}
