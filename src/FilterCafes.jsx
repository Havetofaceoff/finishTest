const subwayOptions = [
  { name: 'Арбатская', code: 'Arbat' },
  { name: 'Александровский сад', code: 'Alexanders Garden' },
  { name: 'Московская', code: 'Moscow' },
  { name: 'Парк Культуры', code: 'Culture' },
  { name: 'Театральная', code: 'Theater' },
];

const FilterCafes = ({ value, onChange }) => (
  <div className="controls">
    <select
      name="subway"
      id="subway"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="All">Все</option>
      {subwayOptions.map(({ code, name }) => (
        <option key={code} value={code}>
          {name}
        </option>
      ))}
    </select>
  </div>
);

export default FilterCafes;
