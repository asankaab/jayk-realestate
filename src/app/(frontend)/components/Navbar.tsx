'use client'

import Image from 'next/image'
import { Heart } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import styles from './Navbar.module.css'
import Button from './Button'
import {
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
  useClerk,
  ClerkLoading,
  ClerkLoaded,
  UserAvatar,
} from '@clerk/nextjs'

const navLinks = [
  { href: '/properties', label: 'Properties' },
  { href: '/blog', label: 'Blog' },
  { href: '/about-us', label: 'Company' },
  { href: '/contact', label: 'Contact' },
]

// function ClerkModalManager() {
//   const searchParams = useSearchParams()
//   const clerk = useClerk()
//   const { user, isLoaded } = useUser()
//   const router = useRouter()

//   useEffect(() => {
//     if (isLoaded && !user) router.push('/')

//     if (isLoaded && !clerk.isSignedIn) {
//       if (searchParams.get('auth') === 'sign-in') {
//         clerk.openSignIn()
//       } else if (searchParams.get('auth') === 'sign-up') {
//         clerk.openSignUp()
//       }
//     }
//   }, [searchParams, clerk, user, isLoaded])

//   return null
// }

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const { isSignedIn } = useUser()
  const clerk = useClerk()

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  const toggleMenu = () => {
    if (isOpen) {
      setIsOpen(false)
      setIsClosing(true)
      return
    }

    setIsClosing(false)
    setIsOpen(true)
  }

  const closeMenu = () => {
    if (!isOpen) return
    setIsOpen(false)
    setIsClosing(true)
  }

  return (
    <header className={styles.header}>
      <Suspense fallback={null}></Suspense>
      <nav className={styles.navbar}>
        <div className="wrapper">
          <div className={styles.navContent}>
            <div className={styles.leftSide}>
              <Link href="/" className={styles.logo} onClick={closeMenu}>
                <Image
                  src="/jayk-logo.svg"
                  alt="jayk logo"
                  width={80}
                  height={40}
                  loading="eager"
                />
              </Link>
              <div className={styles.navLinks}>
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className={styles.rightSide}>
              <div className={styles.buttonContainer}>
                <ClerkLoading>
                  <div className={styles.skeleton}></div>
                </ClerkLoading>
                <ClerkLoaded>
                  {!isSignedIn ? (
                    <>
                      <SignInButton mode="modal">
                        <Button size="small">Login</Button>
                      </SignInButton>
                      <SignUpButton mode="modal">
                        <Button size="small" color="accent">
                          Sign up
                        </Button>
                      </SignUpButton>
                    </>
                  ) : (
                    <UserButton>
                      <UserButton.MenuItems>
                        <UserButton.Link
                          label="Watchlist"
                          href="/watchlist"
                          labelIcon={<Heart size={16} />}
                        />
                        <UserButton.Link
                          label="Dashboard"
                          href="/dashboard"
                          labelIcon={
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              width="16"
                              height="16"
                            >
                              <rect x="3" y="3" width="7" height="7"></rect>
                              <rect x="14" y="3" width="7" height="7"></rect>
                              <rect x="14" y="14" width="7" height="7"></rect>
                              <rect x="3" y="14" width="7" height="7"></rect>
                            </svg>
                          }
                        />
                        <UserButton.Action label="manageAccount" />
                        <UserButton.Action label="signOut" />
                      </UserButton.MenuItems>
                    </UserButton>
                  )}
                </ClerkLoaded>
              </div>
            </div>
            <button
              type="button"
              className={`${styles.hamburger} ${isOpen ? styles.hamburgerOpen : ''}`}
              onClick={toggleMenu}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {/* Hamburger Icon */}
              <div></div>
              <div></div>
              <div></div>
            </button>
          </div>
        </div>
        <div
          id="mobile-navigation"
          aria-hidden={!isOpen}
          inert={!isOpen}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && isClosing) setIsClosing(false)
          }}
          className={`${styles.mobileNav} ${isOpen ? styles.mobileNavOpen : ''} ${isClosing ? styles.mobileNavClosing : ''}`}
        >
          <div className={`${styles.mobileNavContent} wrapper`}>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={toggleMenu}>
                {link.label}
              </Link>
            ))}
            <div className={styles.buttonContainer}>
              <ClerkLoading>
                <div className={styles.skeleton}></div>
              </ClerkLoading>
              <ClerkLoaded>
                {!isSignedIn ? (
                  <div style={{ display: 'flex', gap: '.5rem', width: '100%', height: '2.5rem' }}>
                    <SignInButton mode="modal">
                      <Button style={{ width: '100%' }} size="small" onClick={toggleMenu}>
                        Login
                      </Button>
                    </SignInButton>
                    <SignUpButton mode="modal">
                      <Button
                        style={{ width: '100%' }}
                        size="small"
                        color="accent"
                        onClick={toggleMenu}
                      >
                        Sign up
                      </Button>
                    </SignUpButton>
                  </div>
                ) : (
                  <div className={styles.userProfileContainer}>
                    <Button href="/watchlist" size="small" onClick={closeMenu}>
                      My Watchlist
                    </Button>
                    <Button
                      style={{ width: '100%', marginBottom: '0.5rem' }}
                      size="small"
                      color="primary"
                      href="/dashboard"
                      onClick={closeMenu}
                    >
                      Dashboard
                    </Button>
                    <div
                      style={{
                        display: 'flex',
                        gap: '1rem',
                        width: '100%',
                        alignItems: 'center',
                      }}
                    >
                      <div style={{ flexShrink: 0, display: 'flex' }}>
                        <UserAvatar />
                      </div>
                      <Button
                        style={{ width: '100%' }}
                        size="small"
                        fill="outlined"
                        onClick={() => {
                          clerk.openUserProfile()
                        }}
                      >
                        Manage Account
                      </Button>
                      <Button
                        style={{ width: '100%' }}
                        size="small"
                        color="accent"
                        onClick={() => {
                          clerk.signOut()
                          toggleMenu()
                        }}
                      >
                        Sign Out
                      </Button>
                    </div>
                  </div>
                )}
              </ClerkLoaded>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
