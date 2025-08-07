import {NavLink} from "react-router";
import styles from "../main-nav.module.scss";

interface NavLinkButtonProps {
  title: string;
  isRoot?: boolean
}

export default function NavLinkButton({title, isRoot}: NavLinkButtonProps) {

  return !isRoot ? (
      <NavLink to={`/${title}`} className={styles.navLink}>
        {title}
      </NavLink>)
    : (
      <NavLink to="/" className={styles.navLink}>
        {title}
      </NavLink>)
}
