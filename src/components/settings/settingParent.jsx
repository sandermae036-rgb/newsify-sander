import '../settings/slider.scss'
import '../settings/setting.scss'

export default function SettingParent({ preference, setPreference }) {

    function handleClick(topicName) {
        setPreference((current) =>
            current.map((item) =>
                item.topicName === topicName
                    ? { ...item, state: !item.state }
                    : item
            )
        )
    }

    return (
        <>
            <main>
                <h2>
                    Settings
                </h2>

                <p>
                    Categories
                </p>

                <div className="settingContent">
                    <ul>
                        {preference.map((preference, index) => {
                            return (
                                <li key={index}>
                                    <div className={"settingContent__preference " + preference.topicName}>
                                        <h3>
                                            {preference.topicName}
                                        </h3>


                                        <label className="switch">
                                            <input
                                                type="checkbox"
                                                checked={preference.state}
                                                onChange={() => handleClick(preference.topicName)}
                                            />
                                            <span className="slider round"></span>
                                        </label>
                                    </div>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </main>
        </>
    )
}
