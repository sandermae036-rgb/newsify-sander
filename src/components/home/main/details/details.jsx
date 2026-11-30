import { IoIosArrowForward } from 'react-icons/io';
import '../details/details.scss'
import Fetch from './fetch.jsx'
import { useState } from 'react';
import newsifyLogo from '../../../../assets/newsifyLogo.svg'

export default function Details({ topic, index }) {
    const [thisFetch, setThisFecth] = useState(null)


    function handleToggle(event) {
        const element = event.target
        const openheight = element.scrollHeight
        console.log(openheight);
    }

    return (
        <>
            {/* fetching this topic */}
            < Fetch setThisFecth={setThisFecth} topic={topic} />

            {/* displaying the details for this topic */}
            <details className={topic} onToggle={handleToggle}>
                <summary>
                    <figure>
                        <img src={newsifyLogo} alt="newsify" />
                        <p>{topic}</p>
                    </figure>

                    <IoIosArrowForward className='indicaterArrow' />
                </summary>
                <div className="detail--content"></div>
            </details>
        </>
    )
}