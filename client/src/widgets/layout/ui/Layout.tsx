import { useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Button, Typography, Box } from "@mui/material";
import { useAppDispatch, useAppSelector } from "@/app/store";
import { checkAuthThunk, logoutThunk } from "@/features/auth";

function Layout() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const user = useAppSelector((state) => state.auth.user);

    useEffect(() => {
        dispatch(checkAuthThunk());
    }, [dispatch]);

    const handleLogout = async () => {
        await dispatch(logoutThunk());
        navigate('/auth');
    };

    return (
        <>
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    p: 1,
                    borderBottom: 1,
                    borderColor: 'divider',
                    flexWrap: 'wrap',
                }}
            >
                <NavLink to={'/'}>Main</NavLink>
                <NavLink to={'/useReducer'}>useReducer</NavLink>
                <NavLink to={'/posts'}>Posts</NavLink>
                <NavLink to={'/memo'}>Memo</NavLink>
                <NavLink to={'/basicFormValidation'}>basicFormValidation</NavLink>
                <NavLink to={'/flappy'}>Flappy Bird</NavLink>
                <NavLink to={'/chat'}>Chat</NavLink>

                <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 1 }}>
                    {user ? (
                        <>
                            <Typography variant="body2" color="text.secondary">
                                {user.login}
                            </Typography>
                            <Button size="small" variant="outlined" onClick={handleLogout}>
                                Выйти
                            </Button>
                        </>
                    ) : (
                        <NavLink to={'/auth'}>Войти</NavLink>
                    )}
                </Box>
            </Box>
            <Outlet />
        </>
    );
}

export default Layout;
