// One of the icons in public/icons.svg, generated from the Android app's drawables
export default function Icon({ name }: { name: string }) {
  return (
    <svg className="ico" aria-hidden="true">
      <use href={`/icons.svg#i-${name}`} />
    </svg>
  );
}
