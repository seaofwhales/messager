function ChatTopBar({ data }) {
  if (!data) {
    return null; // если чат не выбран, не рендерим панель
  }

  return (
    <nav
      className="navbar navbar-light bg-light border-bottom shadow mb-3"
      style={{ paddingBottom: "15px" }}
    >
      <div className="container-fluid">
        <div id="friend_image" className="col-xl-1">
          <img
            src={data.friendAvatar}
            alt={data.friendName}
            className="img-fluid rounded-circle border mt-1"
          />
        </div>
        <div className="col-xl-10 px-3">
          <p className="fw-bolder text-truncate p-0 mt-3 m-0">
            {data.friendName}
          </p>
        </div>
        <div id="icons" className="col-xl-1">
          <i
            className="mdi mdi-information-outline float-start h3"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasRight"
            aria-controls="offcanvasRight"
          ></i>
        </div>
      </div>
    </nav>
  );
}

export default ChatTopBar;
