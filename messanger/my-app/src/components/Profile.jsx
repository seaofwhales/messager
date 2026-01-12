function Profile({ user }) {
  return (
    <>
      <div
        id="user"
        className="row p-1 my-3 d-flex justify-content-center align-items-center"
      >
        <div className="col-4">
          <img
            src={user.avatar}
            className="img-fluid rounded-circle border shadow"
          />
        </div>
        <div className="col-8">
          <p className="m-1 fw-bold text-truncate text-success"> {user.name}</p>
          <p className="m-1 text-muted text-truncate text-success">
            @{user.login}
          </p>
        </div>
      </div>
    </>
  );
}

export default Profile;
