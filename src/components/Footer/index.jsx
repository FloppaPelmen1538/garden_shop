import map from '../../assets/images/contact-map.webp';
import instagram from '../../assets/icons/instagram.svg';
import whatsapp from '../../assets/icons/whatsapp.svg';
import styles from './Footer.module.css';

const mapLink =
  'https://www.google.com/maps/search/?api=1&query=Dubininskaya+Ulitsa+96+Moscow+Russia';

export function Footer() {
  return (
    <footer className={'container ' + styles.footer}>
      <h2 className="page-title">Contact</h2>
      <div className={styles.cards}>
        <div className={styles.card}>
          <h3>Phone</h3>
          <a className={styles.value} href="tel:+74993506604">
            +7 (499) 350-66-04
          </a>
        </div>
        <div className={styles.card}>
          <h3>Socials</h3>
          <div className={styles.socials}>
            <a href="https://www.instagram.com/" aria-label="Instagram">
              <img src={instagram} width="44" height="44" alt="" />
            </a>
            <a href="https://wa.me/74993506604" aria-label="WhatsApp">
              <img src={whatsapp} width="44" height="44" alt="" />
            </a>
          </div>
        </div>
        <div className={styles.card}>
          <h3>Address</h3>
          <a className={styles.value} href={mapLink}>
            Dubininskaya Ulitsa, 96, Moscow, Russia, 115093
          </a>
        </div>
        <div className={styles.card}>
          <h3>Working Hours</h3>
          <p className={styles.value}>24 hours a day</p>
        </div>
      </div>
      <a
        className={styles.map}
        href={mapLink}
        aria-label="Open the shop address in Google Maps"
      >
        <img
          src={map}
          alt="Map of the shop area in Moscow"
          width="1360"
          height="350"
          loading="lazy"
        />
      </a>
    </footer>
  );
}
