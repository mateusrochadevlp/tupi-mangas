export type StatusLeitura = 'QUERO_LER' | 'LENDO' | 'CONCLUIDO' | 'ABANDONADO';

export const STATUS: { valor: StatusLeitura; rotulo: string }[] = [
  { valor: 'QUERO_LER', rotulo: 'Quero ler' },
  { valor: 'LENDO', rotulo: 'Lendo' },
  { valor: 'CONCLUIDO', rotulo: 'Concluído' },
  { valor: 'ABANDONADO', rotulo: 'Abandonado' },
];

export function rotuloStatus(valor: StatusLeitura) {
  return STATUS.find((s) => s.valor === valor)?.rotulo ?? valor;
}

export type Favorito = {
  id: number;
  mangaId: string;
  title: string;
  coverUrl: string | null;
  status: StatusLeitura;
  rating: number | null;
  lastChapter: string | null;
};