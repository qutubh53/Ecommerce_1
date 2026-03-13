import { SignedIn, SignedOut } from "@clerk/clerk-react"
import { Navigate } from "react-router-dom";

const CheckRoute = ({children}) => {
  return (
    <div>
      <SignedIn>
        {children}
      </SignedIn>
      <SignedOut>
        <Navigate to={'/'} />
      </SignedOut>
    </div>
  )
}

export default CheckRoute