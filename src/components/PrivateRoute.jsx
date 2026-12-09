import { Navigate, Outlet } from "react-router"

function PrivateRoute({token}){
  const isAuth = Boolean(token)
  return isAuth ? <Outlet/> : <Navigate to='/login' replace />

}

export default PrivateRoute