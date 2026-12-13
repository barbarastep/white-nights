import type { ReactNode } from 'react'

import coverImage from '../../assets/images/cover-desktop.webp'

import './BookIntro.css'

interface BookIntroProps {
  children: ReactNode
}

function BookIntro({ children }: BookIntroProps) {
  return (
    <div className="book-intro">
      <div className="book-intro__background" aria-hidden="true">
        <img
          className="book-intro__image"
          src={coverImage}
          alt=""
          fetchPriority="high"
        />

        <div className="book-intro__overlay" />
      </div>

      <div className="book-intro__content">
        {children}
      </div>
    </div>
  )
}

export default BookIntro
