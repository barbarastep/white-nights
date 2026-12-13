import './Cover.css'

function Cover() {
  return (
    <section className="cover" aria-labelledby="cover-title">
      <div className="cover__content">
        <p className="cover__edition">
          Литературное издание
        </p>

        <div className="cover__heading">
          <p className="cover__author">
            Фёдор Достоевский
          </p>

          <h1
            className="cover__title"
            id="cover-title"
          >
            Белые ночи
          </h1>

          <div className="cover__subtitle">
            <p className="cover__genre">
              Сентиментальный роман
            </p>

            <p className="cover__dedication">
              (Из воспоминаний мечтателя)
            </p>
          </div>

        </div>

        <p className="cover__location">
          Санкт-Петербург · 1848
        </p>
      </div>
    </section>
  )
}

export default Cover
