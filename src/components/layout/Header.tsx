import { useEffect, useRef } from "react";
import { Link } from 'react-router-dom'
import rbn from '../../assets/logo.svg'
import Logo from '../../assets/HANWAG_Logo_small_Box_rgb.png'
import { HeaderLanguageSelector } from './HeaderLanguageSelector'
import Gnb from './Gnb'
import HeaderSearch from './HeaderSearch'
import { useHeaderScroll } from '../../hooks/useHeaderScroll.js'
import { useHambergerToggle } from "../../hooks/useHamburgerToggle.js"


const Header = () => {

    const headerRef = useRef(null);   
    const mobileMenuRef = useRef(null);
    const mobileMenuBackdropRef = useRef(null);  

    useHeaderScroll(headerRef);

    const { isMobileMenuOpen, toggleMobileMenu } = useHambergerToggle(
        mobileMenuRef,
        mobileMenuBackdropRef,
    );

    useEffect(() => {

    },[])

  return (
    <header className="header" ref={headerRef}>       
        <div className="header__top">            
            <div className="gnb__logo">
                <Link to="/"><img src={rbn} alt="HANWAG STORIES" /></Link>              
            </div>
            <button 
                type="button" 
                aria-label="모바일 메뉴 열기" 
                className="hamburger-btn"
                aria-expanded={isMobileMenuOpen}
                onClick={toggleMobileMenu}
            >
                <span className="blind">메뉴</span>
                <span className="hamburger" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                </span>
            </button>
        </div>            
        <div className="header__middle">
            <h1 className="header__logo">
                <Link to="/"><img src={Logo} alt="hanwag subce 1921" /></Link>
            </h1>
            <nav className="header__nav">                
                <div className="gnb__wrap">
                    <Gnb />
                </div>
            </nav> 
            <div className="header__utils">
                <HeaderSearch />
                <div className="global">
                    <HeaderLanguageSelector />
                </div>               
            </div>
        </div>
        <aside 
            className="mobile-menu"
            ref={mobileMenuRef}
        >               
            <nav role="navigation" aria-label="모바일 내비게이션">
                <Gnb />
            </nav>
        </aside>
        <div
            ref={mobileMenuBackdropRef}
            className="mobile-menu-backdrop"
            aria-hidden={!isMobileMenuOpen}
        ></div>
    </header>
  )
}

export default Header