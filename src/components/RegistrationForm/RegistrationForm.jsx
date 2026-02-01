import { ErrorMessage, Field, Form, Formik } from 'formik'
import * as Yup from 'yup'
import { useDispatch } from 'react-redux'
import toast from 'react-hot-toast'

import { register } from '../../redux/auth/operations'

import css from './RegistrationForm.module.css'

const Schema = Yup.object().shape({
  name: Yup.string().min(2, 'Too short').max(50, 'Too long').required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(7, 'Min 7').max(50, 'Max 50').required('Required'),
})

const initialValues = {
  name: '',
  email: '',
  password: '',
}

export default function RegistrationForm() {
  const dispatch = useDispatch()

  const handleSubmit = async (values, actions) => {
    try {
      await dispatch(register(values)).unwrap()
      toast.success('Registered successfully')
      actions.resetForm()
    } catch (error) {
      toast.error(String(error))
    }
  }

  return (
    <div className={css.wrapper}>
      <Formik initialValues={initialValues} validationSchema={Schema} onSubmit={handleSubmit}>
        <Form className={css.form}>
          <label className={css.label}>
            Name
            <Field className={css.input} type="text" name="name" />
            <ErrorMessage className={css.error} name="name" component="span" />
          </label>

          <label className={css.label}>
            Email
            <Field className={css.input} type="email" name="email" />
            <ErrorMessage className={css.error} name="email" component="span" />
          </label>

          <label className={css.label}>
            Password
            <Field className={css.input} type="password" name="password" />
            <ErrorMessage className={css.error} name="password" component="span" />
          </label>

          <button className={css.btn} type="submit">
            Register
          </button>
        </Form>
      </Formik>
    </div>
  )
}

