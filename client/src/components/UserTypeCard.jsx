function UserTypeCard({ title, description, icon, accent, onSelect }) {
  const classes = ['user-type'];
  if (accent) classes.push('user-type-accent');

  return (
    <button className={classes.join(' ')} type="button" onClick={onSelect}>
      <img src={icon} alt={title} className="user-icon" />
      <div className="user-copy">
        <div className="user-title">{title}</div>
        <div className="user-desc">{description}</div>
      </div>
    </button>
  );
}

export default UserTypeCard;
