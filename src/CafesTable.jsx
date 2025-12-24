import { useEffect, useState } from 'react';
import FilterCafes from './FilterCafes.jsx';

const placeholder = 'https://via.placeholder.com/150';

const CafesTable = () => {
  const [cafes, setCafes] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const fetchCafes = async () => {
      try {
        const response = await fetch('/cafes');
        if (!response.ok) {
          throw new Error('Failed to fetch cafes');
        }
        const data = await response.json();
        setCafes(data.cafes ?? []);
      } catch (error) {
        console.error(error);
        setCafes([]);
      }
    };

    fetchCafes();
  }, []);

  const filteredCafes = filter === 'All'
    ? cafes
    : cafes.filter(({ subwayCode }) => subwayCode === filter);

  const resolveImageSrc = (img) => (img && img.trim() ? img : placeholder);

  return (
    <div className="cafesTable">
      <FilterCafes value={filter} onChange={setFilter} />
      <ul className="cardsList">
        {filteredCafes.map((cafe) => (
          <li className="card" key={cafe.id}>
            <img src={resolveImageSrc(cafe.img)} alt="" />
            <h2>{cafe.name}</h2>
            <p>{cafe.desc}</p>
            <p>{cafe.address}</p>
            <p>
              Subway:
              {' '}
              {cafe.subwayCode}
            </p>
            <p>{cafe.workTime}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CafesTable;
