import './swiper.scss'
import { CiBookmark } from 'react-icons/ci'
import { useEffect, useRef, useState } from "react";

export default function Swiper({ data }) {


    const [startXValue, setStartXValue] = useState(null)
    const [endXValue, setEndXValue] = useState(null)
    const [button, setButton] = useState(() => localStorage.getItem("buttonState") === "true")

    const target = useRef(null)
    const save = useRef(null)

    const affectedObject = target.current

    // touch start
    function handleTouchStart(event) {

        const startPosition = event.touches[0].screenX

        setStartXValue(startPosition)
    }



    // touch end
    function handleTouchEnd(event) {

        if (endXValue != null) {

            const endPosition = event.changedTouches[0].screenX

            const inRangeOf = startXValue - endPosition

            if (inRangeOf < -100) {
                setEndXValue(null)

                affectedObject.style.transform = `translateX(${0}%)`
            }

        } else {

            const endPosition = event.changedTouches[0].screenX

            const inRangeOf = startXValue - endPosition

            if (inRangeOf > 100) {
                setEndXValue(105)

                affectedObject.style.transform = `translateX(-${20}%)`
            }
        }
    }



    function handleBookMark() {
        if (button === false) {
            setButton(true)
            localStorage.setItem("buttonState", true)
        } else {
            setButton(false)
            localStorage.setItem("buttonState", false)
        }

    }



    return (
        <>
            <li>
                <div className='swiper'
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}

                    ref={target}
                >
                    <figure className='swiperIllustration'>
                        <img src={data.multimedia.thumbnail.url} alt={data.multimedia.caption} />
                    </figure>

                    <div className='swipperContent'>
                        <h3>
                            {data.headline.print_headline}
                        </h3>

                        <p>
                            {data.abstract}
                        </p>
                    </div>

                    <div className='save'
                        onClick={handleBookMark}

                        ref={save}
                    >
                        <CiBookmark />
                    </div>
                </div>
            </li>
        </>
    )
}

