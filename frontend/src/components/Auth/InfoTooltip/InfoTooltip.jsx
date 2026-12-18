import Popup from "../../Main/Components/Popup/Popup";
import successIcon from "../../../images/Union.svg";
import errorIcon from "../../../images/Union-error.svg";

function InfoTooltip({ isOpen, onClose, type }) {
  if (!isOpen) return null;

  const isSuccess = type === "success";

  return (
    <Popup onClose={onClose}>
      <div className="infotooltip">
        <img
          className="infotooltip__image"
          src={isSuccess ? successIcon : errorIcon}
          alt={isSuccess ? "Registro exitoso" : "Error"}
        />

        <h2 className="infotooltip__title">
          {isSuccess
            ? "¡Ya estás registrado!"
            : "Uy, algo salió mal. Por favor, inténtalo de nuevo."}
        </h2>
      </div>
    </Popup>
  );
}

export default InfoTooltip;