import './Chapter.css'

interface Paragraph {
  id: string
  text: string
}

interface ChapterProps {
  id: string
  title: string
  paragraphs: Paragraph[]
}

function Chapter({ id, title, paragraphs }: ChapterProps) {
  return (
    <section
      className="chapter"
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="chapter__content">
        <h2
          className="chapter__title"
          id={`${id}-title`}
        >
          {title}
        </h2>

        <div className="chapter__text">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.id} id={`${id}-${paragraph.id}`}>
              {paragraph.text}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Chapter
