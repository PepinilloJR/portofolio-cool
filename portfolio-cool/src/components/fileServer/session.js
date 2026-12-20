import { useRef } from "react"
import { AuthenticationClient } from "../services/fileServerClient"
function LoginMenu () {

    const [authClient, setAuthClient] = 
    useState(
        new AuthenticationClient(process.env.REACT_APP_FILESERVER_IP,
            process.env.REACT_APP_FILESERVER_PORT)
    )


    const userNameRef = useRef()
    const passwordRef = useRef()

    const onLogin = () => {
        authClient.login(userNameRef.current.value, passwordRef.current.value)
    }

    return <div>
        <input type="text" placeholder="Username" ref={userNameRef} />    
        <input type="password"  placeholder="Password" ref={passwordRef} />
        <button onClick={onLogin}>Login</button>
    </div>
}