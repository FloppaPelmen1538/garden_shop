import { ActionButton } from '../../components/ActionButton';
import four from '../../assets/icons/digit-four.svg';
import cactus from '../../assets/images/not-found-cactus.webp';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  return (
    <section className={'container ' + styles.page}>
      <div className={styles.graphic} aria-hidden="true">
        <img src={four} alt="" width="179" height="246" />
        <img
          className={styles.cactus}
          src={cactus}
          alt=""
          width="300"
          height="270"
        />
        <img src={four} alt="" width="179" height="246" />
      </div>
      <div className={styles.content}>
        <h1 className="page-title">Page Not Found</h1>
        <p>
          We’re sorry, the page you requested could not be found. Please go back
          to the homepage.
        </p>
        <ActionButton to="/">Go Home</ActionButton>
      </div>
    </section>
  );
}
