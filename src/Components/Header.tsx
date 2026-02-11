import { Link, useNavigate } from "react-router-dom"


export default function Header() {


    const Navigate = useNavigate()


    // Logout 
    const handleLogOut = () => {

        sessionStorage.clear()

        Navigate('/')

    }


    return (


        <>



            <header className="relative flex max-w-screen-xl flex-col overflow-hidden px-4 py-4 text-blue-900 md:mx-auto md:flex-row md:items-center">

                <Link to={"/Dashboard"} className="flex cursor-pointer items-center whitespace-nowrap text-2xl font-black">

                    Q Developers
                </Link>

                <input type="checkbox" className="peer hidden" id="navbar-open" />

                <label className="absolute top-5 right-7 cursor-pointer md:hidden" htmlFor="navbar-open">
                    <span className="sr-only">Toggle Navigation</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </label>


                <nav aria-label="Header Navigation" className="peer-checked:mt-8 peer-checked:max-h-56 flex max-h-0 w-full flex-col items-center justify-between overflow-hidden transition-all md:ml-24 md:max-h-full md:flex-row md:items-start">
                    <ul className="flex flex-col items-center space-y-2 md:ml-auto md:flex-row md:space-y-0">


                        <li className="font-bold md:mr-12"><Link to={'/allprojects'} >All Projects</Link></li>

                        <li className="md:mr-12">
                            <button className="rounded-full border-2 border-blue-900 px-6 py-1 text-blue-900 transition-colors hover:bg-blue-900 hover:text-white" onClick={handleLogOut}>Log Out</button>
                        </li>


                    </ul>
                </nav>

            </header>


        </>


    )
}
