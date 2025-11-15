import type { Character } from '../../types/Character';

export default function CharacterDetails({character}: {character?: Character}) {
    console.log('Personagem:', character)
  return (
    <>
      <p>{character?.name}</p>
    </>
  );
}