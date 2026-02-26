import { ThemeToggle, useTheme } from "@/features/theme-toggle";
import { addUser, editUser, removeUser } from "@/entities/user";
import { useAppDispatch, useAppSelector } from "@/app/store";


export function MainPage() {

    const theme = useTheme()

    const dispatch = useAppDispatch()

    const users = useAppSelector((store) => store.user)

    const user = useAppSelector((store) => store.auth.user)

    console.log('User', user)



    console.log(users)

    return ( 
    <div>
        <h1 style={theme.theme === 'light' ? {color: 'red'} : {color: 'blue'}}>Main</h1>
        <ThemeToggle />

        <button onClick={() => {
            dispatch(addUser({ id: 2, name: 'Tom'} ))
        }}>Добавить юзера</button>
        <button
        onClick={() => {
            dispatch(editUser({id: 1, name: 'Harry'}))
        }}>Изменить юзера</button>
        <button onClick={() => {
            dispatch(removeUser(2))
        }}>Удалить юзера</button>
    </div> );
}

export default MainPage;
