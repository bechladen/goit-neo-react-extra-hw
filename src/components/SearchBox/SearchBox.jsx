import { useId } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { changeFilter } from '../../redux/filters/slice'
import { selectNameFilter } from '../../redux/filters/selectors'

import css from './SearchBox.module.css'

export default function SearchBox() {
  const inputId = useId()
  const dispatch = useDispatch()
  const value = useSelector(selectNameFilter)

  const handleChange = (evt) => {
    dispatch(changeFilter(evt.target.value))
  }

  return (
    <div className={css.wrapper}>
      <label className={css.label} htmlFor={inputId}>
        Find contacts by name
      </label>
      <input
        className={css.input}
        type="text"
        id={inputId}
        value={value}
        onChange={handleChange}
      />
    </div>
  )
}

