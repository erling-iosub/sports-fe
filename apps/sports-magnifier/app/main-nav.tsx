import styles from './main-nav.module.scss'
import NavLinkButton from "./components/nav-link-button";

export function MainNav() {
  return (
    <nav className={styles.nav}>
      <NavLinkButton title="Home" isRoot={true}/>
      <NavLinkButton title="admin"/>
      <NavLinkButton title="about"/>
    </nav>
  );
}
