export default function ImagePopup(props) {
  const { card } = props;
  return (
    <div id="image-popup">
      <div className="popup__content popup__content_content_image">
        <img alt={card.name} className="popup__image" src={card.link} />
        <p className="popup__caption">{card.name}</p>
      </div>
    </div>
  );
}
