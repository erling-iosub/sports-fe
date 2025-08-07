import SimpleButton from "./components/simple-button";
import styles from './app.module.scss';


export function App() {
  return (
    <div className={styles.pageContainer}>

      <div className={styles.heroSection}>
        <h1> Hero Section </h1>
      </div>

      <div className={styles.mainAreasContainer}>
        <div className={styles.mainAreaLeft}>
          <h2>Main Area Left</h2>
          <SimpleButton buttonTitle={"Button#1"}/>
          <SimpleButton buttonTitle={"Button#2"}/>
          <SimpleButton buttonTitle={"Button#3"}/>
        </div>

        <div className={styles.mainAreaRight}>
          <h2>Main Area Right</h2>
          <SimpleButton buttonTitle={"Button#1"}/>
          <SimpleButton buttonTitle={"Button#2"}/>
          <SimpleButton buttonTitle={"Button#3"}/>
        </div>
      </div>

      <div className={styles.bottomSection}>
        <h2>Bottom Section</h2>
        <SimpleButton buttonTitle={"Button#1"}/>
        <SimpleButton buttonTitle={"Button#2"}/>
        <SimpleButton buttonTitle={"Button#3"}/>
      </div>
    </div>
  )
    ;
}

export default App;
