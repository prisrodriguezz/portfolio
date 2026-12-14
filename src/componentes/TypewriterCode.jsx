import { useEffect, useState } from "react";
import codigoInicio from "../datos/codigoInicio";

// Precalculamos el índice de inicio de cada token y la longitud total una sola vez
const { tokensConInicio, longitudTotal } = codigoInicio.reduce(
  (acc, token) => {
    acc.tokensConInicio.push({ ...token, inicio: acc.longitudTotal });
    acc.longitudTotal += token.text.length;
    return acc;
  },
  { tokensConInicio: [], longitudTotal: 0 }
);

function TypewriterCode() {
  const [caracteres, setCaracteres] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setCaracteres((prev) => {
        if (prev >= longitudTotal) {
          clearInterval(intervalo);
          return prev;
        }

        return prev + 1;
      });
    }, 18);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <pre className="codigo">

      {tokensConInicio.map((token, index) => {
        const visibles = Math.max(
          0,
          Math.min(caracteres - token.inicio, token.text.length)
        );

        return (
          <span
            key={index}
            className={token.className}
          >
            {token.text.slice(0, visibles)}
          </span>
        );
      })}

      <span className="cursor"></span>

    </pre>
  );
}

export default TypewriterCode;