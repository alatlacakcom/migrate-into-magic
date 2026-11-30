export default function CurrentYear() {
  const year = new Date().getFullYear().toString();
  return <span>{year}</span>;
}

