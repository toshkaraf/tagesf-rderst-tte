import { Session } from '../types/session'

// Eigenständige interaktive Präsentation (eigener Stil, siehe public/hitler/index.html und tools/hitler-deck).
// 30 Folien (Deutsch B1), 7 Videos, 9 Mini-Quizze mit je 3 Fragen und ein Abschlusstest mit Prozentergebnis.
export const hitlerDeckSessionRU: Session = {
  id: 'hitler-unknown-facts',
  title: 'Гитлер: малоизвестные факты и мифы',
  description:
    'Неожиданные факты биографии Гитлера — отвергнутый художник, «апатрид», диктатор без большинства на выборах, мифы о вегетарианстве и «человеке года» — и что они говорят о том, как демократия уступила власть. Критический, фактологический разбор. Презентация на немецком (B1), видео, 9 мини-викторин по 3 вопроса и итоговый тест с результатом в процентах.',
  type: 'presentation',
  category: 'История',
  duration: 45,
  embedUrl: 'hitler/index.html',
  embedTheme: { bg: '#1A1816', fg: '#E9E2D3', accent: '#E0C98F' },
  structure: {
    greeting: 'Добро пожаловать на занятие: Гитлер — факты, о которых редко говорят!',
    mainContent: 'Тридцать слайдов: неудачное начало, война и первые шаги в политике, путь к власти, быт и мифы, конец и память',
    interactive: 'Девять мини-викторин по три вопроса и итоговый тест на 27 вопросов',
    additional: 'Семь коротких видео (немецкий и английский)',
    closing: 'Итоговый тест с результатом в процентах'
  },
  metadata: {
    created: '2026-12-10',
    updated: '2026-12-10',
    tags: ['история', 'Гитлер', 'Третий рейх', 'Веймарская республика', 'мифы', 'немецкий B1'],
    difficulty: 'medium'
  }
}
