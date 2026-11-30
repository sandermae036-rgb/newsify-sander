export default function FooterLink({ linkTo, icon }) {
    return (
        <>
            <div className={'link--' + linkTo}>
                {icon}

                <h2>
                    {linkTo}
                </h2>
            </div>
        </>
    )
}
