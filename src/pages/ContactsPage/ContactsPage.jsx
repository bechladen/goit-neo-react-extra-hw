import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import ContactForm from '../../components/ContactForm/ContactForm'
import ContactList from '../../components/ContactList/ContactList'
import SearchBox from '../../components/SearchBox/SearchBox'

import { fetchContacts } from '../../redux/contacts/operations'
import { selectError, selectLoading } from '../../redux/contacts/selectors'

import css from './ContactsPage.module.css'

export default function ContactsPage() {
  const dispatch = useDispatch()
  const loading = useSelector(selectLoading)
  const error = useSelector(selectError)

  useEffect(() => {
    dispatch(fetchContacts())
  }, [dispatch])

  return (
    <div className={css.container}>
      <h1 className={css.title}>Phonebook</h1>
      <ContactForm />
      <SearchBox />
      {loading && !error && <p className={css.status}>Loading...</p>}
      {error && <p className={css.error}>Error: {error}</p>}
      <ContactList />
    </div>
  )
}

