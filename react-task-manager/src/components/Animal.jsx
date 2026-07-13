import {data} from '../utils/constants.js'

function Animal({ selectedAnimal }) {
    const animal = data.find((animal) => animal.name === selectedAnimal);
    return (
        <div>
            <img src={animal.image} alt={animal.name} />
        </div>
    );
}
export default Animal;