import { useState, useEffect } from 'react';
import TarjetaNoticia from './TarjetaNoticia';

function ListaNoticias() {
  const [noticias, setNoticias] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => response.json())
      .then((data) => {
        setNoticias(data.slice(0, 12));
      })
      .catch((error) => {
        console.error('Error al cargar las noticias:', error);
      });
  }, []);

  return (
    <main className="grid-noticias">
      {noticias.map((noticia) => (
        <TarjetaNoticia key={noticia.id} info={noticia} />
      ))}
    </main>
  );
}

export default ListaNoticias;
