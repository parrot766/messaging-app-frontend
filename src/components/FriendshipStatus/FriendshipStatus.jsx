import { format, parseISO } from "date-fns";
import { UserCheck, UserPlus, Clock } from "lucide-react";
import style from "./FriendshipStatus.module.css";

function FriendshipStatus({ status, friendsSince }) {
  switch (status) {
    case "FRIENDS":
      return (
        <div className={style.status}>
          <div className={`${style.label} ${style.friends}`}>
            <UserCheck size={16} aria-hidden="true" />
            <span>Friends</span>
          </div>

          {friendsSince && (
            <time className={style.description} dateTime={friendsSince}>
              Friends since {format(parseISO(friendsSince), "PPP")}
            </time>
          )}
        </div>
      );

    case "REQUEST_SENT":
      return (
        <div className={style.status}>
          <div className={style.label}>
            <Clock size={16} aria-hidden="true" />
            <span>Friend request sent</span>
          </div>

          <span className={style.description}>Waiting for a response.</span>
        </div>
      );

    case "REQUEST_RECEIVED":
      return (
        <div className={style.status}>
          <div className={`${style.label} ${style.received}`}>
            <UserPlus size={16} aria-hidden="true" />
            <span>Friend request received</span>
          </div>
        </div>
      );

    case "NONE":
      return <span className={style.description}>Not friends yet</span>;

    default:
      return null;
  }
}

export default FriendshipStatus;
