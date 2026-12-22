import { useRef, useState, useContext } from "react"
import  { AuthenticationClient } from "../../services/authenticationClient"
import { ftpContext } from "../../context/context"
import "./session.css"
export function LoginMenu () {

    const {loggedIn, setLoggedIn} = useContext(ftpContext)

    const [authClient, setAuthClient] = 
    useState(
        new AuthenticationClient(process.env.REACT_APP_FILESERVER_IP,
            process.env.REACT_APP_FILESERVER_PORT)
    )


    const userNameRef = useRef()
    const passwordRef = useRef()

    const onLogin = async () => {
        setLoggedIn(await authClient.login(userNameRef.current.value, passwordRef.current.value))
    }

    const onRegister = () => {
        authClient.register(userNameRef.current.value, passwordRef.current.value)
    }

    return loggedIn ? <></> :  
    <div className="loginContainer">
        <div className="loginBox">
        <h4 className="loginTitle">Login to access the file server</h4>
        <input className="loginInput" type="text" placeholder="Username" ref={userNameRef} />    
        <input className="loginInput" type="password" placeholder="Password" ref={passwordRef} />
        <button className="loginButton" onClick={onLogin}>Login</button>
        <p className="loginSubtitle">Don't have an account? ask for one! <a href="mailto:pepinillosverdes86@gmail.com">pepinillosverdes86@gmail.com</a> </p>

        </div>
    </div>
}