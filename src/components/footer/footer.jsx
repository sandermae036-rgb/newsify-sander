import { TfiHome } from 'react-icons/tfi'
import FooterLink from './link'
import { CiBookmark, CiStar } from 'react-icons/ci'
import { HiOutlineCog } from 'react-icons/hi'
import './footer.scss'

export default function Footer() {

    return (
        <footer>

            <FooterLink linkTo={"Home"} to="/" icon={<TfiHome />} />
            <FooterLink linkTo={"Archive"} to="/archive" icon={<CiBookmark />} />
            <FooterLink linkTo={"Popular"} to="/popular" icon={<CiStar />} />
            <FooterLink linkTo={"Settings"} to="/settings" icon={<HiOutlineCog />} />
        </footer>
    )
}
