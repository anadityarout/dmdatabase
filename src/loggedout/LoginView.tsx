// @ts-nocheck
import React from 'react';
import { LoginUser } from '../network/User';
import { ErrorView } from '../assets/ErrorView';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

export const LoginView = (props) => {
    const username = React.useRef(null);
    const password = React.useRef(null);
    const checkbox = React.useRef(null);

    const [message, setMessage] = React.useState(null);
    const [showPassword, setShowPassword] = React.useState(false);

    const login = (e) => {
        LoginUser(
            username.current.value,
            password.current.value,
            checkbox.current.checked
        )
            .then(result => {
                if (!result.userId) {
                    throw Error("No user id");
                }

                props.setNewUser(
                    result.loginToken,
                    result.userId,
                    result.newUser,
                    result.admin
                );
            })
            .catch(error => {
                const additionalMessage =
                    " Maybe username already exists.";

                setMessage(
                    "Failed to login." +
                    (checkbox.current.checked ? additionalMessage : "")
                );

                console.log(error);
            });
    };

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                padding: 48
            }}
        >
            <input
                ref={username}
                style={{
                    height: 36,
                    fontSize: 24
                }}
                placeholder="Username"
                type="email"
            />

            <div style={{ height: 10 }} />

            {/* Password Field with Eye Icon */}
            <div style={{ position: "relative" }}>
                <input
                    ref={password}
                    style={{
                        height: 36,
                        fontSize: 24,
                        width: "100%",
                        paddingRight: "45px",
                        boxSizing: "border-box"
                    }}
                    placeholder="Password"
                    type={showPassword ? "text" : "password"}
                />

                <span
                    onClick={() =>
                        setShowPassword(!showPassword)
                    }
                    style={{
                        position: "absolute",
                        right: "15px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        cursor: "pointer",
                        fontSize: "20px",
                        color: "#555"
                    }}
                >
                    {showPassword ? (
                        <FaEyeSlash />
                    ) : (
                        <FaEye />
                    )}
                </span>
            </div>

            <div style={{ height: 30 }} />

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between"
                }}
            >
                <button
                    onClick={login}
                    style={{
                        height: 36,
                        width: "20%",
                        fontSize: 16,
                        fontWeight: "bold"
                    }}
                >
                    Login
                </button>

                <div
                    style={{
                        justifyContent: "center",
                        alignContent: "center"
                    }}
                >
                    <input
                        ref={checkbox}
                        style={{
                            width: "20px",
                            height: "20px"
                        }}
                        type="checkbox"
                    />

                    <label style={{ fontSize: "20px" }}>
                        New user
                    </label>
                </div>
            </div>

            <ErrorView message={message} />
        </div>
    );
};