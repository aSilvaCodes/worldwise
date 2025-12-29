import styles from "./CountryItem.module.css";
import { flagemojiToPNG } from "./FlagEmoji";

function CountryItem({ country }) {
  const { emoji } = country;

  return (
    <li className={styles.countryItem}>
      <span>{flagemojiToPNG(emoji)}</span>
      <span>{country.country}</span>
    </li>
  );
}

export default CountryItem;
