type ComponentCardProps = {
  img: string;
  title: string;
  tools: string[];
};

export function ComponentCard({ img, title, tools }: ComponentCardProps) {
  return (
    <div
      style={{
        border: '1px solid #ccc',
        padding: '10px',
        borderRadius: '8px',
      }}
    >
      <img
        src={img}
        alt={title}
        style={{
            width: '100%',
            height: '220px',       // 🔹 alto fijo
            objectFit: 'cover',    // 🔹 recorta manteniendo proporción
            borderRadius: '8px'
        }}
      />
      <h3>{title}</h3>

      {/* Contenedor de tools */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {tools.map((tool, index) => (
          <div
            key={index}
            style={{
              background: '#f4f4f4',
              padding: '5px 10px',
              borderRadius: '6px',
              fontSize: '14px',
            }}
          >
            {tool}
          </div>
        ))}
      </div>
    </div>
  );
}