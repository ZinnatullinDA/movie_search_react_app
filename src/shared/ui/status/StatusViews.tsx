import styles from './StatusViews.module.css'

interface MessageStateProps {
  text?: string
  title: string
}

export function MessageState({ title, text }: MessageStateProps) {
  return (
    <section className={styles.message}>
      <h2 className={styles.message__title}>
        {title}
      </h2>
      {text
        ? (
            <p className={styles.message__text}>
              {text}
            </p>
          )
        : null}
    </section>
  )
}

export function Spinner() {
  return (
    <div className={styles.spinner}>
      Загрузка...
    </div>
  )
}
