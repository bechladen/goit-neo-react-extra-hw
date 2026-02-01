import { createSlice } from '@reduxjs/toolkit'

import { logout } from '../auth/operations'
import {
  addContact,
  deleteContact,
  fetchContacts,
  updateContact,
} from './operations'

const initialState = {
  items: [],
  loading: false,
  error: null,
}

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchContacts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(addContact.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addContact.fulfilled, (state, action) => {
        state.loading = false
        state.items.unshift(action.payload)
      })
      .addCase(addContact.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(deleteContact.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.loading = false
        const deletedId = action.payload?.id ?? action.meta.arg
        state.items = state.items.filter((contact) => contact.id !== deletedId)
      })
      .addCase(deleteContact.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(updateContact.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateContact.fulfilled, (state, action) => {
        state.loading = false
        state.items = state.items.map((contact) =>
          contact.id === action.payload.id ? action.payload : contact,
        )
      })
      .addCase(updateContact.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(logout.fulfilled, () => initialState)
  },
})

export const contactsReducer = contactsSlice.reducer

