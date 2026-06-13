import { createSignal } from "solid-js";
import "./ProfileFlip.css";

type ProfileFlipProps = {
  frontImg: string;
  backImg: string;
};

const ProfileFlip = (props: ProfileFlipProps) => {
  const [flipped, setFlipped] = createSignal(false);

  const handleMouseLeave = () => {
    setFlipped(false); // reset flip when cursor leaves
  };

  return (
    <div
      class="flip-container"
      onMouseLeave={handleMouseLeave}
      onClick={() => setFlipped((f) => !f)}
    >
      <div class="flip-inner" classList={{ flipped: flipped() }}>
        {/* Front */}
        <div class="flip-face flip-front">
          <img
            src={props.frontImg}
            alt="profile"
            class="profile-img"
            loading="lazy"
          />
        </div>

        {/* Back */}
        <div class="flip-face flip-back">
          <img
            src={props.backImg}
            alt="profile back"
            class="profile-img"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileFlip;
