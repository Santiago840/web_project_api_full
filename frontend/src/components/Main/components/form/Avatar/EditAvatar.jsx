import { useContext, useRef } from "react";
import { CurrentUserContext } from "../../../../../contexts/CurrentUserContext";

export default function EditAvatar(){
  const {handleUpdateAvatar} = useContext(CurrentUserContext);
  const linkRef = useRef();

  function handleSubmit(e){
    e.preventDefault();
    handleUpdateAvatar({
      avatar: linkRef.current.value
    }) 
  }
    return(
        <form className="popup__form" id="edit-profile-image-form" onSubmit={handleSubmit}>
          <input
            className="popup__input popup__input_type_url"
            id="link"
            name="link"
            placeholder="Enlace a la imagen"
            required
            type="url"
            ref={linkRef}
          />
          <span className="link-input-error popup__input-error"></span>
          <button className="button popup__button" type="submit">Guardar</button>
        </form>
    )
}