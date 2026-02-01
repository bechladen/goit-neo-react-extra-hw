import { HiPhone, HiUser } from 'react-icons/hi'
import { useDispatch } from 'react-redux'
import { useState } from 'react'
import Modal from 'react-modal'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import * as Yup from 'yup'
import toast from 'react-hot-toast'

import { deleteContact, updateContact } from '../../redux/contacts/operations'

import css from './Contact.module.css'

export default function Contact({ contact }) {
  const dispatch = useDispatch()
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)

  const EditSchema = Yup.object().shape({
    name: Yup.string().min(3, 'Min 3').max(50, 'Max 50').required('Required'),
    number: Yup.string().min(3, 'Min 3').max(50, 'Max 50').required('Required'),
  })

  const handleDelete = async () => {
    try {
      await dispatch(deleteContact(contact.id)).unwrap()
      toast.success('Contact deleted')
      setIsDeleteOpen(false)
    } catch (error) {
      toast.error(String(error))
    }
  }

  const handleEditSubmit = async (values, actions) => {
    try {
      await dispatch(
        updateContact({
          contactId: contact.id,
          data: { name: values.name.trim(), number: values.number.trim() },
        }),
      ).unwrap()
      toast.success('Contact updated')
      actions.resetForm()
      setIsEditOpen(false)
    } catch (error) {
      toast.error(String(error))
    }
  }

  return (
    <div className={css.card}>
      <div className={css.meta}>
        <p className={css.row}>
          <HiUser className={css.icon} />
          <span>{contact.name}</span>
        </p>
        <p className={css.row}>
          <HiPhone className={css.icon} />
          <span>{contact.number}</span>
        </p>
      </div>

      <div className={css.actions}>
        <button className={css.btn} type="button" onClick={() => setIsEditOpen(true)}>
          Edit
        </button>
        <button className={css.btn} type="button" onClick={() => setIsDeleteOpen(true)}>
          Delete
        </button>
      </div>

      <Modal
        isOpen={isDeleteOpen}
        onRequestClose={() => setIsDeleteOpen(false)}
        className={css.modal}
        overlayClassName={css.overlay}
        contentLabel="Confirm delete"
      >
        <p className={css.modalText}>Delete {contact.name}?</p>
        <div className={css.modalActions}>
          <button className={css.btn} type="button" onClick={handleDelete}>
            Yes, delete
          </button>
          <button
            className={css.btn}
            type="button"
            onClick={() => setIsDeleteOpen(false)}
          >
            Cancel
          </button>
        </div>
      </Modal>

      <Modal
        isOpen={isEditOpen}
        onRequestClose={() => setIsEditOpen(false)}
        className={css.modal}
        overlayClassName={css.overlay}
        contentLabel="Edit contact"
      >
        <p className={css.modalText}>Edit contact</p>
        <Formik
          initialValues={{ name: contact.name, number: contact.number }}
          validationSchema={EditSchema}
          onSubmit={handleEditSubmit}
          enableReinitialize
        >
          <Form className={css.editForm}>
            <label className={css.editLabel}>
              Name
              <Field className={css.editInput} type="text" name="name" />
              <ErrorMessage className={css.error} name="name" component="span" />
            </label>
            <label className={css.editLabel}>
              Number
              <Field className={css.editInput} type="text" name="number" />
              <ErrorMessage className={css.error} name="number" component="span" />
            </label>
            <div className={css.modalActions}>
              <button className={css.btn} type="submit">
                Save
              </button>
              <button
                className={css.btn}
                type="button"
                onClick={() => setIsEditOpen(false)}
              >
                Cancel
              </button>
            </div>
          </Form>
        </Formik>
      </Modal>
    </div>
  )
}

