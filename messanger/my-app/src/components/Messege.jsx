function Message({ text, sender, time }) {
  const messageClass = sender.includes("owner")
    ? "msg-enviada float-end"
    : "msg-recebida float-start";

  const backgroundColor = sender.includes("pickme") ? "pink" : "transparent";

  return (
    <>
      <div
        style={{ backgroundColor }}
        className={`${messageClass} p-3 m-2 rounded-3 position-relative`}
      >
        {text}
        <br />
        <small className="float-end text-muted">
          {time} <i className="mdi mdi-check-all status-ok"></i>
        </small>
        <span className="position-absolute top-50 start-100 translate-middle text-muted">
          <i className="mdi mdi-dots-vertical"></i>
        </span>
      </div>
      <span className="clearfix"></span>
    </>
  );
}

export default Message;
