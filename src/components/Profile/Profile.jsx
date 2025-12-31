import css from "./Profile.module.css";

function Profile({ name, tag, location, image, stats }) {
  return (
    <div className={css.container}>
      <div className={css.mainInfo}>
        <img src={image} alt="User avatar" className={css.avatar} />
        <p className={css.name}>{name}</p>
        <p className={css.tag}>@{tag}</p>
        <p className={css.location}>{location}</p>
      </div>

      <ul className={css.statsList}>
        <li>
          <span>Followers</span>
          <span className={css.statsNum}>{stats.followers}</span>
        </li>
        <li>
          <span>Views</span>
          <span className={css.statsNum}>{stats.views}</span>
        </li>
        <li>
          <span>Likes</span>
          <span className={css.statsNum}>{stats.likes}</span>
        </li>
      </ul>
    </div>
  );
}

export default Profile;
