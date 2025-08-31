import NavBar from "../component/Navbar/page";

import { ReactNode } from "react";

export default function Authlayout({ children }: { children: ReactNode }) {
    return <div>
        <NavBar />
        {children}
    </div>
}