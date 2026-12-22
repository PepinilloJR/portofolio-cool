export class AuthenticationClient {
    constructor(hostname, port) {
        this.hostname = hostname
        this.port = port
    }

    async login(username, password) {
        const token = await this.getAuthToken(username, password)
        if (token) {
            localStorage.setItem('authToken', token)
            return true
        } else {
            return false
        }

    }

    async register(username, password) {
        try {
            const request = await fetch(`http://${this.hostname}:${this.port}/auth/addNewUser`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            })

            const response = await request.text()
            console.log("register response: ", response)
            return response

        } catch (e) {
            console.log("register failed!")
            console.error(e)
        }
    }

    async getAuthToken(username, password) {
        try {
            await this.requestCsrfToken() // Request CSRF token before sending login request

            const request = await fetch(`http://${this.hostname}:${this.port}/auth/generateToken`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "X-XSRF-TOKEN": `${await this.getCsrfToken()}`
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            })

            const response = await request.json()
            await this.requestCsrfToken() // Request CSRF token after successful login
            return response.token

        } catch (e) {
            console.log("getAuthToken failed!")
            console.error(e)
        }

    }

    async requestCsrfToken() {
        const response = await fetch(
            `http://${this.hostname}:${this.port}/auth/csrf`,
            {
                method: "GET",
                credentials: "include"
            }
        );

        if (!response.ok) {
            throw new Error("CSRF token FAILED");
        }

        return await response.json();
    }

        getCsrfToken() {
        const cookie = document.cookie
            .split("; ")
            .find(row => row.startsWith("XSRF-TOKEN="));

        return cookie
            ? decodeURIComponent(cookie.substring("XSRF-TOKEN=".length))
            : null;
    }
}