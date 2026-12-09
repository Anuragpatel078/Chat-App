/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useEffect, useState } from "react"
import axios from "axios"
import toast from "react-hot-toast"
import { io } from "socket.io-client"

export const AuthContext = createContext(null)

const backendUrl = import.meta.env.VITE_BACKEND_URL
axios.defaults.baseURL = backendUrl

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"))
  const [authUser, setAuthUser] = useState(null)
  const [onlineUsers, setOnlineUsers] = useState([])
  const [socket, setSocket] = useState(null)

  const connectSocket = useCallback(
    (userData) => {
      if (!userData || socket?.connected) return

      const newSocket = io(backendUrl, {
        query: { userId: userData._id },
      })

      newSocket.on("connect", () => {
        setSocket(newSocket)
      })

      newSocket.on("onlineUsers", (userIds) => {
        setOnlineUsers(userIds)
      })
    },
    [socket]
  )

  const checkAuth = useCallback(async () => {
    try {
      const { data } = await axios.get("/api/auth/check")
      if (data.success) {
        setAuthUser(data.user)
        connectSocket(data.user)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }, [connectSocket])

  const login = async (state, credentials) => {
    try {
      const { data } = await axios.post(`/api/auth/${state}`, credentials)
      if (data.success) {
        setAuthUser(data.userData)
        setToken(data.token)
        localStorage.setItem('token', data.token)
        axios.defaults.headers.common['token'] = data.token
        connectSocket(data.userData)
        toast.success(data.message)
        return true
      }
      toast.error(data.message)
      return false
    } catch (error) {
      toast.error(error.message)
      return false
    }
  }

  const logout = async () => {
    localStorage.removeItem("token")
    setToken(null)
    setAuthUser(null)
    setOnlineUsers([])
    delete axios.defaults.headers.common["token"]
    toast.success("logged out successfully")
    socket?.disconnect()
  }

  const updateProfile = async (body) => {
    try {
      const { data } = await axios.put("/api/auth/update-profile", body)
      if (data.success) {
        setAuthUser(data.user)
        toast.success("profile updated successfully")
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    const initializeAuth = async () => {
      if (!token) {
        delete axios.defaults.headers.common["token"]
        return
      }

      axios.defaults.headers.common["token"] = token
      await checkAuth()
    }

    initializeAuth()
  }, [token, checkAuth])

  const value = {
    authUser,
    onlineUsers,
    socket,
    axios,
    login,
    updateProfile,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

