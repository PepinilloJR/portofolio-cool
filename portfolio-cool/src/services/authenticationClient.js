export class AuthenticationClient {
    constructor(hostname, port) {
        this.hostname = hostname
        this.port = port
    }    

    async login(username, password) { 
        const token = await this.getAuthToken(username, password)
        if (token) {
            Window.localStorage.setItem('authToken', token)
            return true
        } else {
            return false
        }

    }

    async getAuthToken(username, password) {  
        try {  
            const request = await fetch(`http://${this.hostname}:${this.port}/auth/generateToken`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            })

            const response = await request.json()
            return response.token

        } catch (e) {
            console.log("getAuthToken failed!")
        }

    }
}