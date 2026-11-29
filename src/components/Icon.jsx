export default function Icon({ id, className = 'i' }) {
  return <svg className={className} aria-hidden="true"><use href={`#${id}`} /></svg>;
}
