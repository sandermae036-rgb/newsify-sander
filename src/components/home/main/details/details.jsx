import { IoIosArrowForward } from 'react-icons/io';
import '../details/details.scss'
import Fetch from './fetch.jsx'
import { useEffect, useState } from 'react';
import newsifyLogo from '../../../../assets/newsifyLogo.svg'
import Swiper from './swiper.jsx';

export default function Details({ topic, index }) {
    const [thisFetch, setThisFecth] = useState(null)

    useEffect(() => {
        if (thisFetch !== null) {
            console.log(thisFetch.response.docs)
        }
    }, [thisFetch])



    function handleToggle(event) {
        const element = event.target
        const openheight = element.scrollHeight
    }

    return (
        <>
            {/* fetching this topic */}
            < Fetch setThisFecth={setThisFecth} topic={topic} />

            {/* displaying the details for this topic */}
            <details className={topic} onToggle={handleToggle} key={index}>
                <summary>
                    <figure>
                        <img src={newsifyLogo} alt="newsify" />
                        <p>{topic}</p>
                    </figure>

                    <IoIosArrowForward className='indicaterArrow' />
                </summary>
                <div className="detail--content">
                    <ul>
                        {thisFetch && thisFetch.response.docs.map((data, index) => {
                            return (
                                <Swiper key={index} data={data} />
                            )
                        })}
                    </ul>
                </div>
            </details>
        </>
    )
}