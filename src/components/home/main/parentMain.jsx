import { useState } from 'react'
import Details from './details/details'

export default function ParentMain() {

    const [topics, setTopics] = useState(["EUROPE", "HEALTH", "SPORT", "BUSINESS", "TRAVEL"])

    return (
        <>
            <main>

                {topics.map((topic, index) => {
                    return (
                        <Details topic={topic} index={index} key={index} />
                    )
                })}

            </main>
        </>
    )
}