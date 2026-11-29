import sprite from './sprite.js';
export default function Sprite() {
  return <div dangerouslySetInnerHTML={{ __html: sprite }} />;
}
