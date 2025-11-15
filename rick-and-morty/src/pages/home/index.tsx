import reactLogo from '../../assets/portal.png'
import nomeLogo from '../../assets/nome.png'
import './Home.css'
import { useEffect, useState } from 'react';
import { getAllCharacteres } from '../../api/characteresApiService';
import type { Character } from '../../types/Character';
import CharacterCard from '../../components/card/characterCard';
import type { ApiResponse } from '../../types/ApiResults';

function Home() {

  const [character, setCharacter] = useState<ApiResponse<Character>>();
    const [error, setError] = useState("");


    useEffect(() => {
      getAllCharacteres()
      .then(
        data => setCharacter(data)
      )
      .catch(
        ex => {
          const erro = ex.response.status == 404
          ? "Resource Not found"
          : "An unexpected error has occurred";
          setError(erro);
        }
      )
    }, []);

  return (
    <>
      <section>
        <img src={nomeLogo} className="nome" alt="Nome" />
      </section>
      <section>
        <div>
          {character?.results.map((c) => (
              <CharacterCard
              id={c.id}
              name={c.name}
              image={c.image}
              />
            ))
          }
        </div>
      </section>
      <section>
        <div>
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
      </section>
      {error && <p className="error">{error}</p>}
    </>
  )
}

export default Home
