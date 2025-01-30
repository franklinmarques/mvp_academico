export default function formatCep(cep: string | number) {
  if (cep !== null && cep !== undefined) {
    return cep.toString().replace(/(\d{5})(\d{3})/, "$1-$2");
  }
  return null;
}
