import { NavLink } from 'react-router'

export default function FooterLink({ linkTo, icon, to }) {
    return (
        <NavLink to={to} className={({ isActive }) => 'link--' + linkTo + (isActive ? ' active' : '')}>
            <div className={'link--' + linkTo}>
                {icon}

                <h2>
                    {linkTo}
                </h2>
            </div>
        </NavLink>
    )
}
