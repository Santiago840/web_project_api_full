import { useContext } from "react";
import { CurrentUserContext } from "../../../../contexts/CurrentUserContext";
import ImagePopup from "../ImagePopup/ImagePopup";
import RemoveCard from "../RemoveCard/RemoveCard";

export default function Card(props) {
  const { name, link, likes } = props.card;
  const { currentUser } = useContext(CurrentUserContext);

  const isLiked = likes.some(
    (like) => (typeof like === "string" ? like : like._id) === currentUser._id,
  );
  const { card, handleOpenPopup, onCardLike, onCardDelete } = props;

  const imagePopup = {
    children: <ImagePopup card={card} />,
  };
  const removeCard = {
    title: "¿Estás seguro/a?",
    children: <RemoveCard card={card} onCardDelete={onCardDelete} />,
  };

  const cardLikeButtonClassName = `card__like-button ${
    isLiked ? "card__like-button_is-active" : ""
  }`;

  function handleLikeClick() {
    onCardLike(card, isLiked);
  }

  function handleDeleteClick() {
    handleOpenPopup(removeCard);
  }

  return (
    <li className="card">
      <img
        className="card__image"
        src={link}
        alt={name}
        onClick={() => {
          handleOpenPopup(imagePopup);
        }}
      />
      <button
        aria-label="Delete card"
        className="card__delete-button"
        type="button"
        onClick={handleDeleteClick}
      />
      <div className="card__description">
        <h2 className="card__title">{name}</h2>
        <button
          aria-label="Like card"
          type="button"
          className={cardLikeButtonClassName}
          onClick={handleLikeClick}
        />
      </div>
    </li>
  );
}
