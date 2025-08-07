interface SimplePageProps {
  title:string
}

export default function SimplePage({title}: SimplePageProps) {
  return (
    <div>
      <h1>{title}</h1>
    </div>
  );
}
