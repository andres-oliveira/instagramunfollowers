import React from "react";
import { FollowerHistory } from "../model/follower-history";
import { Language, t } from "../utils/i18n";

interface LostFollowersProps {
  history: FollowerHistory | null;
  onClear: () => void;
  onClose: () => void;
  lang: Language;
}

export const LostFollowers = ({ history, onClear, onClose, lang }: LostFollowersProps) => {
  const formatDate = (timestamp: number) => new Date(timestamp).toLocaleDateString(lang);

  return (
    <div className="backdrop">
      <div className="setting-menu lost-followers" role="dialog" aria-modal="true" aria-labelledby="lost-followers-title">
        <h3 id="lost-followers-title">{t(lang, "lostFollowersTitle")}</h3>
        {history === null ? (
          <p>{t(lang, "lostFollowersNoBaseline")}</p>
        ) : (
          <>
            <p>{t(lang, "lostFollowersLastCheck", formatDate(history.timestamp), history.followers.length)}</p>
            {history.pending > 0 && <p>{t(lang, "lostFollowersPending", history.pending)}</p>}
            {history.lost.length === 0 ? (
              <p>{t(lang, "lostFollowersEmpty")}</p>
            ) : (
              <>
                <ul>
                  {history.lost.map(user => (
                    <li key={user.id}>
                      <div>
                        <a href={`/${user.username}`} target="_blank" rel="noreferrer">{user.username}</a>
                        <span>{user.fullName}</span>
                      </div>
                      <time dateTime={new Date(user.detectedAt).toISOString()}>
                        {t(lang, "lostFollowersDetected", formatDate(user.detectedAt))}
                      </time>
                    </li>
                  ))}
                </ul>
                <p>{t(lang, "lostFollowersNote")}</p>
              </>
            )}
          </>
        )}
        <div className="btn-container">
          {history !== null && history.lost.length > 0 && (
            <button
              className="btn"
              type="button"
              onClick={() => {
                if (confirm(t(lang, "lostFollowersClearConfirm"))) {
                  onClear();
                }
              }}
            >
              {t(lang, "lostFollowersClear")}
            </button>
          )}
          <button className="btn" type="button" onClick={onClose}>{t(lang, "lostFollowersClose")}</button>
        </div>
      </div>
    </div>
  );
};
