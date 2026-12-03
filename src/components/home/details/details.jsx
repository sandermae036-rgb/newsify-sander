import { IoIosArrowForward } from 'react-icons/io';
import './details.scss'
import { /*useEffect,*/ useState } from 'react';
import newsifyLogo from '../../../assets/newsifyLogo.svg'
import Swiper from './swiper.jsx';
import Fetch from '../../../fetch.jsx';

export default function Details({ topic, index, setArchived, archived }) {
    const [thisFetch, setThisFecth] = useState(null)

    // useEffect(() => {
    //     if (thisFetch !== null) {
    //         console.log(thisFetch.response.docs)
    //     }
    // }, [thisFetch])

    return (
        <>

            {/* fetching the objects */}
            <Fetch setThisFecth={setThisFecth} topic={topic} />

            {/* displaying the details for this topic */}
            <details className={topic} key={index}>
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
                                <Swiper key={index} data={data} setArchived={setArchived} topic={topic} archived={archived} />
                            )
                        })}
                    </ul>
                </div>
            </details>
        </>
    )
}