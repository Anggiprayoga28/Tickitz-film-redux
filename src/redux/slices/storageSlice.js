import { createSlice } from "@reduxjs/toolkit"

const storageSlice = createSlice({
    name: 'storage',
    initialState: {
        loggedInUser: null,
        users: []
    },
    reducers: {
        ADD_USER(state, action) {
            state.users.push(action.payload)
            localStorage.setItem('users', action.payload.email ? JSON.stringify(state.users) : JSON.stringify([]))
        },
        REMOVE_USER(state, action) {
            state.users = state.users.filter(user => user.email !== action.payload.email)
            localStorage.setItem('users', JSON.stringify(state.users))
        }
    }
})

export const { ADD_USER, REMOVE_USER } = storageSlice.actions
export default storageSlice.reducer