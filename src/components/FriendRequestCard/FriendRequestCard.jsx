import { Link } from "react-router";
import { Check, X } from "lucide-react";
import { formatDistanceToNow, format, parseISO } from "date-fns";
import Avatar from "../Avatar/Avatar";
import Button from "../Button/Button";
import style from "./FriendRequestCard.module.css";

function FriendRequestCard({
  name,
  avatarUrl,
  createdAt,
  processing,
  disabled = false,
  onAccept,
  onReject,
}) {
  const requestDate = parseISO(createdAt);

  return (
    <div className={style.request}>
      <Link
        to={`/users/${encodeURIComponent(name)}`}
        className={style.requester}
      >
        <Avatar src={avatarUrl} name={name} size={44} />

        <div className={style.info}>
          <span className={style.username}>{name}</span>

          <time
            className={style.timestamp}
            dateTime={createdAt}
            title={format(requestDate, "PPpp")}
          >
            {formatDistanceToNow(requestDate, {
              addSuffix: true,
            })}
          </time>
        </div>
      </Link>

      <div className={style.actions}>
        <Button
          variant="primary"
          disabled={disabled || processing}
          onClick={onAccept}
        >
          <Check size={16} aria-hidden="true" />
          Accept
        </Button>

        <Button
          variant="ghost"
          disabled={disabled || processing}
          onClick={onReject}
          aria-label={`Decline request from ${name}`}
          title="Decline request"
        >
          <X size={18} aria-hidden="true" />
        </Button>

        {processing && (
          <span className={style.processing} role="status">
            Processing...
          </span>
        )}
      </div>
    </div>
  );
}

export default FriendRequestCard;
