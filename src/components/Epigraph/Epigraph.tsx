import { epigraph } from '../../content/ru/epigraph'

import './Epigraph.css'

function Epigraph() {
  return (
    <figure className="epigraph">
      <div className="epigraph__content">
        <blockquote className="epigraph__quote">
          {epigraph.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </blockquote>

        <figcaption className="epigraph__author">
          {epigraph.author}
        </figcaption>
      </div>
    </figure>
  )
}

export default Epigraph
