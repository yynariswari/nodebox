import { withTitle } from "./withTitle";

const items = [
  { id: 1, name: "Blouse Ribbon Sakura", price: 149000 },
  { id: 2, name: "Dress Morihana", price: 229000 },
  { id: 3, name: "Cargo Jacket Nightfall", price: 289000 },
];

const App = (props) => {
  return (
    <div className="App">
      <h1>Halaman: {props.title}</h1>

      <h2>Daftar Item Baju</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} - Rp {item.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default withTitle(App);
