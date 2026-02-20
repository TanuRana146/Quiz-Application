import React, { useEffect } from 'react'
import { navbarStyles } from '../assets/dummystyles';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Award, LogIn, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';



const Navbar=({logoSrc})=>{
    const navigate=useNavigate();
    const[loggedIn,setLoggedIn]=useState(false);
    const[menuOpen,setMenuOpen]=useState(false);

    // useeffect hook  to show the login state change
      useEffect(() => {
    try {
      const u = localStorage.getItem("authToken");
      setLoggedIn(!!u);
    } catch (e) {
      setLoggedIn(false);
    }

    const handler = (ev) => {
      const detailUser = ev?.detail?.user ?? null;
      setLoggedIn(!!detailUser);
    };
    window.addEventListener("authChanged", handler);

    return () => window.removeEventListener("authChanged", handler);
  }, []);

    // LOGOUT FUNCTION 
const handleLogout=()=>{
    try{
        localStorage.removeItem('authToken')
        localStorage.clear()
    }
    catch(e){
        // ignore all the error that accours during logout here

    }
    window.dispatchEvent(
        new CustomEvent('authChanged',{detail:{user:null}})
    );
    setMenuOpen(false);
    try{
        navigate('/login')
    }
    catch(e){
window.location.href='/login' //incase of any error it will  return again to login page
    }

};


    return(
       <nav className={navbarStyles.nav}>
        <div
        style={{
            backgroundImage:navbarStyles.decorativePatternBackground,
        }}
        
        className={navbarStyles.decorativePattern}>
             </div>
<div className={navbarStyles.bubble1}></div>
<div className={navbarStyles.bubble2}></div>
<div className={navbarStyles.bubble3}></div>
<div className={navbarStyles.container}>
    <div className={navbarStyles.logoContainer}>
        <Link to="/" className={navbarStyles.logoButton}>
            <div className={navbarStyles.logoInner}>
              <img
                src={
                  logoSrc ||
                  "https://yt3.googleusercontent.com/eD5QJD-9uS--ekQcA-kDTCu1ZO4d7d7BTKLIVH-EySZtDVw3JZcc-bHHDOMvxys92F7rD8Kgfg=s900-c-k-c0x00ffffff-no-rj"
                }
                alt="QuizMaster logo"
                className={navbarStyles.logoImage}
              />
            </div>
          </Link>

    </div>
    <div className={navbarStyles.titleContainer} >
        <div className={navbarStyles.titleBackground}>
            <h1 className={navbarStyles.titleText}>QUIZ APPLICATION</h1>

        </div>

    </div>
<div className={navbarStyles.desktopButtonsContainer}>
    <div  className={navbarStyles.spacer}>  </div>
<NavLink to='/result' className={navbarStyles.resultsButton}>
<Award className={navbarStyles.buttonIcon}></Award>
My result

</NavLink>
{loggedIn ?(
    <button onClick={handleLogout} className={navbarStyles.logoutButton}>
        <LogOut className={navbarStyles.buttonIcon}/>
        Logout
    </button>
):(
    <NavLink to='/login' className={navbarStyles.loginButton}>
        <LogIn className={navbarStyles.buttonIcon}/>
        Login

    </NavLink>
)}
  

</div>

 <div className={navbarStyles.mobileMenuContainer}>
    <button onClick={()=>setMenuOpen((s)=>!s)} 
    className={navbarStyles.menuToggleButton}>
        {menuOpen ? ( 
<X className={navbarStyles.menuIcon}></X>
        ):(
            <Menu className={navbarStyles.menuIcon}></Menu>
        )}
    </button>
    {menuOpen &&(
        <div className={navbarStyles.mobileMenuIcon}>
            <ul className={navbarStyles.mobileMenuList}>
                <li>
                    <NavLink to='/result' className={navbarStyles.mobileMenuItem} onClick={()=>setMenuOpen(false)}>
                    <Award className={navbarStyles.mobileMenuIcon}></Award>
                    My result
                    </NavLink>
                </li>

                {loggedIn ?(
                    <li>
                        <button type='button' onClick={handleLogout} className={navbarStyles.mobileMenuItem}>
                            <LogOut className={navbarStyles.mobileMenuIcon}></LogOut>
                             Logout
                        </button>
                    </li>
                ):(
                    <li>
                        <NavLink to='/login' className={navbarStyles.mobileMenuIcon} onClick={()=>setMenuOpen(false)}>
                        <LogIn className={navbarStyles.mobileMenuIcon}></LogIn>
                        Login

                        </NavLink>
                    </li>
                )}
            </ul>

        </div>
    )}

</div>  
</div>

       </nav>
    )
}
export default Navbar;