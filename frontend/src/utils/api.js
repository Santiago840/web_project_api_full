
class Api {
  constructor(options) {
    this._baseUrl = options.baseUrl;
    this._headers = options.headers;
    this._token = null;
    this._userUrl = `${this._baseUrl}/users/me`;
    this._cardUrl = `${this._baseUrl}/cards/`;
  }

  // Guardar o actualizar el token JWT
  setToken(token) {
    this._token = token;
  }

  _getRequest(url, method = "GET", body = null) {
    const options = {
      headers: {
        ...this._headers,
        ...(this._token && {
          Authorization: `Bearer ${this._token}`,
        }),
      },
      method,
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    return fetch(url, options).then((res) => {
      return res.ok ? res.json() : Promise.reject(`Error: ${res.status}`);
    });
  }

  getInitialData() {
    return Promise.all([
      this.getUserInfo(),
      this.getInitialCards(),
    ]);
  }

  getUserInfo() {
    return this._getRequest(this._userUrl);
  }

  getInitialCards() {
    return this._getRequest(this._cardUrl);
  }

  updateUserInfo(body) {
    return this._getRequest(this._userUrl, "PATCH", body);
  }

  addCard(body) {
    return this._getRequest(this._cardUrl, "POST", body);
  }

  deleteCard(id) {
    return this._getRequest(`${this._cardUrl}${id}`, "DELETE");
  }

  updateLike(id) {
    return this._getRequest(`${this._cardUrl}${id}/likes`, "PUT");
  }

  deleteLike(id) {
    return this._getRequest(`${this._cardUrl}${id}/likes`, "DELETE");
  }

  updateUserImage(body) {
    return this._getRequest(`${this._userUrl}/avatar`, "PATCH", body);
  }

  changeLikeCardStatus(id, isLiked) {
    return isLiked ? this.updateLike(id) : this.deleteLike(id);
  }
}

const BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:3000'
).replace(/\/+$/, '');

const api = new Api({
  baseUrl: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
