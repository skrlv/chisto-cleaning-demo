"use client";
import { createElement, useState } from "react";
import { Icon } from "./icons";
import Calculator from "./calculator";
import {
  CLEANING_TYPES,
  LIMITS,
  TARIFFS,
  type CleaningType,
} from "@/lib/tariffs";
import {
  DEFAULT_OPTIONS,
  rubles,
  type CleaningOptions,
} from "@/lib/calculation";
import type { AppMode } from "@/lib/submission";
import { sitePath } from "@/lib/paths";

const questions = [
  [
    "Нужно ли готовить инвентарь и средства?",
    "В этом примере предполагается, что команда привозит базовый инвентарь и средства для уборки. Если для поверхности нужен особый уход или средство, это стоит обсудить при согласовании заявки.",
  ],
  [
    "Обязательно ли находиться дома?",
    "Можно присутствовать во время уборки или передать доступ согласованным способом. Стоит заранее обсудить, как встретить команду и принять результат. В демо-режиме реальный выезд не оформляется.",
  ],
  [
    "Как добавить работы, которых нет в калькуляторе?",
    "Опишите пожелания в комментарии к заявке: например, уборку внутри шкафов или на балконе. Эти работы не входят в показанную сумму и требуют отдельного согласования. Вывоз строительного мусора и высотные работы также не включены.",
  ],
  [
    "Может ли измениться предварительная стоимость?",
    "Да, если фактическая площадь, загрязнение или состав работ отличаются от выбранных параметров. Итоговый объём и стоимость нужно согласовать до начала уборки. Тарифы на этом сайте условные.",
  ],
  [
    "Что происходит после отправки демо-заявки?",
    "Заявки сохраняются только в этом браузере и никуда не отправляются. Откройте «Демонстрацию кабинета», чтобы увидеть заявку и изменить её статус. Это не бронирование и не заказ реальной уборки.",
  ],
];
export default function Home({ mode }: { mode: AppMode }) {
  const [options, setOptions] = useState<CleaningOptions>({
    ...DEFAULT_OPTIONS,
  });
  function choose(type: CleaningType) {
    setOptions((prev) => ({ ...prev, type }));
    document.getElementById("calculator")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
    document.getElementById("calculator-title")?.focus({ preventScroll: true });
  }
  return (
    <main id="main">
      <section className="clean-cover container" data-enter="" aria-labelledby="hero-title">
        <div className="clean-cover-copy">
          <h1 id="hero-title">Чистый дом.<br /><em>Свободный день.</em></h1>
          <p>Уборка квартир от {LIMITS.minArea} до {LIMITS.maxArea} м². Выберите формат и посмотрите, что входит в стоимость.</p>
          <a className="button" href="#calculator">Рассчитать мою уборку <Icon name="arrow" size={20} /></a>
        </div>
        {createElement("portfolio-model", {"class": "model-stage scene-chisto", "data-title": "Светлая гостиная", "data-film": "orbit.mp4", "data-embed": "581238dc5fda4dc990571cdc02827783"}, <>
          <a className="model-launch" href="https://sketchfab.com/3d-models/cozy-living-room-baked-581238dc5fda4dc990571cdc02827783" aria-label="Осмотреть гостиную в интерактивном просмотре">
            <span className="model-visual"><img className="model-poster clean-image" src={sitePath("/studio/poster.webp")} alt="Светлая гостиная" width="960" height="640" fetchPriority="high" /></span>
            <span className="model-action"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m12 2.8 8.4 4.8v8.8L12 21.2l-8.4-4.8V7.6L12 2.8Zm0 9.3 8.2-4.5M12 12.1 3.8 7.6m8.2 4.5v8.7"/></svg> Осмотреть гостиную<span className="model-dimension" aria-hidden="true">3D</span></span>
          </a>
          <div className="model-caption"><span>Гостиная · Интерьер в 3D</span><span className="model-credit"><a href="https://sketchfab.com/ida61xq" target="_blank" rel="noopener noreferrer">ChristyHsu</a><span aria-hidden="true">·</span><a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></span></div>
        </>)}
        <div className="clean-rate-list" aria-label="Базовые тарифы демо-калькулятора">
          {CLEANING_TYPES.map((type) => (
            <button key={type} onClick={() => choose(type)} type="button">
              <span>{TARIFFS[type].title}</span>
              <strong>{rubles(TARIFFS[type].rate)} <small>/ м²</small></strong>
              <Icon name="ne" size={17} />
            </button>
          ))}
        </div>
      </section>

      <section
        className="section container"
        id="services"
        aria-labelledby="services-title"
      >
        <div className="section-heading">
          <div>
            <span className="eyebrow">01 / Подберём подходящий формат</span>
            <h2 id="services-title">Виды <em>уборки</em></h2>
          </div>
          <p>
            Освежить квартиру, навести основательный
            <br className="desktop-break" /> порядок или убрать следы ремонта.
            <br className="desktop-break" /> Начните с того, что нужно вам.
          </p>
        </div>
        <div className="service-grid">
          {CLEANING_TYPES.map((type, index) => (
            <article
              key={type}
              className={`service-card ${type === "deep" ? "featured" : ""}`}
            >
              <div className="service-top">
                <Icon name={["home", "spark", "window"][index]} size={36} />
                <span>{TARIFFS[type].number}</span>
              </div>
              <p className="service-kicker">{TARIFFS[type].short}</p>
              <h3>{TARIFFS[type].title}</h3>
              <p className="service-description">{TARIFFS[type].description}</p>
              <p className="service-price">
                {TARIFFS[type].rate} ₽<span> / м²</span>
              </p>
              <ul className="work-list">
                {TARIFFS[type].works.map((work) => (
                  <li key={work}>
                    <Icon name="check" size={17} />
                    {work}
                  </li>
                ))}
              </ul>
              <button className="service-button" onClick={() => choose(type)}>
                Рассчитать этот вариант
                <Icon name="arrow" size={19} />
              </button>
            </article>
          ))}
        </div>
        <p className="section-footnote">
          Минимальная стоимость основной уборки составляет {rubles(LIMITS.minimum)}. Окна
          и чистка техники оплачиваются отдельно. Все тарифы демонстрационные.
        </p>
      </section>
      <Calculator options={options} onChange={setOptions} mode={mode} />
      <section
        className="section container"
        id="how"
        aria-labelledby="how-title"
      >
        <div className="section-heading">
          <div>
            <span className="eyebrow">03 / Всё по порядку</span>
            <h2 id="how-title">
              От заявки
              <br />
              до <em>чистого дома.</em>
            </h2>
          </div>
          <p>
            Понятные шаги, чтобы вы знали,
            <br className="desktop-break" /> чего ожидать на каждом этапе.
          </p>
        </div>
        <ol className="steps">
          {[
            [
              "Оставляете заявку",
              "Выбираете услуги, видите предварительную стоимость и оставляете пожелания.",
            ],
            [
              "Согласуем детали",
              "Уточняем задачу, время и итоговый объём работ до начала уборки.",
            ],
            [
              "Наводим порядок",
              "Уборка проходит по согласованному списку с учётом особенностей квартиры.",
            ],
            [
              "Принимаете работу",
              "Проверяете результат по списку работ и отмечаете, что требует внимания.",
            ],
          ].map(([title, text], i) => (
            <li key={title}>
              <span className="step-number">
                0{i + 1}
                <Icon name="arrow" size={19} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="section-footnote">
          Так может выглядеть реальный сервис. На этом сайте можно пройти только
          демонстрацию заявки и кабинета.
        </p>
      </section>
      <section className="faq-section section" id="faq">
        <div className="container faq-layout">
          <div>
            <span className="eyebrow">04 / Хорошо знать заранее</span>
            <h2>
              Вопросы <em>об уборке</em>
            </h2>
            <p>
              Чуть больше о том,
              <br />
              как устроена уборка.
            </p>
            <Icon name="spark" size={66} />
          </div>
          <div className="faq-list">
            {questions
              .filter((_, i) => mode === "demo" || i !== 4)
              .map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <span className="faq-plus" aria-hidden="true">
                      <Icon name="plus" size={20} />
                    </span>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
          </div>
        </div>
      </section>
      <section className="closing container">
        <span className="eyebrow">Дом для жизни</span>
        <h2>
          Пусть в планах будет
          <br />
          <em>что-то приятнее уборки.</em>
        </h2>
        <a className="button" href="#calculator">
          Начать с расчёта
          <Icon name="arrow" size={20} />
        </a>
        <span className="closing-spark">
          <Icon size={90} />
        </span>
      </section>
    </main>
  );
}
