export default function RemoveCard(props) {
  const { card, onCardDelete } = props;
  return (
    <div id="delete-popup">
      <div className="popup__content popup__content_content_delete">
        <button
          className="button popup__button"
          type="button"
          onClick={() => {
            onCardDelete(card);
          }}
        >
          Sí
        </button>
      </div>
    </div>
  );
}
