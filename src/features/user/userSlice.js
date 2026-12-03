import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

// THEMES
const themes = {
    winter: 'winter',
    dracula: 'dracula'
}

const getUserFromLocalStorage = () => {
    return JSON.parse(localStorage.getItem('user')) || null;
}

const getThemeFromLocalStorage = () => {
    const theme = localStorage.getItem('theme') || themes.winter;
    // SETTING HTML ATTRIBUTE
    document.documentElement.setAttribute('data-theme', theme);

    return theme;
}

// USER SLICE
const initialState = {
    user: getThemeFromLocalStorage(),
    theme: getThemeFromLocalStorage(),
}

const userSlice = createSlice({
    name: 'user',
    initialState: initialState,
    reducers: {
        loginUser: (state, action) => {
            const user = { ...action.payload.user, token: action.payload.jwt };
            state.user = user;
            localStorage.setItem('user', JSON.stringify(user));
        },
        logoutUser: (state) => {
            state.user = null;
            localStorage.removeItem('user');
            toast.success('Logged out successfuly');
        },
        toggleTheme: (state) => {
            const { dracula, winter } = themes;
            state.theme = state.theme === dracula ? winter : dracula;
            // SETTING HTML ATTRIBUTE
            document.documentElement.setAttribute('data-theme', state.theme);

            localStorage.setItem('theme', state.theme);
        },
    }
})

export const { loginUser, logoutUser, toggleTheme } = userSlice.actions;

export default userSlice.reducer;