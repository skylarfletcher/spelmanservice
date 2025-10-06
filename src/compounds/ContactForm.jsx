 export default function ContactForm(props) {
  function handleSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");

    // demo-only “send”
    alert(
      `Sent to ${props.provider.name} <${props.provider.email}>:\n\n` +
      `From: ${name} (${email})\n\n${message}`
    );

    if (props.onClose) props.onClose();
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2>Contact {props.provider.name}</h2>

      <label>
        Your name
        <input name="name" required />
      </label>

      <label>
        Your email
        <input name="email" type="email" required />
      </label>

      <label>
        Message
        <textarea name="message" rows={4} required />
      </label>

      <div className="row">
        <button className="btn" type="submit">Send</button>
        <button className="btn btn-ghost" type="button" onClick={props.onClose}>
          Cancel
        </button>
      </div>
    </form>
  );
}