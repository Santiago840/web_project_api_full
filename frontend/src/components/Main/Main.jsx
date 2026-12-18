import { useContext } from "react";
import Popup from "./components/Popup/Popup";
import NewCard from "./components/form/NewCard/NewCard";
import EditProfile from "./components/form/Profile/EditProfile";
import EditAvatar from "./components/form/Avatar/EditAvatar";
import Card from "./components/Card/Card";
import { CurrentUserContext } from "../../contexts/CurrentUserContext";

function Main(props) {
  const { cards, onCardLike, onCardDelete, popup, onOpenPopup, onClosePopup } =
    props;
  const newCardPopup = {
    title: "Nuevo Lugar",
    children: <NewCard />,
  };
  const editProfile = { title: "Editar Perfil", children: <EditProfile /> };
  const editAvatar = {
    title: "Cambiar Foto De Perfil",
    children: <EditAvatar />,
  };

  const context = useContext(CurrentUserContext);
  const { currentUser } = context;

  return (
    <main className="content">
      <section className="profile page__section">
        <div className="profile__image-container">
          <img
            className="profile__image"
            src={currentUser.avatar}
            alt="Avatar"
          />
          <button
            aria-label="Editar Perfil Imagen"
            className="profile__edit-icon"
            type="button"
            onClick={() => onOpenPopup(editAvatar)}
          ></button>
        </div>
        <div className="profile__info">
          <h1 className="profile__title">{currentUser.name}</h1>
          <button
            aria-label="Editar perfil"
            className="profile__edit-button"
            type="button"
            onClick={() => onOpenPopup(editProfile)}
          ></button>
          <p className="profile__description">{currentUser.about}</p>
        </div>
        <button
          aria-label="Agregar tarjeta"
          className="profile__add-button"
          type="button"
          onClick={() => onOpenPopup(newCardPopup)}
        ></button>
      </section>
      <ul className="cards__list">
        {cards.map((card) => (
          <Card
            key={card._id}
            card={card}
            handleOpenPopup={onOpenPopup}
            onCardLike={onCardLike}
            onCardDelete={onCardDelete}
          />
        ))}
      </ul>
      {popup && (
        <Popup onClose={onClosePopup} title={popup.title}>
          {popup.children}
        </Popup>
      )}
    </main>
  );
}

export default Main;
