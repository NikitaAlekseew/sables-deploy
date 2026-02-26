import { configureStore } from "@reduxjs/toolkit";
import { userReducer } from "@/entities/user";
import { useDispatch, useSelector } from "react-redux";
import { authReducer } from "@/features/auth";
import { flappyGameReducer } from "@/features/flappy-game";
import { chatReducer } from "@/features/chat";

export const store = configureStore({
    reducer: {
        user: userReducer,
        auth: authReducer,
        flappyGame: flappyGameReducer,
        chat: chatReducer,
    }
})

type RootState = ReturnType<typeof store.getState>
type AppDispatch = typeof store.dispatch

export const useAppSelector = useSelector.withTypes<RootState>()
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
