import { createEffect, createSignal, onMount, Show, type Component } from "solid-js";
import "./SkeletonImage.css";

type SkeletonImageProps = {
  src: string;
  alt: string;
  imgClass?: string;
  wrapperClass?: string;
  loading?: "lazy" | "eager";
};

/**
 * Renders a shimmering skeleton placeholder until the image finishes loading,
 * then fades the image in smoothly to hide top-to-bottom progressive/baseline painting.
 */
const SkeletonImage: Component<SkeletonImageProps> = (props) => {
  const [loaded, setLoaded] = createSignal(false);
  let imgRef: HTMLImageElement | undefined;

  const markLoadedIfCached = () => {
    if (imgRef?.complete && imgRef.naturalWidth > 0) {
      setLoaded(true);
    }
  };

  onMount(markLoadedIfCached);

  createEffect(() => {
    props.src;
    setLoaded(false);
    queueMicrotask(markLoadedIfCached);
  });

  return (
    <div
      class="skeleton-image-frame"
      classList={{ [props.wrapperClass ?? ""]: Boolean(props.wrapperClass) }}
    >
      <Show when={!loaded()}>
        <div class="skeleton-block skeleton-image-placeholder" aria-hidden="true" />
      </Show>
      <img
        ref={imgRef}
        src={props.src}
        alt={props.alt}
        class={props.imgClass}
        classList={{
          "skeleton-image-el": true,
          "is-loaded": loaded(),
        }}
        loading={props.loading ?? "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </div>
  );
};

export default SkeletonImage;
