import { useId } from 'react'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import * as Yup from 'yup'
import { useDispatch, useSelector } from 'react-redux'

import toast from 'react-hot-toast'

import { addContact } from '../../redux/contacts/operations'
import { selectContacts } from '../../redux/contacts/selectors'

import css from './ContactForm.module.css'

const ContactSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, 'Min 3 characters')
    .max(50, 'Max 50 characters')
    .required('Required'),
  number: Yup.string()
    .min(3, 'Min 3 characters')
    .max(50, 'Max 50 characters')
    .required('Required'),
})

const initialValues = {
  name: '',
  number: '',
}

export default function ContactForm() {
  const nameFieldId = useId()
  const numberFieldId = useId()
  const dispatch = useDispatch()
  const contacts = useSelector(selectContacts)

  const handleSubmit = async (values, actions) => {
    const name = values.name.trim()
    const number = values.number.trim()

    const normalizedName = name.toLowerCase()
    const isDuplicate = contacts.some(
      (contact) => contact.name.toLowerCase() === normalizedName,
    )

    if (isDuplicate) {
      alert(`${name} is already in contacts.`)
      return
    }

    try {
      await dispatch(addContact({ name, number })).unwrap()
      toast.success('Contact added')
      actions.resetForm()
    } catch (error) {
      toast.error(String(error))
    }
  }

  return (
    <div className={css.wrapper}>
      <Formik
        initialValues={initialValues}
        validationSchema={ContactSchema}
        onSubmit={handleSubmit}
      >
        <Form className={css.form}>
          <div className={css.fieldGroup}>
            <label className={css.label} htmlFor={nameFieldId}>
              Name
            </label>
            <Field
              className={css.input}
              type="text"
              name="name"
              id={nameFieldId}
            />
            <ErrorMessage
              className={css.error}
              name="name"
              component="span"
            />
          </div>

          <div className={css.fieldGroup}>
            <label className={css.label} htmlFor={numberFieldId}>
              Number
            </label>
            <Field
              className={css.input}
              type="text"
              name="number"
              id={numberFieldId}
            />
            <ErrorMessage
              className={css.error}
              name="number"
              component="span"
            />
          </div>

          <button className={css.btn} type="submit">
            Add contact
          </button>
        </Form>
      </Formik>
    </div>
  )
}

