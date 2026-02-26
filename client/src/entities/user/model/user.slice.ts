import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "./types";

type UserSlice = {
    item: User[]
}


const initialState: UserSlice = {
    item: [{id: 1, name: 'Nikita'}]
}


export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        addUser: (state, action: PayloadAction<User>) => {
            state.item.push(action.payload)
        },
        editUser: (state, action: PayloadAction<User>) => {
            console.log('state editUser: ', state)
            const user = state.item.find(el => el.id === action.payload.id)
            if(user) user.name = action.payload.name
        },
        removeUser: (state, action: PayloadAction<number>) => {
            state.item = state.item.filter(el => el.id !== action.payload)
        }
    }
})

export const { addUser, editUser, removeUser } = userSlice.actions
export default userSlice.reducer
