import css from './HomePage.module.css'

export default function HomePage() {
  return (
    <div className={css.container}>
      <h1 className={css.title}>Contacts Book</h1>
      <p className={css.text}>
        A simple app to manage your private contacts. Please register or log in
        to continue.
      </p>
    </div>
  )
}

