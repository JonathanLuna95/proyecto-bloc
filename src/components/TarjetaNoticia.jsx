function TarjetaNoticia({ info }) {
  return (
    <article>
      <h2>{info.title}</h2>
      <p>{info.body}</p>
      <button>Leer más</button>
    </article>
  );
}

export default TarjetaNoticia;
