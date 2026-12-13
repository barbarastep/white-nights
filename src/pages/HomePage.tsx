import Cover from '../components/Cover/Cover'
import Epigraph from '../components/Epigraph/Epigraph'
import Chapter from '../components/Chapter/Chapter'

import { nightOne } from '../content/ru/night-one'
import BookIntro from '../components/BookIntro/BookIntro'

function HomePage() {
  return (
    <main>
      <BookIntro>
        <Cover />
        <Epigraph />
      </BookIntro>
      <Chapter {...nightOne} />
    </main>
  )
}

export default HomePage
