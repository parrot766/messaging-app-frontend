import { useState } from "react";
import { Link } from "react-router";
import { MessageCircle, UserMinus } from "lucide-react";
import Avatar from "../Avatar/Avatar";
import Button from "../Button/Button";
import style from "./FriendCard.module.css";

function FriendCard({
  name,
  avatarUrl,
  unfriend,
  openChat,
  openingChat,
  unfriending,
  disabled = false,
}) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className={style.friendCard}>
      <div className={style.row}>
        <Link
          to={`/users/${encodeURIComponent(name)}`}
          className={style.profileLink}
        >
          <Avatar src={avatarUrl} name={name} size={48} />

          <span className={style.username}>{name}</span>
        </Link>

        <div className={style.actions}>
          <Button
            variant="secondary"
            loading={openingChat}
            disabled={disabled || confirming}
            onClick={openChat}
          >
            {!openingChat && <MessageCircle size={16} aria-hidden="true" />}

            {openingChat ? "Opening..." : "Message"}
          </Button>

          <Button
            variant="ghost"
            disabled={disabled || confirming}
            onClick={() => setConfirming(true)}
            aria-label={`Unfriend ${name}`}
            title={`Unfriend ${name}`}
          >
            <UserMinus size={18} aria-hidden="true" />
          </Button>
        </div>
      </div>

      {confirming && (
        <div className={style.confirmation}>
          <p>Remove {name} from your friends?</p>

          <div className={style.actions}>
            <Button
              variant="ghost"
              disabled={unfriending}
              onClick={() => setConfirming(false)}
            >
              Cancel
            </Button>

            <Button
              variant="danger"
              loading={unfriending}
              disabled={disabled}
              onClick={unfriend}
            >
              {unfriending ? "Removing..." : "Unfriend"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default FriendCard;
