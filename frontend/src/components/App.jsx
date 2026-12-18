import { useState, useEffect } from "react";
import { Routes, Route, useNavigate, Navigate } from "react-router-dom";

import "../index.css";

import Header from "./Header/Header";
import Main from "./Main/Main";
import Footer from "./Footer/Footer";
import Login from "./Auth/Login/Login";
import Register from "./Auth/Register/Register";
import ProtectedRoute from "./Auth/ProtectedRoute/ProtectedRoute";

import { CurrentUserContext } from "../contexts/CurrentUserContext";
import api from "../utils/api";
import { register, authorize, checkToken } from "../utils/auth";
import InfoTooltip from "./Auth/InfoTooltip/InfoTooltip";

function App() {
  const [currentUser, setCurrentUser] = useState({});
  const [cards, setCards] = useState([]);
  const [userEmail, setUserEmail] = useState(
    () => localStorage.getItem("userEmail") || "",
  );
  const [popup, setPopup] = useState(null);

  const [loggedIn, setLoggedIn] = useState(false);
  const [token, setToken] = useState(() => localStorage.getItem("jwt"));
  const [isCheckingAuth, setIsCheckingAuth] = useState(() =>
    Boolean(localStorage.getItem("jwt")),
  );

  const [isInfoTooltipOpen, setIsInfoTooltipOpen] = useState(false);
  const [infoTooltipType, setInfoTooltipType] = useState("error");

  const navigate = useNavigate();

  const loadInitialData = () => {
    return api.getInitialData().then(([userData, cardsData]) => {
      setCurrentUser(userData);
      setCards(cardsData);
    });
  };

  useEffect(() => {
    if (!token) {
      setIsCheckingAuth(false);
      return;
    }

    api.setToken(token);

    checkToken(token)
      .then(() => loadInitialData())
      .then(() => {
        setLoggedIn(true);
        navigate("/");
      })
      .catch((error) => {
        console.error(error);
        localStorage.removeItem("jwt");
        localStorage.removeItem("userEmail");
        api.setToken(null);
        setToken(null);
        setUserEmail("");
        setLoggedIn(false);
      })
      .finally(() => {
        setIsCheckingAuth(false);
      });
  }, [token]);

  const handleRegister = (email, password) => {
    register(email, password)
      .then(() => {
        setInfoTooltipType("success");
        setIsInfoTooltipOpen(true);
      })
      .catch((error) => {
        console.error(error);
        setInfoTooltipType("error");
        setIsInfoTooltipOpen(true);
      });
  };

  const handleLogin = (email, password) => {
    authorize(email, password)
      .then((data) => {
        localStorage.setItem("jwt", data.token);
        localStorage.setItem("userEmail", email);

        setUserEmail(email);
        setIsCheckingAuth(true);
        setToken(data.token);
      })
      .catch((error) => {
        console.error(error);
        setInfoTooltipType("error");
        setIsInfoTooltipOpen(true);
      });
  };

  const handleCloseInfoTooltip = () => {
    setIsInfoTooltipOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    localStorage.removeItem("userEmail");

    api.setToken(null);
    setToken(null);

    setUserEmail("");
    setLoggedIn(false);
    setCurrentUser({});
    setCards([]);

    navigate("/signin");
  };

  const handleUpdateUser = (data) => {
    api
      .updateUserInfo(data)
      .then((newData) => {
        setCurrentUser(newData);
        handleClosePopup();
      })
      .catch(console.error);
  };

  const handleUpdateAvatar = (data) => {
    api
      .updateUserImage(data)
      .then((newData) => {
        setCurrentUser(newData);
        handleClosePopup();
      })
      .catch(console.error);
  };

  const handleCardLike = (card) => {
    api
      .changeLikeCardStatus(card._id, !card.isLiked)
      .then((newCard) => {
        setCards((state) =>
          state.map((currentCard) =>
            currentCard._id === card._id ? newCard : currentCard,
          ),
        );
      })
      .catch(console.error);
  };

  const handleCardDelete = (card) => {
    api
      .deleteCard(card._id)
      .then(() => {
        setCards((state) =>
          state.filter((currentCard) => currentCard._id !== card._id),
        );
        handleClosePopup();
      })
      .catch(console.error);
  };

  const handleAddPlaceSubmit = (data) => {
    api
      .addCard(data)
      .then((newCard) => {
        setCards((state) => [newCard, ...state]);
        handleClosePopup();
      })
      .catch(console.error);
  };

  const handleOpenPopup = (popup) => {
    setPopup(popup);
  };

  const handleClosePopup = () => {
    setPopup(null);
  };

  if (isCheckingAuth) {
    return null;
  }

  return (
    <CurrentUserContext.Provider
      value={{
        currentUser,
        handleUpdateUser,
        handleUpdateAvatar,
        handleAddPlaceSubmit,
      }}
    >
      <Routes>
        <Route
          path="/signin"
          element={
            <div className="page__content">
              <Header linkText="Regístrate" linkTo="/signup" />
              <Login onLogin={handleLogin} />
            </div>
          }
        />

        <Route
          path="/signup"
          element={
            <div className="page__content">
              <Header linkText="Iniciar sesión" linkTo="/signin" />
              <Register onRegister={handleRegister} />
            </div>
          }
        />

        <Route
          path="/"
          element={
            <ProtectedRoute loggedIn={loggedIn}>
              <div className="page__content">
                <Header onLogout={handleLogout} email={userEmail} />
                <Main
                  cards={cards}
                  onCardLike={handleCardLike}
                  onCardDelete={handleCardDelete}
                  onOpenPopup={handleOpenPopup}
                  onClosePopup={handleClosePopup}
                  popup={popup}
                />
                <Footer />
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to={loggedIn ? "/" : "/signin"} replace />}
        />
      </Routes>
      <InfoTooltip
        isOpen={isInfoTooltipOpen}
        onClose={handleCloseInfoTooltip}
        type={infoTooltipType}
      />
    </CurrentUserContext.Provider>
  );
}

export default App;
