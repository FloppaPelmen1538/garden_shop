import gardeners from '../../assets/images/discount-gardeners.webp';
import { useSendDiscountRequestMutation } from '../../store/shopApi';
import { CustomerForm } from '../CustomerForm';
import styles from './DiscountBanner.module.css';

export function DiscountBanner() {
  const [sendDiscountRequest, { isSuccess }] = useSendDiscountRequestMutation();

  return (
    <section className={styles.banner}>
      <h2 className="page-title">5% off on the first order</h2>
      <div className={styles.content}>
        <img src={gardeners} alt="" className={styles.picture} loading="lazy" />
        <div className={styles.form}>
          <CustomerForm
            onSubmit={(values) => sendDiscountRequest(values).unwrap()}
            actionLabel="Get a discount"
            completedLabel="Request Submitted"
            submitted={isSuccess}
            variant="promo"
          />
        </div>
      </div>
    </section>
  );
}
