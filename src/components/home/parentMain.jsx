import Details from './details/details'

export default function ParentMain({ preference, setArchived, archived }) {

    return (
        <>
            <main>
                {preference.map((preference, index) => {
                    if (preference.state == true) {
                        return (
                            <Details topic={preference.topicName} index={index} key={index} setArchived={setArchived} archived={archived} />
                        )
                    } else {
                        return (
                            <p className={preference.topicName + ' TurnedOff'}>
                                {"the topic " + preference.topicName + " is Turned off, go to settings to turn it on again"}
                            </p>
                        )
                    }
                })}

            </main>
        </>
    )
}