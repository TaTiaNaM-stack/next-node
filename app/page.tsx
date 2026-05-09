type Note = {
  id: number;
  title: string;
  content: string;
};
export default async function Home() {
const response = await fetch('http://localhost:3000/api/notes');
const data = await response.json() as Note[];
console.log(data);
  return (
    <div>
      {data.map((note: Note) => (
        <div key={note.id}>
          <h2>{note.title}</h2>
          <p>{note.content}</p>
        </div>
      ))}
    </div>
  );
}
