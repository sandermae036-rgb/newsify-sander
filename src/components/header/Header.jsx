import React from 'react'
import newsifyLogo from '../../assets/newsifyLogo.svg'

export default function Header() {
    return (
        <>
            <header>
                <figure>
                    <img src={newsifyLogo} alt="newsify" />
                </figure>

                <h1>
                    Newsify
                </h1>
            </header>
        </>
    )
}
