import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",
    initialState: {
        users: JSON.parse(localStorage.getItem("users")) || [],
        loggedInUser: JSON.parse(localStorage.getItem("loggedInUser")) || null,
        error: null,
    },
    reducers: {
        registerUser: (state, action) => {
            const { email, password } = action.payload;

            const emailExist = state.users.some((u) => u.email === email);
            if (emailExist) {
                state.error = "Email sudah terdaftar";
                return;
            }

            const newUser = { email, password };
            state.users.push(newUser);
            state.loggedInUser = newUser;

            localStorage.setItem("users", JSON.stringify(state.users));
            localStorage.setItem("loggedInUser", JSON.stringify(newUser));
        },

        login: (state, action) => {
            const { email, password } = action.payload;

            const user = state.users.find(
                (u) => u.email === email && u.password === password
            );

            if (user) {
                state.loggedInUser = user;
                localStorage.setItem("loggedInUser", JSON.stringify(user));
            } else {
                state.error = "Email atau password salah";
            }
        },

        logout: (state) => {
            state.loggedInUser = null;
            localStorage.removeItem("loggedInUser");
            console.log(state.loggedInUser)
        },

        loginSuccess: (state, action) => {
            state.users = action.payload;
            state.error = null;
        },

    },
});

export const { registerUser, login, logout, loginSuccess } = authSlice.actions;
export default authSlice.reducer;
