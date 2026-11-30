import { TfiHome } from 'react-icons/tfi'
import FooterLink from './link'
import { CiBookmark, CiStar } from 'react-icons/ci'
import { HiOutlineCog } from 'react-icons/hi'
import './footer.scss'

export default function Footer() {
    return (
        <footer>
            <FooterLink linkTo={"Home"} icon={<TfiHome />} />
            <FooterLink linkTo={"Archive"} icon={<CiBookmark />} />
            <FooterLink linkTo={"Popular"} icon={<CiStar />} />
            <FooterLink linkTo={"Settings"} icon={<HiOutlineCog />} />
        </footer>
    )
}
